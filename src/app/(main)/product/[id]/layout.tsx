import type { Metadata } from 'next';
import React from 'react';
import { mockProducts } from '@/data/mockProducts';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://89.168.115.138:8080/api';

interface ProductMetadataPayload {
  id?: string | number;
  name?: string;
  description?: string | null;
  price?: number;
  mainImageUrl?: string;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const fallbackMock = mockProducts.find((item) => String(item.id) === String(id));

  let product: ProductMetadataPayload | null = null;
  try {
    const response = await fetch(`${API_BASE}/goods/${encodeURIComponent(id)}`, {
      signal: AbortSignal.timeout(2500),
      next: { revalidate: 300 },
    });
    if (response.ok) {
      product = (await response.json()) as ProductMetadataPayload;
    }
  } catch {
    // Backend may be offline during local builds or Beta maintenance; use safe fallback.
  }

  const title =
    product?.name?.trim() ||
    fallbackMock?.title ||
    `Товар #${id} на EasyBuy`;
  const priceText =
    typeof product?.price === 'number'
      ? `${product.price} ₴`
      : typeof fallbackMock?.price === 'number'
        ? `${fallbackMock.price} ₴`
        : '';
  const description =
    product?.description?.trim() ||
    `${title}${priceText ? ` — ${priceText}` : ''}. Купуйте без обов’язкової реєстрації на EasyBuy.`;
  const imageUrl = product?.mainImageUrl || fallbackMock?.image;
  const ogImages = imageUrl ? [{ url: imageUrl, alt: title }] : undefined;

  return {
    title,
    description,
    openGraph: {
      type: 'website',
      siteName: 'EasyBuy',
      title: `${title} | EasyBuy`,
      description,
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: ogImages ? 'summary_large_image' : 'summary',
      title: `${title} | EasyBuy`,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
