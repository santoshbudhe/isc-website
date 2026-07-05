export function sortBySortOrder<T extends { sortOrder: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function filterActiveItems<T extends { active: boolean }>(items: T[]): T[] {
  return items.filter((item) => item.active);
}

export function filterFeaturedItems<T extends { featured?: boolean }>(items: T[]): T[] {
  return items.filter((item) => item.featured);
}

export function paginateItems<T>(items: T[], page: number, perPage: number): T[] {
  return items.slice(page * perPage, page * perPage + perPage);
}

export function searchItems<T>(items: T[], query: string, fields: Array<keyof T>): T[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return items;
  return items.filter((item) =>
    fields.some((field) => String(item[field] ?? '').toLowerCase().includes(normalized)),
  );
}
