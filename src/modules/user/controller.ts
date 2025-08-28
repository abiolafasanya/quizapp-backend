import { Request, Response } from "express";
import { User } from "./model";
import {
  BadRequestException,
  ConflictException,
  UnauthorizedException,
} from "../../common/middleware/errors";
import { signAuthToken } from "../../common/utils/authToken";
import { validateRegister } from "./validation";

class AuthController {
  register = async (req: Request, res: Response) => {
    try {
      const { error, value } = validateRegister(req.body);
      if (error)
        return res.status(400).json({
          status: false,
          message: "Validation error",
          errors: error.details,
        });
      const { name, email, password, role } = value;

      const existingUser = await User.findOne({
        where: { email },
        rejectOnEmpty: false,
      });
      if (existingUser) throw new ConflictException("Email already in use");
      // return res.status(400).json({ message: "Email already in use" });

      // Prevent privilege escalation (allow only specific roles at signup)
      const allowedSignupRoles = new Set(["user", "admin"]); // expand if desired
      const safeRole = allowedSignupRoles.has(role as "user" | "admin")
        ? (role as "user" | "admin")
        : "user";

      const user = await User.create({
        name,
        email,
        password,
        role: safeRole,
      });
      await user.save();

      res.status(201).json({
        status: true,
        message: "Registration successful",
        data: {
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
        },
      });
    } catch (error) {
      throw error;
    }
  };

  login = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      if (!email || !password)
        throw new BadRequestException("Email and password required");

      // login
      const user = await User.withScope("withPassword")
        .findOne({
          where: { email },
          rejectOnEmpty: false,
        })
        .catch((err) => {
          throw new UnauthorizedException("Invalid credentials");
        });

      if (!user) throw new UnauthorizedException("Invalid credentials");
      const ok = await user!.comparePassword(password);
      if (!ok) throw new UnauthorizedException("Invalid credentials");

      const token = signAuthToken(user);

      res.json({
        status: true,
        message: "Login successful",
        data: {
          token,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
        },
      });
    } catch (error) {
      throw error;
    }
  };

  me = async (req: Request, res: Response) => {
    const userId = req.user?.id;
    if (!userId) throw new UnauthorizedException("Not authenticated");

    const user = await User.findByPk(userId);
    if (!user) throw new UnauthorizedException("User not found");

    res.json({
      status: true,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
    });
  };
}

export default new AuthController();
