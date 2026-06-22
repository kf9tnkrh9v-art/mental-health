export const ROLE_OWNER = "ROLE_OWNER";
export const ROLE_VISITOR = "ROLE_VISITOR";

export const roles = [ROLE_OWNER, ROLE_VISITOR] as const;

export type Role = (typeof roles)[number];

export const permissions = {
  [ROLE_OWNER]: {
    createArticle: true,
    editArticle: true,
    deleteArticle: true,
    uploadResource: true,
    manageSiteConfig: true,
    viewAdmin: true,
    viewStats: true,
    browse: true,
    search: true,
    viewArticle: true
  },
  [ROLE_VISITOR]: {
    createArticle: false,
    editArticle: false,
    deleteArticle: false,
    uploadResource: false,
    manageSiteConfig: false,
    viewAdmin: false,
    viewStats: false,
    browse: true,
    search: true,
    viewArticle: true
  }
} satisfies Record<Role, Record<string, boolean>>;

export function configuredOwnerEmails() {
  return (process.env.OWNER_EMAILS || process.env.OWNER_EMAIL || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isOwnerEmail(email?: string | null) {
  if (!email) return false;
  const owners = configuredOwnerEmails();
  if (owners.length === 0) return false;
  return owners.includes(email.toLowerCase());
}

export function roleForEmail(email?: string | null): Role {
  return isOwnerEmail(email) ? ROLE_OWNER : ROLE_VISITOR;
}

export function hasPermission(role: Role | undefined, permission: keyof (typeof permissions)[typeof ROLE_OWNER]) {
  if (!role) return false;
  return Boolean(permissions[role]?.[permission]);
}
