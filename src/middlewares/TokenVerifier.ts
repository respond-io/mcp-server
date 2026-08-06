import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { JWTPayload } from "../types.js";

// Define the validation schema for the JWT payload
const jwtPayloadSchema = z.object({
  iat: z.number(),
  id: z.number(),
  spaceId: z.number(),
  type: z.string(),
  orgId: z.number(),
});

// Extend the Express Request interface to include the decoded user payload
declare module "express-serve-static-core" {
  interface Request {
    user?: JWTPayload;
  }
}

/**
 * Middleware to verify the token supplied by the caller in HTTP mode.
 *
 * Every request must carry its own Respond.io token as
 * `Authorization: Bearer <token>`; that token is what gets forwarded to the
 * Respond.io API. The server never substitutes a credential of its own, so a
 * request without a usable token is rejected instead of being served.
 *
 * This is a well-formedness check only, not an authentication check. The
 * signature cannot be verified here because the server does not hold
 * Respond.io's signing secret. Token validity and scope are enforced upstream by
 * the Respond.io API, which rejects an expired, revoked, or forged token with a
 * 401 and scopes a genuine one to its own workspace — so passing this middleware
 * grants no access on its own.
 *
 * What this middleware does not do is decide who may reach the server. Anything
 * that can reach the network endpoint can submit a token, so the endpoint itself
 * must be protected at the network or gateway layer.
 *
 * @param {Request} req - The Express request object.
 * @param {Response} res - The Express response object.
 * @param {NextFunction} next - The next middleware function in the chain.
 */
export const tokenVerifier = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      res.status(401).json({ error: "No authorization header provided" });
      return;
    }

    const parts = authHeader.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer") {
      res
        .status(401)
        .json({ error: "Invalid authorization header format. Expected: Bearer <token>" });
      return;
    }

    const token = parts[1];
    const tokenParts = token.split(".");
    if (tokenParts.length !== 3) {
      res.status(401).json({ error: "Invalid JWT format" });
      return;
    }

    const payload = JSON.parse(
      Buffer.from(tokenParts[1], "base64url").toString("utf-8")
    ) as JWTPayload;

    // Validate the payload against the schema
    const validationResult = jwtPayloadSchema.safeParse(payload);
    if (!validationResult.success) {
      res.status(401).json({
        error: "Invalid token payload",
        details: validationResult.error.flatten(),
      });
      return;
    }

    req.user = validationResult.data;
    next();
  } catch (error) {
    if (error instanceof Error) {
      res.status(401).json({
        error: "Invalid token",
        details: error.message,
      });
    } else {
      res.status(401).json({
        error: "Invalid token",
        details: "Unknown error",
      });
    }
  }
};
