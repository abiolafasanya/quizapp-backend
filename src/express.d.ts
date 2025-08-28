// types/express/index.d.ts
import { JwtPayload } from "jsonwebtoken";

declare global {
  namespace Express {
     interface UserJwtPayload {
       id: number;
       email: string;
       role: "user" | "admin";
       iat?: number;
       exp?: number;
     }
    interface Request {
      user?: JwtPayload & UserJwtPayload;
    }
  }
}

export {};
