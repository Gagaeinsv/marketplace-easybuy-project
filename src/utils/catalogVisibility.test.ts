import { describe, it, expect } from 'vitest';
import {
  BETA_ACTIVE_CATEGORY_IDS,
  CatalogNode,
  filterVisibleCategories,
} from './catalogVisibility';

const sampleTree: CatalogNode[] = [
  {
    id: 'c1',
    label: "Women's clothing",
    children: [
      {
        id: 'c1-4',
        label: 'Dresses',
        children: [
          { id: 'c1-4-1', label: 'Casual' },
          { id: 'c1-4-2', label: 'Evening' },
        ],
      },
      { id: 'c1-2', label: 'Knitwear' },
    ],
  },
  { id: 'c2', label: "Men's clothing" },
  {
    id: 'c4',
    label: 'Accessories (unisex)',
    children: [
      { id: 'c4-1', label: 'Bags' },
      { id: 'c4-2', label: 'Jewelry' },
    ],
  },
  { id: 'c5', label: 'Technology & electronics' },
  { id: 'c6', label: 'Home' },
];

describe('filterVisibleCategories', () => {
  it('returns the full tree when showAll is true', () => {
    const visible = filterVisibleCategories(sampleTree, [], { showAll: true });
    expect(visible.map((node) => node.id)).toEqual(['c1', 'c2', 'c4', 'c5', 'c6']);
  });

  it('prunes empty categories and keeps only branches matching loaded products', () => {
    const visible = filterVisibleCategories(sampleTree, [
      { categoryId: 'c1-4-1' },
      { categoryId: 'c4-2' },
    ]);

    expect(visible.map((node) => node.id)).toEqual(['c1', 'c4']);
    expect(visible[0].children?.map((child) => child.id)).toEqual(['c1-4']);
    expect(visible[0].children?.[0].children?.map((leaf) => leaf.id)).toEqual(['c1-4-1']);
    expect(visible[1].children?.map((child) => child.id)).toEqual(['c4-2']);
  });

  it('falls back to BETA_ACTIVE_CATEGORY_IDS when no products are loaded', () => {
    const visible = filterVisibleCategories(sampleTree, []);
    expect(visible.map((node) => node.id)).toEqual([...BETA_ACTIVE_CATEGORY_IDS]);
  });

  it('falls back to BETA_ACTIVE_CATEGORY_IDS when products do not match any catalog IDs', () => {
    const visible = filterVisibleCategories(sampleTree, [
      { categoryId: 'unknown-cat' },
      { category: '' },
    ]);
    expect(visible.map((node) => node.id)).toEqual([...BETA_ACTIVE_CATEGORY_IDS]);
  });
});
