export const ANALYTICS_EVENTS = {
  CATALOGUE_VIEWED: 'catalogue_viewed',
  SEARCH_PERFORMED: 'search_performed',
  PRODUCT_VIEWED: 'product_viewed',
  ADD_TO_CART: 'add_to_cart',
  ADD_TO_FAVORITES: 'add_to_favorites',
  CHECKOUT_STARTED: 'checkout_started',
  CHECKOUT_STEP_COMPLETED: 'checkout_step_completed',
  ORDER_CREATED: 'order_created',
  PAYMENT_RESULT: 'payment_result',
  SELLER_REGISTERED: 'seller_registered',
  PRODUCT_PUBLISHED: 'product_published',
  STORE_CONTACT_CLICKED: 'store_contact_clicked',
} as const;

export type AnalyticsEventName =
  (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];

interface AnalyticsWindow extends Window {
  posthog?: {
    capture?: (eventName: string, properties?: Record<string, unknown>) => void;
  };
  gtag?: (
    command: 'event',
    eventName: string,
    properties?: Record<string, unknown>
  ) => void;
}

function sanitizeProperties(
  properties: Record<string, unknown> = {}
): Record<string, unknown> {
  const cleaned: Record<string, unknown> = {
    timestamp: new Date().toISOString(),
  };

  for (const [key, value] of Object.entries(properties)) {
    if (value !== undefined) {
      cleaned[key] = value;
    }
  }

  return cleaned;
}

export function trackEvent(
  eventName: AnalyticsEventName,
  properties: Record<string, unknown> = {}
): void {
  if (typeof window === 'undefined') {
    return;
  }

  const payload = sanitizeProperties(properties);

  if (process.env.NEXT_PUBLIC_ANALYTICS_DEBUG === 'true') {
    console.debug('[EasyBuy Analytics]', eventName, payload);
  }

  const win = window as AnalyticsWindow;

  try {
    win.posthog?.capture?.(eventName, payload);
  } catch {
    // Keep analytics non-blocking if blocked by privacy extensions.
  }

  try {
    win.gtag?.('event', eventName, payload);
  } catch {
    // Keep analytics non-blocking if GA is unavailable.
  }
}
