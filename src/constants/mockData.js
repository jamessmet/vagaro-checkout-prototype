// Vagaro Pro Checkout Prototype — Mock Data

export const MOCK_CUSTOMER = {
  id: 'c1',
  name: 'Sarah Chen',
  initials: 'SC',
  membership: 'VIP Color Club',
  membershipActive: true,
  loyaltyPoints: 240,
  email: 'sarah.chen@email.com',
  phone: '+1 (415) 555-0182',
};

export const MOCK_APPOINTMENT = {
  id: 'appt_001',
  clientName: 'Sarah Chen',
  clientInitials: 'SC',
  clientAvatarInitials: 'SC',
  clientPhone: '+1 (415) 555-0182',
  membership: 'VIP Color Club',
  scheduledAt: '2026-02-24T10:00:00',
  startHour: 10,       // 10 AM
  durationHours: 2.5,
  durationMinutes: 150,
  services: [
    {
      id: 'svc_001',
      name: 'Balayage',
      price: 185.00,
      discountedPrice: 166.50,
      discountPercent: 10,
      discountLabel: '-10%',
      provider: 'Mia Russo',
      providerInitials: 'MR',
      durationMinutes: 90,
      autoDiscounted: true,
    },
    {
      id: 'svc_002',
      name: 'Blowout',
      price: 45.00,
      provider: 'Mia Russo',
      providerInitials: 'MR',
      durationMinutes: 60,
    },
  ],
};

// Tip presets — calculated on $209.40 (total before tip)
export const TIP_PRESETS = [
  { id: 'tip_18', percent: 18, amount: 37.69 },
  { id: 'tip_20', percent: 20, amount: 41.88 },
  { id: 'tip_22', percent: 22, amount: 46.07 },
  { id: 'tip_25', percent: 25, amount: 52.35 },
];

export const PAYMENT_METHODS_DIGITAL = [
  { id: 'tap',    label: 'Tap to Pay',    icon: 'wifi-outline',             default: true },
  { id: 'card',   label: 'Visa ••4242',   icon: 'card-outline' },
  { id: 'reader', label: 'Card Reader',   icon: 'reader-outline' },
];

export const PAYMENT_METHODS_CASH = [
  { id: 'cash',  label: 'Cash',  icon: 'cash-outline' },
  { id: 'check', label: 'Check', icon: 'document-text-outline' },
];

export const PAYMENT_METHODS_ADVANCED = [
  { id: 'gift',  label: 'Gift Card',          icon: 'gift-outline' },
  { id: 'bnpl',  label: 'Buy Now Pay Later',  icon: 'time-outline' },
  { id: 'send',  label: 'Send to Customer',   icon: 'phone-portrait-outline' },
  { id: 'split', label: 'Split Payment',      icon: 'git-branch-outline' },
];

export const PRESET_DISCOUNTS = [
  { id: 'd1', label: 'Staff',       value: 20, type: 'percent' },
  { id: 'd2', label: 'Loyalty',     value: 10, type: 'percent' },
  { id: 'd3', label: 'First Visit', value: 15, type: 'percent' },
  { id: 'd4', label: 'Referral',    value: 10, type: 'fixed'   },
];

export const SAVED_CHECKOUT = {
  customer: 'Jordan M.',
  service: 'Haircut',
  total: 65.00,
};

// Initial cart — mirrors MOCK_APPOINTMENT services
export const INITIAL_CART = [
  {
    id: 'svc_001',
    name: 'Balayage',
    price: 185.00,
    discountedPrice: 166.50,
    discountPercent: 10,
    discountLabel: '-10%',
    provider: 'Mia Russo',
    providerInitials: 'MR',
    autoDiscounted: true,
  },
  {
    id: 'svc_002',
    name: 'Blowout',
    price: 45.00,
    provider: 'Mia Russo',
    providerInitials: 'MR',
  },
];

export const MEMBERSHIP_DISCOUNT = -18.50;
export const TAX_RATE = 0.085;

// Legacy compat — used by old CalendarScreen
export const MOCK_CALENDAR_DAY = {
  date: '2026-02-24',
  dayLabel: 'Tue, Feb 24',
};

// More sheet actions
export const MORE_ACTIONS = {
  PAYMENT: [
    { id: 'invoice',    label: 'Invoice',            desc: 'Create & send invoice',         icon: 'document-outline' },
    { id: 'iou',        label: 'IOU',                desc: 'Record a promise to pay',        icon: 'pencil-outline' },
    { id: 'bnpl',       label: 'Buy Now Pay Later',  desc: 'Offer flexible payment plans',   icon: 'time-outline' },
    { id: 'send',       label: 'Send to Customer',   desc: 'Customer pays on their device',  icon: 'phone-portrait-outline' },
  ],
  CUSTOMER: [
    { id: 'group',      label: 'Group Checkout',     desc: 'Add more clients to this ticket',icon: 'people-outline' },
    { id: 'change',     label: 'Change Customer',    desc: 'Reassign this checkout',         icon: 'swap-horizontal-outline' },
    { id: 'walkin',     label: 'Add Walk-in',         desc: 'No appointment needed',          icon: 'person-add-outline' },
  ],
  CART: [
    { id: 'save',       label: 'Save for Later',     desc: 'Park this checkout',             icon: 'bookmark-outline' },
    { id: 'restore',    label: 'Restore Saved Cart', desc: 'Resume parked checkout',         icon: 'refresh-outline' },
    { id: 'provider',   label: 'Change Provider',    desc: 'Reassign service provider',      icon: 'person-outline' },
    { id: 'price',      label: 'Change Price',       desc: 'Override service price',         icon: 'pricetag-outline' },
  ],
};
