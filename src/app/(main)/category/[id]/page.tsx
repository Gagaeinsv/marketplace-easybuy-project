'use client';

import React, { use } from 'react';
import CataloguePageWrapper from '@/app/(main)/catalogue/page';

export default function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  return <CataloguePageWrapper initialCategoryId={resolvedParams.id} />;
}
