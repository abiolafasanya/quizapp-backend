import { Router } from "express";
import AuthController from "./controller";
// import { validate } from "../../common/middleware/validate";
import { validate } from "../../common/middleware/validate";
import { registerSchema, loginSchema } from "./validation";

export default function userRoutes(router: Router) {
  const r = Router();

  r.post("/register", validate(registerSchema), AuthController.register);
  r.post("/login", validate(loginSchema), AuthController.login);

  // mount under /auth or /users as you prefer
  router.use("/auth", r);
}
