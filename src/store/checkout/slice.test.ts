import { describe, it, expect, beforeEach } from 'vitest';
import checkoutReducer, {
  setStep,
  openCheckout,
  closeCheckout,
  updateContactData,
  updateDeliveryData,
  updatePaymentData,
  applyPromoCode,
  setPromoCodeResult,
  removePromoCode,
  completeOrder,
  resetCheckout,
  CheckoutState,
} from './slice';

describe('Checkout Redux Slice - Structural Unit Tests', () => {
  let state: CheckoutState;

  beforeEach(() => {
    state = {
      isOpen: false,
      currentStep: 0,
      contactData: {
        name: '',
        phone: '',
        email: '',
      },
      deliveryData: {
        method: 'nova_poshta_branch',
        city: 'Київ',
        branch: '',
        address: '',
        isAnotherRecipient: false,
        recipientName: '',
        recipientPhone: '',
      },
      discountData: {
        promoCode: '',
        discountPercent: 0,
        isApplied: false,
        error: '',
      },
      paymentData: {
        method: 'cash_on_delivery',
        comment: '',
        callMeBack: false,
      },
      orderSuccess: {
        isSuccess: false,
        orderId: null,
      },
    };
  });

  // 1. STATEMENT & PATH COVERAGE: Step Navigation
  describe('Step Transitions & Modal Control (Path Coverage)', () => {
    it('should open and close checkout modal', () => {
      state = checkoutReducer(state, openCheckout());
      expect(state.isOpen).toBe(true);
      expect(state.orderSuccess.isSuccess).toBe(false);

      state = checkoutReducer(state, closeCheckout());
      expect(state.isOpen).toBe(false);
    });

    it('should navigate through all checkout steps (0 -> 1 -> 2 -> 3 -> 4)', () => {
      state = checkoutReducer(state, setStep(1));
      expect(state.currentStep).toBe(1);

      state = checkoutReducer(state, setStep(2));
      expect(state.currentStep).toBe(2);

      state = checkoutReducer(state, setStep(3));
      expect(state.currentStep).toBe(3);

      state = checkoutReducer(state, completeOrder('#EB-849201'));
      expect(state.currentStep).toBe(4);
      expect(state.orderSuccess.isSuccess).toBe(true);
      expect(state.orderSuccess.orderId).toBe('#EB-849201');
    });
  });

  // 2. BRANCH & CONDITION COVERAGE: Promo Code Security & Server-Validated Results
  describe('Promo Code Security & Server Validation (Branch & Condition Coverage)', () => {
    it('Branch 1: should never grant client-side discounts for previously hardcoded promo codes', () => {
      state = checkoutReducer(state, applyPromoCode('EASYBUY10'));
      expect(state.discountData.discountPercent).toBe(0);
      expect(state.discountData.isApplied).toBe(false);
      expect(state.discountData.error).toBe('Promo codes require server validation');

      state = checkoutReducer(state, applyPromoCode('SALE20'));
      expect(state.discountData.discountPercent).toBe(0);
      expect(state.discountData.isApplied).toBe(false);
      expect(state.discountData.error).toBe('Promo codes require server validation');
    });

    it('Branch 2: should apply server-validated discount and clamp out-of-range percentages', () => {
      state = checkoutReducer(
        state,
        setPromoCodeResult({
          promoCode: 'vip15',
          discountPercent: 15,
          isApplied: true,
        })
      );
      expect(state.discountData.promoCode).toBe('VIP15');
      expect(state.discountData.discountPercent).toBe(15);
      expect(state.discountData.isApplied).toBe(true);
      expect(state.discountData.error).toBe('');

      state = checkoutReducer(
        state,
        setPromoCodeResult({
          promoCode: 'MAX999',
          discountPercent: 250,
          isApplied: true,
        })
      );
      expect(state.discountData.discountPercent).toBe(100);
      expect(state.discountData.isApplied).toBe(true);
    });

    it('Branch 3: should reject invalid or negative server promo responses cleanly', () => {
      state = checkoutReducer(
        state,
        setPromoCodeResult({
          promoCode: 'EXPIRED',
          discountPercent: -10,
          isApplied: false,
          error: 'Promo code expired',
        })
      );
      expect(state.discountData.discountPercent).toBe(0);
      expect(state.discountData.isApplied).toBe(false);
      expect(state.discountData.error).toBe('Promo code expired');
    });

    it('should remove promo code and reset discount state', () => {
      state = checkoutReducer(
        state,
        setPromoCodeResult({
          promoCode: 'WELCOME10',
          discountPercent: 10,
          isApplied: true,
        })
      );
      expect(state.discountData.discountPercent).toBe(10);

      state = checkoutReducer(state, removePromoCode());
      expect(state.discountData.promoCode).toBe('');
      expect(state.discountData.discountPercent).toBe(0);
      expect(state.discountData.isApplied).toBe(false);
    });
  });

  // 3. STATEMENT & CONDITION COVERAGE: Form Data Updates
  describe('Form Data Updates (Statement Coverage)', () => {
    it('should update contact data', () => {
      state = checkoutReducer(
        state,
        updateContactData({
          name: 'Олександр Гагарін',
          phone: '+380501234567',
          email: 'alex@easybuy.ua',
        })
      );

      expect(state.contactData.name).toBe('Олександр Гагарін');
      expect(state.contactData.phone).toBe('+380501234567');
      expect(state.contactData.email).toBe('alex@easybuy.ua');
    });

    it('should update delivery data and recipient info', () => {
      state = checkoutReducer(
        state,
        updateDeliveryData({
          method: 'nova_poshta_branch',
          city: 'Київ',
          branch: 'Відділення №15',
          isAnotherRecipient: true,
          recipientName: 'Іван Петренко',
          recipientPhone: '+380679998877',
        })
      );

      expect(state.deliveryData.method).toBe('nova_poshta_branch');
      expect(state.deliveryData.city).toBe('Київ');
      expect(state.deliveryData.branch).toBe('Відділення №15');
      expect(state.deliveryData.isAnotherRecipient).toBe(true);
      expect(state.deliveryData.recipientName).toBe('Іван Петренко');
    });

    it('should update payment data and support Beta payment methods', () => {
      state = checkoutReducer(
        state,
        updatePaymentData({
          method: 'direct_seller_transfer',
          comment: 'Зателефонуйте перед доставкою',
          callMeBack: false,
        })
      );

      expect(state.paymentData.method).toBe('direct_seller_transfer');
      expect(state.paymentData.comment).toBe('Зателефонуйте перед доставкою');
      expect(state.paymentData.callMeBack).toBe(false);
    });

    it('should default payment method to cash_on_delivery for Beta mode on reset', () => {
      state = checkoutReducer(state, updatePaymentData({ method: 'card_online' }));
      expect(state.paymentData.method).toBe('card_online');

      state = checkoutReducer(state, resetCheckout());
      expect(state.paymentData.method).toBe('cash_on_delivery');
    });

    it('should reset checkout state back to initial values', () => {
      state = checkoutReducer(state, setStep(3));
      state = checkoutReducer(state, applyPromoCode('SALE20'));
      state = checkoutReducer(state, completeOrder('#EB-112233'));

      state = checkoutReducer(state, resetCheckout());
      expect(state.currentStep).toBe(0);
      expect(state.orderSuccess.isSuccess).toBe(false);
      expect(state.orderSuccess.orderId).toBeNull();
      expect(state.discountData.discountPercent).toBe(0);
    });
  });
});
