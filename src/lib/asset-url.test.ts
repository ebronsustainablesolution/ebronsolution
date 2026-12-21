import { strict as assert } from "node:assert";
import { test } from "node:test";
import { assetUrl } from "./asset-url";
import hero from "../assets/hero-woman.png.asset.json";

test("CDN photos use their working host instead of the Netlify page origin", () => {
  assert.equal(assetUrl(hero), `https://ebronsolution.lovable.app${hero.url}`);
});

test("already absolute image URLs are preserved", () => {
  const url = "https://ebronsolution.lovable.app/example.png";
  assert.equal(assetUrl({ url }), url);
});

test("bundled local images are not redirected to Lovable", () => {
  assert.equal(assetUrl({ url: "/assets/solar-home.jpg" }), "/assets/solar-home.jpg");
});
