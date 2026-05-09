export function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function formatNumber(n: number): string {
  return n.toLocaleString('fr-FR')
}

export function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4)
}
