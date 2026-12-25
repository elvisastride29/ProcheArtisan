export function passwordStrength(value) {
  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[A-Za-z]/.test(value) && /\d/.test(value)) score += 1;
  if (value.length >= 12 || /[^A-Za-z0-9]/.test(value)) score += 1;
  return score;
}

export const strengthLabel = (value) => ['8 car. min', 'Faible', 'Correct', 'Fort'][passwordStrength(value)];

/** Classes des trois jauges ; « empty » et « strong » varient selon la page. */
export function strengthBars(value, { base, empty, strong = 'bg-primary' }) {
  const score = passwordStrength(value);
  const color = (index) => (score < index ? empty : score === 1 ? 'bg-red-400' : score === 2 ? 'bg-amber-400' : strong);
  return Object.fromEntries([1, 2, 3].map((index) => [`barClass-${index}`, `${base} ${color(index)}`]));
}
