export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Absolute URL on the live site. */
export function absoluteUrl(path: string, base: string) {
  return new URL(path, base + "/").toString();
}
