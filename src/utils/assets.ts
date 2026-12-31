import assetsData from '../data/assets.json';

export type AssetKind = 'card' | 'brochure' | 'corporate' | 'gallery';

export interface AssetImageVariant {
  src: string;
  width: number;
  height: number;
}

export interface AssetPageImage {
  full: AssetImageVariant;
  thumb: AssetImageVariant;
}

export interface AssetEntry {
  id: string;
  kind: AssetKind;
  images: AssetPageImage[];
}

const assets = assetsData as AssetEntry[];

export function getAsset(id: string, kind?: AssetKind): AssetEntry | undefined {
  return assets.find((entry) => entry.id === id && (!kind || entry.kind === kind));
}

export function getAssetsByKind(kind: AssetKind): AssetEntry[] {
  return assets.filter((entry) => entry.kind === kind);
}
