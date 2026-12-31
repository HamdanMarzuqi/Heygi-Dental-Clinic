import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const page = readFileSync("out/index.html", "utf8").replace(
  /<script\b[^>]*>[\s\S]*?<\/script>/gi,
  "",
);
for (const section of ["home", "lokasi", "dokter", "layanan", "fasilitas", "faq", "testimoni"])
  assert.equal(page.split(`id="${section}"`).length, 2, section);
for (const code of ["45264", "45162", "45454", "45283", "41211"])
  assert.ok(page.includes(code), code);
assert.equal(page.match(/<h1\b/g)?.length, 1);
const reveals = page.match(/<[^>]+data-reveal[^>]*>/g) ?? [];
for (const name of [
  "portrait",
  "intro",
  "gallery",
  "servicePanel",
  "doctorCard",
  "branchInfo",
  "branchStories",
]) {
  assert.ok(
    reveals.some((tag) => tag.includes(`class="${name}"`)),
    `Missing reveal: ${name}`,
  );
}
const reviews = page
  .split('class="heroReviews"')[1]
  .split("</ul>")[0]
  .replace(/<!--.*?-->/g, "");
assert.match(reviews, /\b910 ulasan Google/);
assert.equal(reviews.match(/<li>/g)?.length, 5);
assert.equal(page.match(/<details\b/g)?.length, 6);
assert.doesNotMatch(page, /aggregateRating|wa\.me\/null|Rp 0/);
for (const [, src] of page.matchAll(/<img [^>]*?src="(\/[^"?]+)/g))
  assert.ok(existsSync("out" + src), src);
assert.equal(page.match(/class="address"/g)?.length, 5);
const footer = page.split("<footer")[1].split("</footer>")[0];
assert.equal(page.split("</main>")[0].match(/maps\/search\/\?api=1/g)?.length, 5);
assert.equal(footer.match(/maps\/search\/\?api=1/g)?.length, 5);
for (const id of ["home", "lokasi", "dokter", "layanan", "fasilitas", "faq", "testimoni"])
  assert.ok(footer.includes(`href="#${id}"`), id);
assert.doesNotMatch(footer, /footerMark|HEYGI DENTAL/);
assert.match(footer, /instagram\.com\/heygi\.dental/);
assert.match(footer, /tiktok\.com\/@heygi\.dental/);
assert.ok(page.includes("09.00–21.00 WIB"));
assert.ok(existsSync("out/og/og-image.jpg"));

const story = page.match(
  /<section\b[^>]*aria-labelledby="story-title"[^>]*>([\s\S]*?)<\/section>/,
)?.[1];
assert.ok(story, "Bagian Tentang Heygi Dental mempunyai label aksesibel");
assert.match(story, /<h2 id="story-title">/);
assert.match(story, /<svg\b[^>]*class="storyOrnament"[^>]*aria-hidden="true"/);
assert.match(story, /Tentang Heygi Dental/);
assert.match(story, /<ol>/);
assert.match(story, /<article\b[^>]*data-reveal[^>]*>/);

const catalog = page.split('id="layanan"')[1].split("</section>")[0];
assert.equal(catalog.match(/data-treatment=/g)?.length, 15);
assert.equal(catalog.match(/<option\b/g)?.length, 6);
assert.equal(catalog.match(/aria-pressed=/g)?.length, 6);
assert.equal(catalog.match(/aria-expanded=/g)?.length, 15);
const panels = [...catalog.matchAll(/aria-controls="(example-[^"]+)"/g)];
assert.equal(panels.length, 15);
for (const [, panel] of panels) {
  const tag = catalog.match(new RegExp(`<div id="${panel}"[^>]*>`))?.[0];
  assert.ok(tag?.includes('inert=""'), `${panel}: panel tertutup tidak menerima fokus`);
}
assert.match(page, /<div class="track"[^>]*tabindex="0"[^>]*aria-label="Galeri fasilitas"/i);
assert.equal(catalog.match(/<img /g)?.length, 31);
assert.match(catalog, /<dialog\b/);
const profile = page.split('id="dokter"')[1].split("</section>")[0];
assert.equal(profile.match(/<h2\b/g)?.length, 1);
assert.match(profile, /drg\. Alfina Subiantoro, MARS/);
assert.equal(profile.match(/class="doctorCard"/g)?.length, 8);
assert.equal(profile.match(/Profil contoh/g)?.length, 7);
assert.match(profile, /contoh fiktif/);
assert.match(profile, /care0\.webp/);
assert.ok(existsSync("out/images/enamel-pattern.svg"));
assert.ok(page.includes('id="fasilitas" class="facilities"'));
assert.match(profile, /Foto ilustrasi/);
const [locations, afterLocations] = page.split('id="lokasi"')[1].split('id="artikel"');
const articles = afterLocations.split('id="faq"')[0];
assert.equal(articles.match(/<article\b/g)?.length, 6);
assert.equal(articles.match(/Baca selengkapnya/g)?.length, 6);
assert.equal(page.match(/class="fab"/g)?.length, 1);
assert.ok(page.includes('href="https://wa.me/6281337739191?text='));
assert.ok(locations.includes('id="testimoni"'));
assert.equal(locations.match(/aria-pressed=/g)?.length, 5);
assert.equal(locations.match(/aria-pressed="true"/g)?.length, 1);
assert.equal(locations.match(/aria-controls="branch-info"/g)?.length, 5);
assert.ok(locations.includes('id="branch-info"'));
assert.ok(!locations.includes("<select"));
assert.ok(locations.includes("Temukan Cabang Heygi Dental"));
for (const code of ["45264", "45162", "45454", "45283", "41211"]) {
  const maps = [...locations.matchAll(/href="(https:\/\/www.google.com\/maps\/search[^" ]+)"/g)];
  assert.equal(maps.filter(([, url]) => url.includes(code)).length, 1, code);
}
assert.equal(new Set([...locations.matchAll(/<img [^>]*src="([^"]+)"/g)].map((m) => m[1])).size, 5);
assert.equal(locations.match(/09.00–21.00 WIB/g)?.length, 5);
assert.equal(page.match(/Contoh fiktif/g)?.length, 4);
assert.doesNotMatch(locations, /href="[^"]*maps\/search[^>]*>Lihat ulasan/);

console.log("Static landing page checks passed");
