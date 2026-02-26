import React, { createContext, useContext, useState, useMemo } from 'react';
import { INITIAL_CART, MEMBERSHIP_DISCOUNT, TAX_RATE } from '../constants/mockData';

const CheckoutContext = createContext(null);

export function CheckoutProvider({ children }) {
  const [cartItems, setCartItems] = useState(INITIAL_CART);
  const [additionalDiscount, setAdditionalDiscount] = useState(null);
  // additionalDiscount: { id, label, value, type: 'percent'|'fixed' } | null
  const [fee, setFee] = useState(null);
  // fee: { name, amount } | null
  const [note, setNote] = useState('');
  const [tipAmount, setTipAmount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('tap');
  const [savedCart] = useState({ customer: 'Jordan M.', service: 'Haircut', total: 65.00 });
  const [checkoutBadgeCount] = useState(1);

  const totals = useMemo(() => {
    // subtotal = sum of displayed (discounted) prices
    // Balayage shows $166.50, Blowout $45 → $211.50
    const subtotal = cartItems.reduce(
      (sum, item) => sum + (item.discountedPrice ?? item.price),
      0,
    );

    // Membership line shown separately (VIP Color Club benefit)
    const membershipDiscount = cartItems.length > 0 ? MEMBERSHIP_DISCOUNT : 0;

    const additionalDiscountAmount = additionalDiscount
      ? additionalDiscount.type === 'percent'
        ? -(subtotal * additionalDiscount.value / 100)
        : -additionalDiscount.value
      : 0;

    const feeAmount = fee?.amount ?? 0;

    // Tax base = subtotal - membership - additional discount + fee
    const taxBase = Math.max(
      0,
      subtotal + membershipDiscount + additionalDiscountAmount + feeAmount,
    );
    const tax = taxBase * TAX_RATE;

    // tipBase = total before tip (what tip % is applied to)
    const tipBase = taxBase + tax;
    const total = tipBase + tipAmount;

    return {
      subtotal:                 parseFloat(subtotal.toFixed(2)),
      membershipDiscount:       parseFloat(membershipDiscount.toFixed(2)),
      additionalDiscountAmount: parseFloat(additionalDiscountAmount.toFixed(2)),
      feeAmount:                parseFloat(feeAmount.toFixed(2)),
      tax:                      parseFloat(tax.toFixed(2)),
      tipBase:                  parseFloat(tipBase.toFixed(2)),
      tipAmount:                parseFloat(tipAmount.toFixed(2)),
      total:                    parseFloat(total.toFixed(2)),
    };
  }, [cartItems, additionalDiscount, fee, tipAmount]);

  const removeCartItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const activeModifiers = useMemo(() => ({
    hasDiscount: additionalDiscount !== null,
    hasFee:      fee !== null && (fee?.amount ?? 0) > 0,
    hasNote:     note.trim().length > 0,
    hasSplitPay: false,
    hasTip:      tipAmount > 0,
  }), [additionalDiscount, fee, note, tipAmount]);

  return (
    <CheckoutContext.Provider
      value={{
        cartItems,
        setCartItems,
        removeCartItem,
        additionalDiscount,
        setAdditionalDiscount,
        fee,
        setFee,
        note,
        setNote,
        tipAmount,
        setTipAmount,
        paymentMethod,
        setPaymentMethod,
        savedCart,
        checkoutBadgeCount,
        totals,
        activeModifiers,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const ctx = useContext(CheckoutContext);
  if (!ctx) throw new Error('useCheckout must be used within CheckoutProvider');
  return ctx;
}
