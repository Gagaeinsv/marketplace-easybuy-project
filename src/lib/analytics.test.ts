import { describe, it, expect, afterEach, vi } from 'vitest';
import { ANALYTICS_EVENTS, trackEvent } from './analytics';

const originalWindow = (globalThis as { window?: unknown }).window;

afterEach(() => {
  if (originalWindow === undefined) {
    delete (globalThis as { window?: unknown }).window;
  } else {
    (globalThis as { window?: unknown }).window = originalWindow;
  }
  vi.restoreAllMocks();
});

describe('EasyBuy analytics helper', () => {
  it('defines all 12 core marketplace events', () => {
    const events = Object.values(ANALYTICS_EVENTS);
    expect(events).toHaveLength(12);
    expect(events).toEqual([
      'catalogue_viewed',
      'search_performed',
      'product_viewed',
      'add_to_cart',
      'add_to_favorites',
      'checkout_started',
      'checkout_step_completed',
      'order_created',
      'payment_result',
      'seller_registered',
      'product_published',
      'store_contact_clicked',
    ]);
  });

  it('acts as a safe no-op when window is undefined', () => {
    delete (globalThis as { window?: unknown }).window;
    expect(() =>
      trackEvent(ANALYTICS_EVENTS.PRODUCT_VIEWED, { product_id: 'p-1' })
    ).not.toThrow();
  });

  it('forwards cleaned properties to posthog and gtag without undefined keys', () => {
    const captureMock = vi.fn();
    const gtagMock = vi.fn();

    (globalThis as { window?: unknown }).window = {
      posthog: { capture: captureMock },
      gtag: gtagMock,
    };

    trackEvent(ANALYTICS_EVENTS.ORDER_CREATED, {
      order_id: 'EB-123456',
      order_value: 45,
      promo_code: undefined,
      is_guest: true,
    });

    expect(captureMock).toHaveBeenCalledTimes(1);
    expect(captureMock.mock.calls[0][0]).toBe('order_created');
    expect(captureMock.mock.calls[0][1]).toMatchObject({
      order_id: 'EB-123456',
      order_value: 45,
      is_guest: true,
    });
    expect(captureMock.mock.calls[0][1]).not.toHaveProperty('promo_code');
    expect(typeof captureMock.mock.calls[0][1].timestamp).toBe('string');

    expect(gtagMock).toHaveBeenCalledTimes(1);
    expect(gtagMock).toHaveBeenCalledWith(
      'event',
      'order_created',
      captureMock.mock.calls[0][1]
    );
  });

  it('swallows provider errors so UI interactions never break', () => {
    (globalThis as { window?: unknown }).window = {
      posthog: {
        capture: () => {
          throw new Error('Blocked by extension');
        },
      },
      gtag: () => {
        throw new Error('Network error');
      },
    };

    expect(() =>
      trackEvent(ANALYTICS_EVENTS.ADD_TO_CART, { product_id: '1' })
    ).not.toThrow();
  });
});
