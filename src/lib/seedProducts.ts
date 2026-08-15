import type { ProductDraft } from '../types'

// Illustrative sample data so the listing has something to show on first load.
//
// I leaned these towards the cards-domain analogues of a depleting stock line:
// card blanks held at a personalisation bureau, fulfilment consumables, items
// in a rewards redemption catalogue. Those are the real operations where a
// quantity falls to zero and the line then comes off the list, which is the
// rule this exercise is built around, so the sample data may as well point at
// where it genuinely happens.
//
// Nothing here names a real card programme, product, rate or code: this is
// flavour on the sample data, not a domain model. Every seeded row has
// `imageUrl: null`, so each one renders the generated tile. Nothing is
// presented as real photography. One row is left without a description, so the
// detail dialog's empty state is reachable without editing anything.
// `Travel Adaptor Kit` sits at 0 so the out-of-stock state is visible
// immediately. Empty this array to see the first-run empty states.
export const SEED_PRODUCTS: ProductDraft[] = [
  {
    name: 'Contactless Card Blank',
    category: 'Card Stock',
    description:
      'Unpersonalised contactless plastic held at the personalisation bureau. Drawn down as cards are issued.',
    price: '4.20',
    quantity: '1250',
    imageUrl: null,
  },
  {
    name: 'PIN Mailer Insert',
    category: 'Fulfilment',
    description:
      'Tamper-evident insert used when a PIN is posted separately from the card.',
    price: '0.35',
    quantity: '480',
    imageUrl: null,
  },
  {
    name: 'Cabin Luggage Set',
    category: 'Redemption',
    description:
      'Two-piece cabin set offered in the rewards catalogue. Comes off the catalogue once units run out.',
    price: '189.00',
    quantity: '12',
    imageUrl: null,
  },
  {
    name: 'Merchant Dining Voucher',
    category: 'Vouchers',
    description: '',
    price: '50.00',
    quantity: '36',
    imageUrl: null,
  },
  {
    name: 'Travel Adaptor Kit',
    category: 'Redemption',
    description:
      'Universal adaptor with two USB-C ports. Depleted, so not redeemable until restocked.',
    price: '45.00',
    quantity: '0',
    imageUrl: null,
  },
]
