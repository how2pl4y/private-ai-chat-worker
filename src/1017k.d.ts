export const VERSION: 1;
export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string | null;
  appId: string;
  role: string;
  permissions: string[];
  sessionExpiresAt: number;
}
export class AuthError extends Error {
  constructor(code: string);
  code: string;
  status: number;
}
type R = Request;
type Out = Promise<Response>;
type Opt = { mode?: "page" | "api"; role?: string; permission?: string };
type Guard = Promise<
  | { ok: true; user: User; response: null }
  | { ok: false; user: null; response: Response }
>;
export function challenge(v: string): Promise<string>;
export function hasRole(u: User, p: string): boolean;
export const hasPermission: typeof hasRole,
  hasAnyPermission: (u: User, p: string[]) => boolean,
  hasAllPermissions: typeof hasAnyPermission;
interface Config {
  AUTH: object;
  APP_ID: string;
  APP_ORIGIN: string;
  AUTH_ORIGIN: string;
  APP_SECRET: string;
  TX_SECRET: string;
}
export function create1017Key(
  env: Config,
  options?: Partial<Config> & { timeoutMs?: number },
): {
  handle(r: R): Promise<Response | null>;
  getUser(r: R): Promise<User | null>;
  getSession(r: R): Promise<{ user: User } | null>;
  getApps(
    r: R,
  ): Promise<{ id: string; name: string; url: string; icon: string | null }[]>;
  getAccountUrl(section?: string): string;
  isAuthenticated(r: R): Promise<boolean>;
  requireUser(r: R, o?: Opt): Guard;
  requireRole(r: R, p: string, o?: Opt): Guard;
  requirePermission(r: R, p: string, o?: Opt): Guard;
  protect(r: R, f: (u: User, r: R) => Response | Out, o?: Opt): Out;
  login(r: R, p?: string): Out;
  callback(r: R): Out;
  logout(r: R): Out;
  logoutGlobal(r: R): Out;
  logoutAll(r: R): Out;
  getCsrfToken(r: R): Promise<string>;
  verifyCsrf(r: R): Promise<boolean>;
  errorResponse(e: unknown): Response;
  hasRole: typeof hasRole;
  hasPermission: typeof hasPermission;
  hasAnyPermission: typeof hasAnyPermission;
  hasAllPermissions: typeof hasAllPermissions;
};
