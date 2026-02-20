// Vagaro Pro Checkout Prototype — Mock Data

export const MOCK_APPOINTMENT = {
  id: 'appt_001',
  clientName: 'Sarah Chen',
  clientPhone: '(415) 555-0192',
  clientAvatarInitials: 'SC',
  scheduledAt: '2026-02-20T10:30:00',
  durationMinutes: 75,
  status: 'confirmed',
  services: [
    {
      id: 'svc_001',
      name: 'Haircut & Blow Dry',
      staffName: 'Jordan R.',
      price: 65.00,
      durationMinutes: 45,
    },
    {
      id: 'svc_002',
      name: 'Eyebrow Tint',
      staffName: 'Maya L.',
      price: 18.00,
      durationMinutes: 30,
    },
  ],
};

export const INITIAL_CHECKOUT_STATE = {
  cartItems: [
    {
      id: 'svc_001',
      name: 'Haircut & Blow Dry',
      staffName: 'Jordan R.',
      price: 65.00,
      durationMinutes: 45,
    },
    {
      id: 'svc_002',
      name: 'Eyebrow Tint',
      staffName: 'Maya L.',
      price: 18.00,
      durationMinutes: 30,
    },
  ],
  subtotal: 83.00,
  discount: { type: null, value: 0, amount: 0, label: '' }, // type: null|'percent'|'dollar'
  fee: { name: '', amount: 0 },
  note: '',
  taxRate: 0.0875,
  taxAmount: 0,      // computed: (subtotal - discount.amount) * taxRate
  tip: { selectedPreset: null, amount: 0 },
  splitPay: { enabled: false, splits: [] },
  selectedPaymentMethodId: 'card',
  total: 0,          // computed
};

export const TIP_OPTIONS = [
  { id: 'no_tip', label: 'No Tip', percent: 0,    isCustom: false },
  { id: 'tip_15', label: '15%',    percent: 0.15, isCustom: false },
  { id: 'tip_20', label: '20%',    percent: 0.20, isCustom: false },
  { id: 'tip_25', label: '25%',    percent: 0.25, isCustom: false },
  { id: 'custom', label: 'Custom', percent: null, isCustom: true  },
];

export const PAYMENT_METHODS = [
  { id: 'card',        label: 'Credit Card', icon: '💳' },
  { id: 'cash',        label: 'Cash',        icon: '💵' },
  { id: 'contactless', label: 'Tap to Pay',  icon: '📱' },
  { id: 'gift_card',   label: 'Gift Card',   icon: '🎁' },
];

export const MOCK_CALENDAR_DAY = {
  date: '2026-02-20',
  dayLabel: 'Thu, Feb 20',
  appointments: [
    {
      id: 'appt_000',
      clientName: 'Alex Rivera',
      time: '9:00 AM',
      duration: 60,
      services: ['Color Treatment'],
      status: 'completed',
    },
    {
      id: 'appt_001',
      clientName: 'Sarah Chen',
      time: '10:30 AM',
      duration: 75,
      services: ['Haircut & Blow Dry', 'Eyebrow Tint'],
      status: 'confirmed',
    },
    {
      id: 'appt_002',
      clientName: 'Marcus Johnson',
      time: '1:00 PM',
      duration: 45,
      services: ['Beard Trim & Style'],
      status: 'confirmed',
    },
  ],
};
