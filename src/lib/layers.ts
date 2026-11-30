/**
 * Domain colours borrowed from IC layout layer palettes (diffusion green,
 * metal1 blue, poly red, ...). The same colour marks a domain everywhere:
 * project dies, expertise columns, and tags.
 */
export type LayerKey = 'fab' | 'rf' | 'analog' | 'mixed' | 'digital';

export const layers: Record<LayerKey, { label: string; color: string }> = {
  fab: { label: 'Fabrication', color: 'oklch(0.56 0.13 152)' },
  rf: { label: 'RF', color: 'oklch(0.62 0.15 62)' },
  analog: { label: 'Analog', color: 'oklch(0.55 0.17 255)' },
  mixed: { label: 'Mixed-signal', color: 'oklch(0.52 0.15 300)' },
  digital: { label: 'Digital', color: 'oklch(0.56 0.18 25)' },
};

/** Map a project or skill domain string onto a layer. */
export function layerFor(domain: string): LayerKey {
  const d = domain.toLowerCase();
  if (d.includes('fab')) return 'fab';
  if (d.startsWith('rf')) return 'rf';
  if (d.includes('mixed')) return 'mixed';
  if (d.includes('digital')) return 'digital';
  return 'analog';
}
