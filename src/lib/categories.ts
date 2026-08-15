// A fixed list rather than free text: it makes the form a mix of input types
// (text, select, number) and keeps the listing's category labels consistent
// without needing a second maintenance screen to manage them.
//
// The labels lean towards the cards-domain analogues where "a quantity that
// depletes to zero and then comes off the list" is a real operation: card
// stock, fulfilment consumables, rewards redemption, vouchers. They are
// deliberately generic within that: no product codes, no rates, nothing
// specific to any real card programme.
export const CATEGORIES = [
  'Card Stock',
  'Fulfilment',
  'Redemption',
  'Vouchers',
] as const
