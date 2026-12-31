import Reveal from "../components/Reveal";
import { existsSync } from "node:fs";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  MapPin,
  Star,
  CircleCheck,
  Plus,
  Heart,
  Stethoscope,
  ClipboardCheck,
  CalendarCheck,
} from "lucide-react";
import {
  brandProfile as brand,
  branches,
  coreValues,
  doctors,
  faqs,
  hero,
  heroPhoto,
  milestones,
  nav,
} from "../data/heygiData";
import { buildGoogleMapsUrl } from "../lib/links";
import { clinicGraph } from "../lib/seo";
import { Gallery, Locations, Contact, Brand } from "./interactive";

const icons = [Stethoscope, ClipboardCheck, CalendarCheck, CircleCheck, Heart];
import { Treatments } from "./showcase";
const articles = [
  {
    image: "damping-1",
    category: "Gigi anak",
    title: "Bikin anak betah menyikat gigi",
    summary: "Coba lagu dua menit dan beri anak kesempatan memilih sikatnya sendiri.",
  },
  {
    image: "periksa-1",
    category: "Pencegahan",
    title: "Apa yang terjadi saat scaling?",
    summary: "Kenali cara dokter membersihkan karang gigi di sepanjang garis gusi.",
  },
  {
    image: "behel-1",
    category: "Ortodonti",
    title: "Cara membersihkan sela behel",
    summary: "Sikat kecil bisa membantu menjangkau sisa makanan di balik kawat.",
  },
  {
    image: "bleaching-1",
    category: "Kebiasaan",
    title: "Kopi dan warna gigi, apa kaitannya?",
    summary: "Kenali penyebab noda kopi dan cara sederhana merawat senyum setelahnya.",
  },
  {
    image: "konsultasi-1",
    category: "Konsultasi",
    title: "Gigi ngilu saat minum es?",
    summary: "Catat kapan rasa ngilu muncul dan berapa lama bertahan sebelum konsultasi.",
  },
  {
    image: "periksa-0",
    category: "Kunjungan",
    title: "Kapan perlu periksa gigi lagi?",
    summary: "Jarak antarkunjungan bisa berbeda. Ini yang dipertimbangkan dokter gigi.",
  },
];

