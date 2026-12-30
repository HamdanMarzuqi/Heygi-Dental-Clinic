import Image from "next/image";
import {
  ArrowRight,
  Clock3,
  MapPin,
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
  hero, heroPhoto,
  milestones,
} from "../data/heygiData";
import { clinicGraph } from "../lib/seo";
import { Gallery, Locations, Contact, Brand } from "./interactive";

const icons = [Stethoscope, ClipboardCheck, CalendarCheck, CircleCheck, Heart];
import { Treatments } from './showcase';
export default async function Page() {
  const examples = process.env.NODE_ENV === 'development'
    ? (await import('../data/demoReviews')).samples : undefined;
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
          <svg className="tooth" viewBox="0 0 160 180" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <path d="M96 27C77 28 54 1 29 19S15 76 25 96s13 68 29 68 11-49 26-49 12 49 28 49 18-40 28-68 23-58 0-76Q117 3 82 22M50 65Q79 92 110 65M103 63l9 1 1 9"/>
          </svg>
          <div className="wrap heroGrid">
            <figure className="portrait">
              <Image
                src={heroPhoto.src} width={heroPhoto.width} height={heroPhoto.height} alt={heroPhoto.alt}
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
              <svg className="rays" viewBox="0 0 80 72" aria-hidden="true">
                <path
                  d="M8 40 21 9M26 49 56 21M37 64 71 56"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </figure>
            <div className="intro">
              <p className="label">{hero.eyebrow}</p>
              <h1 aria-label={`${hero.title.intro} ${hero.title.highlight} dan ${hero.title.ending}`}>
                {hero.title.intro} <em>{hero.title.highlight}</em> dan{" "}
                <span>
                  {hero.title.ending}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 300 25"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M3 5Q120 36 296 4Q148 46 3 5"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </h1>
              <p className="lead">{hero.subtitle}</p>
              <div className="actions">
                <a className="btn" href="#lokasi">
                  <MapPin size={19} />
                  Lihat 5 Lokasi
                </a>
                <Contact />
              </div>
            </div>
          </div>
          <svg
            className="wave"
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path fill="currentColor" d="M0 10Q400 100 890 35T1440 22V80H0Z" />
          </svg>
        </section>
        <section className="wrap pad split story">
          <div>
            <p className="label">Tentang Heygi Dental</p>
            <h2>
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
          </div>
          <div>
            {coreValues.map((v, i) => {
              const Icon = icons[i] || Heart;
              return (
                <article key={v.id}>
                  <Icon />
                  <div>
                    <h3>{v.title}</h3>
                    <p>{v.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <section id="fasilitas" className="band">
          <div className="wrap pad">
            <p className="label">Fasilitas</p>
            <h2>
              Ruang yang nyaman <em>untuk keluarga.</em>
            </h2>
            <p>
              Setiap cabang memiliki sedikitnya dua ruang tindakan untuk
              melayani #SobatHeygi.
            </p>
            <Gallery group="clinic" />
          </div>
        </section>
        <section id="layanan" className="wrap pad" aria-labelledby="services-title">
          <p className="label">Layanan</p>
          <h2 id="services-title">Perawatan untuk setiap kebutuhan.</h2>
          <Treatments />
        </section>
        <section id="dokter" aria-labelledby="doctor-title">
          <div className="wrap pad doctorProfile">
            <div>
              <p className="label">Dokter kami</p>
              <h2 id="doctor-title">Kenali <span>drg. Fina</span></h2>
              <h3>{doctors[0].name}</h3>
              <p>{doctors[0].role}</p>
              <p>{doctors[0].bio}</p>
              <p>Untuk mengetahui jadwal dokter, hubungi Mindoc dan sebutkan cabang pilihan keluarga.</p>
              <Contact label="Tanya Jadwal Dokter" style="btn" />
            </div>
            <figure>
              <Image src="/images/care0.webp" alt="Demonstrasi cara menyikat gigi pada model rahang" width={410} height={410} />
              <figcaption>Foto ilustrasi AI, bukan potret dokter.</figcaption>
            </figure>
          </div>
        </section>
        <Locations examples={examples} />
        <section id="faq" className="band">
          <div className="wrap split pad">
            <div>
              <p className="label">FAQ</p>
              <h2>Sebelum berkunjung</h2>
              <Contact />
            </div>
            <div>
              {faqs.map((f) => (
                <details key={f.id}>
                  <summary>
                    {f.question}
                    <Plus size={20} />
                  </summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap pad">
        <Brand />
        <p>{brand.tagline}</p>
        <p>{branches.map((b) => b.name).join(" · ")}</p>
        <div className="actions">
          <a href={brand.socials.instagramUrl} rel="noopener noreferrer">
            Instagram ↗
          </a>
          <a href={brand.socials.tiktokUrl} rel="noopener noreferrer">
            TikTok ↗
          </a>
        </div>
        <p>
          © {new Date().getFullYear()} {brand.name}
        </p>
      </footer>
      <a className="sr-only focus:not-sr-only" href="#home">
        Kembali ke atas <ArrowRight />
      </a>
    </>
  );
}


