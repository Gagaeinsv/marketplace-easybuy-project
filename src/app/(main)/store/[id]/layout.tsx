import type { Metadata } from 'next';
import React from 'react';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://89.168.115.138:8080/api';

interface StoreMetadataPayload {
  id?: string | number;
  name?: string;
  description?: string | null;
  tagline?: string | null;
  logoUrl?: string | null;
  coverUrl?: string | null;
}

function formatStoreNameFromId(id: string): string {
  const decoded = decodeURIComponent(id).trim();
  if (!decoded) return 'EasyBuy Store';
  return decoded
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  let store: StoreMetadataPayload | null = null;
  try {
    const response = await fetch(`${API_BASE}/shops/${encodeURIComponent(id)}`, {
      signal: AbortSignal.timeout(2500),
      next: { revalidate: 300 },
    });
    if (response.ok) {
      store = (await response.json()) as StoreMetadataPayload;
    }
  } catch {
    // Graceful fallback when backend is unreachable.
  }

  const storeName = store?.name?.trim() || formatStoreNameFromId(id);
  const title = `${storeName} — Магазин на EasyBuy`;
  const description =
    store?.tagline?.trim() ||
    store?.description?.trim() ||
    `Вітрина бренду ${storeName} на маркетплейсі EasyBuy. Замовлення в 4 кроки без обов’язкової реєстрації.`;
  const imageUrl = store?.coverUrl || store?.logoUrl || undefined;
  const ogImages = imageUrl ? [{ url: imageUrl, alt: storeName }] : undefined;

  return {
    title,
    description,
    openGraph: {
      type: 'website',
      siteName: 'EasyBuy',
      title,
      description,
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: ogImages ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
