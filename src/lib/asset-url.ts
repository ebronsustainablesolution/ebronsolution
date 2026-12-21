/** The published Lovable origin serves CDN assets, including on external hosts. */
const ASSET_ORIGIN = "https://ebronsolution.lovable.app";

export function assetUrl(asset: { url: string }): string {
  return asset.url.startsWith("/__l5e/assets-v1/")
    ? `${ASSET_ORIGIN}${asset.url}`
    : asset.url;
}
