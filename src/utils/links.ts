export function isConfiguredUrl(value: string): boolean {
  if (!value) return false;
  return (
    !value.includes('your-username') &&
    !value.includes('your-profile') &&
    !value.includes('example.com')
  );
}

export function getResumeHref(fileName: string): string | null {
  const trimmed = fileName.trim();
  if (!trimmed) return null;
  const cleanName = trimmed.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${cleanName}`;
}
