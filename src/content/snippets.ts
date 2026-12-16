/* Sample snippets so the layout can be judged. The admin dashboard replaces these later. */
export type Snippet = { slug: string; title: string; description: string; language: string; category: string; updated: string; code: string };

export const snippets: Snippet[] = [
  { slug: "debounce", title: "Debounce a function", description: "Delay a call until input has stopped changing. Handy for search boxes and resize handlers.", language: "typescript", category: "Utilities", updated: "2026-12-10",
    code: `export function debounce<T extends (...args: any[]) => void>(fn: T, ms = 200) {
  let id: ReturnType<typeof setTimeout>;
  return ((...args: Parameters<T>) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), ms);
  }) as T;
}` },
  { slug: "fetch-timeout", title: "Fetch with a timeout", description: "Abort a request that takes too long instead of waiting forever.", language: "javascript", category: "Modules", updated: "2026-12-03",
    code: `export async function fetchWithTimeout(url, options = {}, ms = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}` },
  { slug: "chunk-list", title: "Split a list into chunks", description: "Break a long list into smaller lists of a fixed size.", language: "python", category: "Utilities", updated: "2026-11-24",
    code: `def chunk(items, size):
    """Yield successive chunks of \`size\` items."""
    for start in range(0, len(items), size):
        yield items[start:start + size]

print(list(chunk([1, 2, 3, 4, 5], 2)))  # [[1, 2], [3, 4], [5]]` },
  { slug: "deep-copy", title: "Deep copy a table", description: "Copy a table and every table inside it, so changes never leak back.", language: "lua", category: "Modules", updated: "2026-11-15",
    code: `local function deepCopy(value)
  if type(value) ~= "table" then
    return value
  end
  local copy = {}
  for key, inner in pairs(value) do
    copy[key] = deepCopy(inner)
  end
  return copy
end` },
  { slug: "clean-node-modules", title: "Delete every node_modules folder", description: "Free up disk space by removing old dependency folders under the current directory.", language: "bash", category: "Scripts", updated: "2026-10-30",
    code: `# Preview first: list what would be deleted
find . -name node_modules -type d -prune

# Then delete
find . -name node_modules -type d -prune -exec rm -rf '{}' +` },
];
