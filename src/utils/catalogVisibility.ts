export interface CatalogNode {
  id: string;
  label: string;
  icon?: string;
  children?: CatalogNode[];
}

export const BETA_ACTIVE_CATEGORY_IDS = ['c1', 'c4', 'c6'] as const;

export interface CatalogVisibilityProduct {
  categoryId?: string | null;
  category?: string | null;
}

export interface FilterVisibleCategoriesOptions {
  showAll?: boolean;
  fallbackCategoryIds?: readonly string[];
}

function pruneCategoryTree(nodes: CatalogNode[], activeIds: Set<string>): CatalogNode[] {
  const result: CatalogNode[] = [];

  for (const node of nodes) {
    const prunedChildren = node.children ? pruneCategoryTree(node.children, activeIds) : undefined;
    const isDirectMatch = activeIds.has(node.id);
    const hasMatchedChildren = Boolean(prunedChildren && prunedChildren.length > 0);

    if (isDirectMatch || hasMatchedChildren) {
      result.push({
        ...node,
        ...(prunedChildren && prunedChildren.length > 0
          ? { children: prunedChildren }
          : isDirectMatch && node.children
            ? { children: node.children }
            : {}),
      });
    }
  }

  return result;
}

export function filterVisibleCategories(
  nodes: CatalogNode[],
  products: CatalogVisibilityProduct[] = [],
  options: FilterVisibleCategoriesOptions = {}
): CatalogNode[] {
  if (!Array.isArray(nodes) || nodes.length === 0) {
    return [];
  }

  const showAll =
    options.showAll ?? process.env.NEXT_PUBLIC_SHOW_ALL_CATEGORIES === 'true';
  if (showAll) {
    return nodes;
  }

  const activeCategoryIds = new Set<string>();
  for (const product of products) {
    const rawCategory = product?.categoryId ?? product?.category;
    if (typeof rawCategory === 'string' && rawCategory.trim()) {
      activeCategoryIds.add(rawCategory.trim());
    }
  }

  if (activeCategoryIds.size > 0) {
    const pruned = pruneCategoryTree(nodes, activeCategoryIds);
    if (pruned.length > 0) {
      return pruned;
    }
  }

  const fallbackIds = options.fallbackCategoryIds ?? BETA_ACTIVE_CATEGORY_IDS;
  const fallbackSet = new Set(fallbackIds);
  const fallbackNodes = nodes.filter((node) => fallbackSet.has(node.id));

  return fallbackNodes.length > 0 ? fallbackNodes : nodes.slice(0, 3);
}
