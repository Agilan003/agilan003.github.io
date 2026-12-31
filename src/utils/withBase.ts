export function withBase(path: string): string {
  const rawBase = import.meta.env.BASE_URL || '/';
  if (!path) return rawBase;
  if (/^(https?:|mailto:|tel:|data:|#)/i.test(path)) return path;

  const trimmedBase = rawBase.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  if (!trimmedBase) {
    return normalizedPath;
  }
  return `${trimmedBase}${normalizedPath}`;
}
