export const ALLOWED_DOMAIN = 'centrojuridicointernacional.com';

export const SUPER_ADMIN_EMAILS: readonly string[] = [
  'desarrollo1@centrojuridicointernacional.com',
  'desarrollo6@centrojuridicointernacional.com',
];

export function isAllowedDomainEmail(
  email: string | null | undefined,
): boolean {
  if (!email) return false;
  return email.toLowerCase().endsWith(`@${ALLOWED_DOMAIN}`);
}

export function isSuperAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return SUPER_ADMIN_EMAILS.includes(email.toLowerCase());
}
