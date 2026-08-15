const formatter = new Intl.NumberFormat('en-MY', {
  style: 'currency',
  currency: 'MYR',
})

// Prices are stored as numbers and formatted only at the edge, so no component
// has to remember how many decimal places to show.
export function formatPrice(value: number): string {
  return formatter.format(value)
}
