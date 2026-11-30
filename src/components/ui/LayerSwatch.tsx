import clsx from 'clsx';
import { layers, type LayerKey } from '../../lib/layers';

/** Small hatched square in a layout-layer colour. */
export function LayerSwatch({ layer, className }: { layer: LayerKey; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={clsx('layer-swatch inline-block shrink-0', className)}
      style={{ ['--layer' as string]: layers[layer].color }}
    />
  );
}
