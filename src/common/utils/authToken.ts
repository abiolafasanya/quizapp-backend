import jwt from "jsonwebtoken";

export function signAuthToken(user: {id: number; email: string; name?: string; role: string}) {
  const payload = {
    id: user.id,
    email: user.email,
    name: user.name ?? "",
    role: user.role,
  };

  return jwt.sign(payload, process.env.JWT_SECRET!, { expiresIn: "7d" });
}
