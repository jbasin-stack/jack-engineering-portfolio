/**
 * Domain markers modelled on IC layout layers. Colours stay inside the site's
 * cool palette (blue, indigo, UW purple, teal) plus UW gold as the one warm
 * note; each layer also gets its own fill pattern, the way Virtuoso tells
 * layers apart, so neighbours never rely on hue alone.
 */
export type LayerKey = 'fab' | 'rf' | 'analog' | 'mixed' | 'digital';
export type LayerPattern = 'dots' | 'vertical' | 'diagonal' | 'cross' | 'diagonal-reverse';

export const layers: Record<LayerKey, { label: string; color: string; pattern: LayerPattern }> = {
  fab: { label: 'Fabrication', color: 'var(--layer-fab)', pattern: 'dots' },
  rf: { label: 'RF', color: 'var(--layer-rf)', pattern: 'vertical' },
  analog: { label: 'Analog', color: 'var(--layer-analog)', pattern: 'diagonal' },
  mixed: { label: 'Mixed-signal', color: 'var(--layer-mixed)', pattern: 'cross' },
  digital: { label: 'Digital', color: 'var(--layer-digital)', pattern: 'diagonal-reverse' },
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

/** Inline style that hands a layer's colour and pattern to CSS. */
export function layerStyle(key: LayerKey) {
  return { ['--layer' as string]: layers[key].color } as React.CSSProperties;
}
