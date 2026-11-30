import clsx from 'clsx';
import { layers, layerStyle, type LayerKey } from '../../lib/layers';

/** Small patterned square in a layout-layer colour. */
export function LayerSwatch({ layer, className }: { layer: LayerKey; className?: string }) {
  return (
    <span
      aria-hidden="true"
      data-pattern={layers[layer].pattern}
      className={clsx('layer-swatch layer-fill inline-block shrink-0', className)}
      style={layerStyle(layer)}
    />
  );
}
