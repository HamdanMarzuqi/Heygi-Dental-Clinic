import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const page = readFileSync("out/index.html", "utf8").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
for (const section of [
  "home",
  "lokasi",
  "dokter",
  "layanan",
  "fasilitas",
  "faq",
  "testimoni",
])
  assert.equal(page.split(`id="${section}"`).length, 2, section);
for (const code of ["45264", "45162", "45454", "45283", "41211"])
  assert.ok(page.includes(code), code);
assert.equal(page.match(/<h1\b/g)?.length, 1);
assert.equal(page.match(/<details\b/g)?.length, 6);
assert.doesNotMatch(page, /aggregateRating|wa\.me\/null|Rp 0/);
for (const [, src] of page.matchAll(/<img [^>]*?src="(\/[^"?]+)/g))
  assert.ok(existsSync("out" + src), src);
assert.equal(page.match(/class="address"/g)?.length, 5);
assert.equal(page.match(/maps\/search\/\?api=1/g)?.length, 5);
assert.ok(page.includes('09.00–21.00 WIB'));
assert.ok(existsSync('out/og/og-image.jpg'));


const catalog = page.split('id="layanan"')[1].split('</section>')[0];
assert.equal(catalog.match(/data-treatment=/g)?.length, 15);
assert.equal(catalog.match(/<option\b/g)?.length, 6);
assert.equal(catalog.match(/aria-pressed=/g)?.length, 6);
assert.equal(catalog.match(/aria-expanded=/g)?.length, 15);
assert.equal(catalog.match(/<img /g)?.length, 31);
assert.match(catalog, /<dialog\b/);
const profile = page.split('id="dokter"')[1].split('</section>')[0];
assert.equal(profile.match(/<h2\b/g)?.length, 1);
assert.match(profile, /drg\. Alfina Subiantoro, MARS/);
assert.match(profile, /care0\.webp/);
assert.match(profile, /Foto ilustrasi/);
const locations = page.split('id="lokasi"')[1].split('id="faq"')[0];
assert.ok(locations.includes('id="testimoni"'));
assert.equal(locations.match(/aria-pressed=/g)?.length, 5);
assert.equal(locations.match(/aria-pressed="true"/g)?.length, 1);
assert.equal(locations.match(/aria-controls="branch-info"/g)?.length, 5);
assert.ok(locations.includes('id="branch-info"'));
assert.ok(!locations.includes('<select'));
assert.ok(locations.includes('Temukan Cabang Heygi Dental'));
for (const code of ['45264', '45162', '45454', '45283', '41211']) {
  const maps = [...locations.matchAll(/href="(https:\/\/www.google.com\/maps\/search[^" ]+)"/g)];
  assert.equal(maps.filter(([, url]) => url.includes(code)).length, 1, code);
}
assert.equal(new Set([...locations.matchAll(/<img [^>]*src="([^"]+)"/g)].map(m => m[1])).size, 5);
assert.equal(locations.match(/09.00–21.00 WIB/g)?.length, 5);
assert.doesNotMatch(page, /Contoh fiktif|Cerita simulasi/);
assert.doesNotMatch(locations, /href="[^"]*maps\/search[^>]*>Lihat ulasan/);

console.log('Static landing page checks passed');
