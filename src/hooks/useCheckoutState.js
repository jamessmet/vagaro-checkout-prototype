import { useState, useCallback, useMemo } from 'react';
import { INITIAL_CHECKOUT_STATE } from '../constants/mockData';

function computeTotals(state) {
  const { subtotal, discount, fee, taxRate, tip } = state;

  const discountAmount =
    discount.type === 'percent'
      ? subtotal * discount.value
      : discount.type === 'dollar'
      ? Math.min(discount.value, subtotal)
      : 0;

  const taxableSubtotal = Math.max(0, subtotal - discountAmount);
  const taxAmount = taxableSubtotal * taxRate;
  const feeAmount = fee.amount || 0;
  const tipAmount =
    tip.amount !== undefined ? tip.amount : subtotal * (tip.percent || 0);

  const total = taxableSubtotal + taxAmount + feeAmount + tipAmount;

  return {
    discountAmount: parseFloat(discountAmount.toFixed(2)),
    taxAmount: parseFloat(taxAmount.toFixed(2)),
    total: parseFloat(total.toFixed(2)),
    tipAmount: parseFloat(tipAmount.toFixed(2)),
  };
}

export function useCheckoutState() {
  const [state, setState] = useState(() => {
    const base = { ...INITIAL_CHECKOUT_STATE };
    const computed = computeTotals(base);
    return { ...base, ...computed };
  });

  const updateState = useCallback((patch) => {
    setState((prev) => {
      const next = { ...prev, ...patch };
      const computed = computeTotals(next);
      return { ...next, ...computed };
    });
  }, []);

  // Cart actions
  const removeCartItem = useCallback((itemId) => {
    setState((prev) => {
      const cartItems = prev.cartItems.filter((item) => item.id !== itemId);
      const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);
      const next = { ...prev, cartItems, subtotal };
      const computed = computeTotals(next);
      return { ...next, ...computed };
    });
  }, []);

  // Discount
  const applyDiscount = useCallback((type, value, label) => {
    updateState({
      discount: {
        type,
        value,
        amount: 0, // will be recomputed
        label: label || (type === 'percent' ? `${Math.round(value * 100)}% off` : `$${value.toFixed(2)} off`),
      },
    });
  }, [updateState]);

  const clearDiscount = useCallback(() => {
    updateState({ discount: { type: null, value: 0, amount: 0, label: '' } });
  }, [updateState]);

  // Fee
  const applyFee = useCallback((name, amount) => {
    updateState({ fee: { name, amount } });
  }, [updateState]);

  const clearFee = useCallback(() => {
    updateState({ fee: { name: '', amount: 0 } });
  }, [updateState]);

  // Note
  const setNote = useCallback((note) => {
    updateState({ note });
  }, [updateState]);

  // Tip
  const applyTip = useCallback((selectedPreset, amount) => {
    updateState({ tip: { selectedPreset, amount } });
  }, [updateState]);

  // Split pay
  const setSplitPay = useCallback((enabled, splits = []) => {
    updateState({ splitPay: { enabled, splits } });
  }, [updateState]);

  // Payment method
  const setPaymentMethod = useCallback((id) => {
    updateState({ selectedPaymentMethodId: id });
  }, [updateState]);

  const activeModifiers = useMemo(
    () => ({
      hasDiscount: state.discount.type !== null,
      hasFee: state.fee.amount > 0,
      hasNote: state.note.trim().length > 0,
      hasSplitPay: state.splitPay.enabled,
    }),
    [state.discount.type, state.fee.amount, state.note, state.splitPay.enabled],
  );

  return {
    state,
    activeModifiers,
    removeCartItem,
    applyDiscount,
    clearDiscount,
    applyFee,
    clearFee,
    setNote,
    applyTip,
    setSplitPay,
    setPaymentMethod,
  };
}
