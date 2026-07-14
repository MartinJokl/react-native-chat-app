import type { NextFunction, Request, Response } from "express";
import { auth } from "../utils/auth.ts";
import { fromNodeHeaders } from "better-auth/node";
import UnauthorizedError from "../errors/unauthorized.ts";

export default async function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });
  
  if (!session) {
    throw new UnauthorizedError("You are not authorized");
  }

  req.user = session.user;
  next();
}