export default async function Page() {
  // Data contoh berlabel (7 dokter + ulasan fiktif) ikut tampil di produksi.
  // Set NEXT_PUBLIC_PREVIEW=false saat build untuk menyembunyikannya.
  const preview = process.env.NEXT_PUBLIC_PREVIEW !== "false";
  const examples = preview ? (await import("../data/demoReviews")).samples : undefined;
  const team = [
    { name: doctors[0].name, focus: doctors[0].role },
    ...(preview ? (await import("../data/demoDoctors")).demoDoctors : []),
  ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(clinicGraph()).replace(/</g, "\\u003c"),
        }}
      />
      <main id="home">
        <section className="hero">
          <svg
            className="tooth"
            viewBox="0 0 160 180"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          >
            <path d="M96 27C77 28 54 1 29 19S15 76 25 96s13 68 29 68 11-49 26-49 12 49 28 49 18-40 28-68 23-58 0-76Q117 3 82 22M50 65Q79 92 110 65M103 63l9 1 1 9" />
          </svg>
          <div className="wrap heroGrid">
            <Reveal as="figure" direction="left" className="portrait">
              <Image
                src={heroPhoto.src}
                width={heroPhoto.width}
                height={heroPhoto.height}
                alt={heroPhoto.alt}
                fetchPriority="high"
                loading="eager"
              />
              {heroPhoto.isPlaceholder && <figcaption>Ilustrasi AI</figcaption>}
              <div className="hours">
                <Clock3 size={24} />
                <div>
                  Buka setiap hari<strong>{brand.uniformHoursLabel}</strong>
                </div>
              </div>
              <svg
                className="enamelShine"
                viewBox="0 0 60 60"
                aria-hidden="true"
                fill="currentColor"
              >
                <path d="M22 10Q24 29 41 31Q24 33 22 52Q20 33 3 31Q20 29 22 10Z" />
                <path d="M46 1Q47 11 56 12Q47 13 46 23Q45 13 36 12Q45 11 46 1Z" />
              </svg>
              <svg className="rays" viewBox="0 0 80 72" aria-hidden="true">
                <path
                  d="M8 40 21 9M26 49 56 21M37 64 71 56"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </Reveal>
            <Reveal delay={0.1} className="intro">
              <p className="label">{hero.eyebrow}</p>
              <h1>
                {hero.title.intro}{" "}
                <span>
                  {hero.title.ending}
                  <svg aria-hidden="true" viewBox="0 0 300 25" preserveAspectRatio="none">
                    <path d="M3 5Q120 36 296 4Q148 46 3 5" fill="currentColor" />
                  </svg>
                </span>
              </h1>
              <p className="lead">{hero.subtitle}</p>
              <div className="heroReviews">
                <strong>
                  {hero.googleReviews.reduce((sum, item) => sum + item.count, 0)} ulasan Google
                </strong>
                <ul>
                  {hero.googleReviews.map(({ name, rating, count }) => (
                    <li key={name}>
                      <b>{name}</b>
                      <strong>
                        <Star size={14} fill="currentColor" aria-hidden="true" /> {rating}
                      </strong>
                      <small>{count} ulasan</small>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="actions">
                <a className="btn" href="#lokasi">
                  <MapPin size={19} />
                  Lihat Lokasi
                </a>
                <Contact />
              </div>
            </Reveal>
          </div>
          <svg className="wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
            <path fill="currentColor" d="M0 10Q400 100 890 35T1440 22V80H0Z" />
          </svg>
        </section>
        <section className="storySection" aria-labelledby="story-title">
          <div className="wrap pad split story">
            <Reveal>
              <div className="storyIntro">
                <p className="label">Tentang Heygi Dental</p>
                <svg
                  className="storyOrnament"
                  viewBox="0 0 66 34"
                  aria-hidden="true"
                  focusable="false"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 9C14 4 6 7 6 14c0 4 2 7 3 12 1 4 3 6 5 4 2-2 1-8 4-8s2 6 4 8c2 2 4 0 5-4 1-5 3-8 3-12 0-6-6-9-10-5l-3 2" />
                  <path d="M36 2v8m-4-4h8" />
                  <path d="M52 15c-4-3-8-1-8 3 0 3 1 4 2 7 1 3 2 4 3 2 1-1 1-4 2-4s1 3 2 4c1 2 2 1 3-2 1-3 2-4 2-7 0-4-4-6-6-3l-2 1" />
                </svg>
              </div>
              <h2 id="story-title">
                Berawal dari satu tujuan, <em>lebih dekat dengan keluarga.</em>
              </h2>
              <ol>
                {milestones.map((m) => (
                  <li key={m.title}>
                    <small>{m.year}</small>
                    <h3>{m.title}</h3>
                    <p>{m.description}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
            <div>
              {coreValues.map((v, i) => {
                const Icon = icons[i] || Heart;
                return (
                  <Reveal as="article" delay={i * 0.07} key={v.id}>
                    <Icon aria-hidden="true" />
                    <div>
                      <h3>{v.title}</h3>
                      <p>{v.description}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
        <section id="fasilitas" className="facilities">
          <div className="wrap pad">
            <Reveal as="p" className="label">
              Fasilitas
            </Reveal>
            <Reveal as="h2">
              Ruang yang nyaman <em>untuk keluarga.</em>
            </Reveal>
            <Reveal as="p">
              Setiap cabang memiliki sedikitnya dua ruang tindakan untuk melayani #SobatHeygi.
            </Reveal>
            <Gallery group="clinic" />
          </div>
        </section>
        <section id="layanan" aria-labelledby="services-title">
          <div className="wrap pad">
            <Reveal as="p" className="label">
              Layanan
            </Reveal>
            <Reveal as="h2" id="services-title">
              Perawatan untuk setiap kebutuhan.
            </Reveal>
            <Treatments />
          </div>
        </section>
        <section id="dokter" aria-labelledby="doctor-title">
          <div className="wrap pad">
            <Reveal className="teamIntro">
              <h2 id="doctor-title">
                {preview ? "Tim dokter gigi" : "Kenali pendiri"} <span>Heygi Dental</span>
              </h2>
              <p>
                {preview
                  ? "Pratinjau desain: tujuh profil selain pendiri adalah contoh fiktif."
                  : doctors[0].bio}
              </p>
            </Reveal>
            <ul className="doctorGrid">
              {team.map((doctor, index) => {
                const founder = index === 0;
                const photo =
                  preview && !founder ? `/images/doctors/demo-${index}.webp` : "/images/care0.webp";
                const hasPhoto = founder || existsSync(`public${photo}`);
                return (
                  <Reveal
                    as="li"
                    delay={(index % 4) * 0.07}
                    key={doctor.name}
                    className="doctorCard"
                  >
                    <div className="doctorPhoto">
                      {hasPhoto ? (
                        <Image
                          src={photo}
                          alt={preview ? "" : "Demonstrasi cara menyikat gigi pada model rahang"}
                          width={preview ? 480 : 410}
                          height={preview ? 600 : 410}
                        />
                      ) : (
                        <div className="doctorInitials" aria-hidden="true">
                          {doctor.name
                            .split(" ")
                            .slice(1, 3)
                            .map((word) => word[0])
                            .join("")}
                        </div>
                      )}
                      {index > 0 ? (
                        <span>Profil contoh</span>
                      ) : (
                        hasPhoto && <span>Foto ilustrasi AI</span>
                      )}
                    </div>
                    <div className="doctorInfo">
                      <span>{index === 0 ? "Pendiri" : "Dokter gigi"}</span>
                      <h3>{doctor.name}</h3>
                      <p>{doctor.focus}</p>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
            <Reveal className="teamContact">
              <p>Untuk menanyakan jadwal dokter, sebutkan cabang pilihan keluarga kepada Mindoc.</p>
              <Contact label="Tanya Jadwal Dokter" style="btn" />
            </Reveal>
          </div>
        </section>
        <Locations examples={examples} />
        <section id="artikel" aria-labelledby="artikel-title">
          <Reveal className="articleHeading">
            <small>Artikel　/　Heygi Dental</small>
            <h2 id="artikel-title">Catatan sehat untuk senyummu</h2>
          </Reveal>
          <div className="articleGrid">
            {articles.map(({ image, category, title, summary }, index) => (
              <Reveal as="article" className="articleCard" key={image} delay={(index % 3) * 0.07}>
                <Image src={`/images/treatments/${image}.webp`} width={640} height={360} alt="" />
                <div>
                  <small>{category}</small>
                  <h3>{title}</h3>
                  <p>{summary}</p>
                  {/* ponytail: Aktifkan tautan setelah halaman artikel tersedia. */}
                  <button type="button" disabled>
                    Baca selengkapnya <ArrowUpRight aria-hidden="true" size={17} />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
        <section id="faq" className="band">
          <div className="wrap split pad">
            <Reveal>
              <p className="label">FAQ</p>
              <h2>Sebelum berkunjung</h2>
              <Contact />
            </Reveal>
            <div>
              {faqs.map((f) => (
                <Reveal as="details" key={f.id}>
                  <summary>
                    {f.question}
                    <Plus size={20} />
                  </summary>
                  <p>{f.answer}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="clinicFooter">
        <div className="footerPhoto" aria-hidden="true">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path fill="currentColor" d="M0 0H1440V24C1000 -12 640 135 0 44Z" />
          </svg>
          <span>Foto ilustrasi</span>
        </div>
        <Reveal className="wrap">
          <div className="footerColumns">
            <div className="footerIdentity">
              <Brand />
              <p>{brand.tagline}</p>
              <svg aria-hidden="true" width="94" height="20" viewBox="0 0 94 20">
                <path
                  d="M2 2Q44 31 92 2"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="footerLinks" role="navigation" aria-label="Navigasi bawah">
              <h2>Navigasi</h2>
              {nav.map((text) => (
                <a key={text} href={`#${text.toLowerCase()}`}>
                  {text}
                </a>
              ))}
            </div>
            <div className="footerLinks">
              <h2>Cabang kami</h2>
              {branches.map((branch) => (
                <a
                  key={branch.id}
                  href={buildGoogleMapsUrl(branch)}
                  rel="noopener noreferrer"
                  aria-label={`${branch.name} di Google Maps`}
                >
                  {branch.name} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
            <div className="footerBooking">
              <h2>Jam operasional</h2>
              <p>
                Setiap hari
                <br />
                {brand.uniformHoursLabel}
              </p>
              <Contact label="Reservasi" style="btn" />
            </div>
          </div>
          <div className="footerBase">
            <p>
              © {new Date().getFullYear()} {brand.name}
            </p>
            <a href={brand.socials.instagramUrl} rel="noopener noreferrer">
              Instagram ↗
            </a>
            <a href={brand.socials.tiktokUrl} rel="noopener noreferrer">
              TikTok ↗
            </a>
          </div>
        </Reveal>
      </footer>
      <a className="sr-only focus:not-sr-only" href="#home">
        Kembali ke atas <ArrowRight />
      </a>
    </>
  );
}
