import { describe, it, expect, jest, beforeEach } from "@jest/globals";
import { Request, Response, NextFunction } from "express";

// Mock the constants module so RESPONDIO_API_KEY can be toggled in tests
jest.mock("../src/constants.js", () => ({
  API_CONFIG: {
    API_KEY: undefined, // Will be modified in tests
  },
}));

import { tokenVerifier } from "../src/middlewares/TokenVerifier.js";

const createJwt = (payload: Record<string, unknown>) => {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${header}.${body}.sig`;
};

const validPayload = {
  iat: 1770951311,
  id: 22035,
  spaceId: 106312,
  type: "api",
  orgId: 80,
};

const createReq = (overrides?: Partial<Request>): Request =>
  ({
    headers: {},
    query: {},
    ...overrides,
  }) as Request;

const createRes = (): Response => {
  const res = {} as Response;
  res.status = jest.fn().mockReturnValue(res) as unknown as Response["status"];
  res.json = jest.fn().mockReturnValue(res) as unknown as Response["json"];
  return res;
};

// Import the mocked API_CONFIG
import { API_CONFIG } from "../src/constants.js";

const setApiKey = (value: string | undefined) => {
  (API_CONFIG as { API_KEY?: string }).API_KEY = value;
};

describe("tokenVerifier", () => {
  beforeEach(() => {
    setApiKey(undefined);
  });

  it("accepts a valid Authorization header and attaches the payload", () => {
    const token = createJwt(validPayload);
    const req = createReq({
      headers: { authorization: `Bearer ${token}` } as Request["headers"],
    });
    const res = createRes();
    const next = jest.fn() as NextFunction;

    tokenVerifier(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(req.user).toEqual(validPayload);
    expect(res.status).not.toHaveBeenCalled();
  });

  it("forwards the caller's token untouched", () => {
    const token = createJwt(validPayload);
    const req = createReq({
      headers: { authorization: `Bearer ${token}` } as Request["headers"],
    });
    const res = createRes();
    const next = jest.fn() as NextFunction;

    tokenVerifier(req, res, next);

    expect(req.headers.authorization).toBe(`Bearer ${token}`);
  });

  it("returns 401 when authorization header is not provided", () => {
    const req = createReq();
    const res = createRes();
    const next = jest.fn() as NextFunction;

    tokenVerifier(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      error: "No authorization header provided",
    });
  });

  it("returns 401 for a malformed authorization header", () => {
    const req = createReq({
      headers: { authorization: "Token abc def" } as Request["headers"],
    });
    const res = createRes();
    const next = jest.fn() as NextFunction;

    tokenVerifier(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith({
      error: "Invalid authorization header format. Expected: Bearer <token>",
    });
  });

  it("returns 401 when the token is not a JWT", () => {
    const req = createReq({
      headers: { authorization: "Bearer not-a-jwt" } as Request["headers"],
    });
    const res = createRes();
    const next = jest.fn() as NextFunction;

    tokenVerifier(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith({ error: "Invalid JWT format" });
  });

  it("returns 401 when the JWT payload is missing required claims", () => {
    const req = createReq({
      headers: { authorization: `Bearer ${createJwt({ id: 1 })}` } as Request["headers"],
    });
    const res = createRes();
    const next = jest.fn() as NextFunction;

    tokenVerifier(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(401);
  });
});

/**
 * Regression tests for the HTTP-mode authentication bypass: the middleware used
 * to overwrite the incoming Authorization header with RESPONDIO_API_KEY, so any
 * request — including one with no credentials at all — was served using the
 * server's own workspace key.
 */
describe("tokenVerifier ignores RESPONDIO_API_KEY", () => {
  const serverKey = createJwt({ ...validPayload, id: 999999 });

  beforeEach(() => {
    setApiKey(serverKey);
  });

  afterEach(() => {
    setApiKey(undefined);
  });

  it("rejects a request with no authorization header", () => {
    const req = createReq();
    const res = createRes();
    const next = jest.fn() as NextFunction;

    tokenVerifier(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      error: "No authorization header provided",
    });
  });

  it("rejects a request with an arbitrary authorization header", () => {
    const req = createReq({
      headers: { authorization: "Bearer total-garbage" } as Request["headers"],
    });
    const res = createRes();
    const next = jest.fn() as NextFunction;

    tokenVerifier(req, res, next);

    expect(next).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(401);
  });

  it("never substitutes the server key into the request", () => {
    const callerToken = createJwt(validPayload);
    const req = createReq({
      headers: { authorization: `Bearer ${callerToken}` } as Request["headers"],
    });
    const res = createRes();
    const next = jest.fn() as NextFunction;

    tokenVerifier(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(req.headers.authorization).toBe(`Bearer ${callerToken}`);
    expect(req.headers.authorization).not.toContain(serverKey);
  });
});
