const base = import.meta.env.BASE_URL;

export function sitePath(path = "") {
  return base + path.replace(/^\//, "");
}

export function currentPath() {
  const pathname = window.location.pathname;
  const relative = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return relative.replace(/^\/|\/$/g, "").replace(/\/index\.html$|^index\.html$/, "");
}
