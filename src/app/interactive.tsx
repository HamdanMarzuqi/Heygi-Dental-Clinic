"use client";
import Reveal from "../components/Reveal";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MotionConfig } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Menu,
  X,
  MessageCircle,
  MapPin,
} from "lucide-react";
import {
  brandProfile as brand,
  branches,
  testimonials,
  nav,
  galleryAssets,
  galleryPhotos,
} from "../data/heygiData";
import { buildGoogleMapsUrl, buildWhatsAppUrl } from "../lib/links";
import { trackEvent } from "../lib/analytics";
import type { Branch, ServiceCategory, TestimonialItem } from "../types/clinic";

import "./locations.css";

export function Brand() {
  return (
    <a href="#home" className="brand">
      <Image src="/images/brand/symbol.png" alt="" width={44} height={46} />
      {brand.name}
    </a>
  );
}
export function Contact({
  branch,
  service,
  label = "Tanya Mindoc",
  style = "outlineBtn",
}: {
  branch?: Branch;
  service?: ServiceCategory;
  label?: string;
  style?: string;
}) {
  const url = buildWhatsAppUrl(branch, service);
  const reserve = label === "Reservasi";
  const Icon = reserve ? CalendarDays : MessageCircle;
  return (
    <a
      className={style}
      href={url || (reserve ? "#lokasi" : brand.socials.instagramUrl)}
      rel="noopener noreferrer"
      title={!url && !reserve ? "Hubungi Heygi Dental melalui Instagram" : undefined}
      onClick={() => {
        if (url)
          trackEvent("click_whatsapp_mindoc", {
            branchId: branch?.id,
            serviceId: service?.id,
          });
      }}
    >
      <Icon size={19} />
      {!url && !reserve ? "Tanya via Instagram" : label}
    </a>
  );
}
export function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("home");
  const reservationUrl = buildWhatsAppUrl();
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]")).reverse();
    let frame = 0;
    const update = () => {
      frame = 0;
      const boundary = innerHeight * 0.32;
      const current = sections.find((section) => section.getBoundingClientRect().top < boundary);
      setActive(current?.id ?? "home");
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !toggle.current?.closest("header")?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);
  return (
    <MotionConfig reducedMotion="user">
      <header
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <div className="wrap top">
          <Brand />
          <button
            ref={toggle}
            className="toggle"
            aria-expanded={open}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav id="menu" aria-label="Navigasi utama" className={open ? "opened" : ""}>
            {nav.map((text) => (
              <a
                key={text}
                aria-current={active === text.toLowerCase() ? "location" : undefined}
                href={"#" + text.toLowerCase()}
              >
                {text}
              </a>
            ))}
          </nav>
          <Contact label="Reservasi" style="btn" />
        </div>
      </header>
      {children}
      {!open && reservationUrl && (
        <a
          className="fab"
          href={reservationUrl}
          aria-label="Reservasi WhatsApp"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("click_whatsapp_mindoc", {})}
        >
          <svg
            viewBox="0 0 24 24"
            width="26"
            height="26"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M4 17a10 10 0 1 1 4 4l-6 1z" />
            <path
              fill="currentColor"
              stroke="none"
              d="M7 6Q4 9 10 15T18 16L18 15L14 13L13 15Q10 14 9 11L11 10L9 6Z"
            />
          </svg>
          <span>Reservasi WhatsApp</span>
        </a>
      )}
    </MotionConfig>
  );
}
export function Gallery({ group }: { group: keyof typeof galleryPhotos }) {
  const photos = galleryAssets(group);
  const ref = useRef<HTMLDivElement>(null);
  function move(step: number) {
    const el = ref.current!;
    const end = el.scrollWidth - el.clientWidth;
    el.scrollTo({
      left:
        step > 0 && el.scrollLeft >= end - 2
          ? 0
          : step < 0 && el.scrollLeft < 2
            ? end
            : el.scrollLeft + step * (el.children[0].clientWidth + 16),
    });
  }
  return (
    <Reveal className="gallery">
      <div className="track" ref={ref} role="region" tabIndex={0} aria-label="Galeri fasilitas">
        {photos.map(({ src, alt, width, height }) => (
          <Image key={src} src={src} alt={alt} width={width} height={height} />
        ))}
      </div>
      <div className="controls">
        {photos.some((p) => p.isPlaceholder) && (
          <small>Ilustrasi AI · Bukan dokumentasi klinik</small>
        )}
        <button onClick={() => move(-1)} aria-label="Foto sebelumnya">
          <ArrowLeft />
        </button>
        <button onClick={() => move(1)} aria-label="Foto berikutnya">
          <ArrowRight />
        </button>
      </div>
    </Reveal>
  );
}

type Story = Pick<TestimonialItem, "authorName" | "quote">;
type Examples = Partial<Record<Branch["id"], Story[]>>;

function BranchPhotos({ branch }: { branch: Branch }) {
  return (
    <div className="branchPhotos" aria-hidden="true">
      {branches.map((b) => (
        <Image
          key={b.id}
          src={b.photo.src}
          data-branch={b.id}
          alt=""
          width={410}
          height={410}
          className={branch.id === b.id ? "currentPhoto" : undefined}
        />
      ))}
    </div>
  );
}

function BranchSelector({
  selected,
  onSelect,
}: {
  selected: Branch;
  onSelect: (branch: Branch) => void;
}) {
  return (
    <Reveal className="branchTabs" role="group" aria-label="Pilih cabang">
      {branches.map((b) => {
        const active = b.id === selected.id;
        const Icon = active ? Check : MapPin;
        return (
          <button
            key={b.id}
            type="button"
            aria-pressed={active}
            aria-controls="branch-info"
            onClick={(event) => {
              const button = event.currentTarget;
              const rail = button.parentElement!;
              if (rail.scrollWidth > rail.clientWidth) {
                rail.scrollTo({
                  left: button.offsetLeft - (rail.clientWidth - button.offsetWidth) / 2,
                });
              }
              onSelect(b);
            }}
          >
            <Icon size={21} aria-hidden="true" />
            <span>
              <strong>{b.name}</strong>
              {b.region.replace(/^Kab\. /, "")}
            </span>
          </button>
        );
      })}
    </Reveal>
  );
}

function BranchInformation({ selected }: { selected: Branch }) {
  return (
    <Reveal className="branchInfo">
      <figure className="branchPortrait">
        <BranchPhotos branch={selected} />
        {selected.photo.isPlaceholder && <figcaption>Foto ilustrasi AI</figcaption>}
      </figure>
      <div className="branchDetails" aria-live="polite" aria-atomic="true">
        {branches.map((b) => (
          <div key={b.id} className="address" hidden={b.id !== selected.id}>
            <p className="branchKicker">Cabang Heygi Dental</p>
            <h3>{b.name}</h3>
            <p className="branchRegion">{b.region}</p>
            <address>
              <MapPin size={20} aria-hidden="true" />
              {b.streetAddress} {b.postalCode}
            </address>
            <p className="branchHours">
              <Clock3 size={20} aria-hidden="true" />
              <span>
                Setiap hari · <span>{b.openingHours.display}</span>
              </span>
            </p>
            <div className="actions">
              <a
                className="btn"
                href={buildGoogleMapsUrl(b)}
                rel="noopener noreferrer"
                onClick={() => trackEvent("click_google_maps", { branchId: b.id })}
              >
                Buka peta
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <Contact branch={b} />
            </div>
            {b.googleMapsEmbedUrl && (
              <iframe title={`Peta ${b.name}`} loading="lazy" src={b.googleMapsEmbedUrl} />
            )}
          </div>
        ))}
      </div>
    </Reveal>
  );
}

function ReviewLink({ branch }: { branch: Branch }) {
  const url = branch.verifiedReviewsUrl;
  const title = "Lihat ulasan lainnya di Google Maps";
  return (
    <div className="reviewLink">
      <MapPin size={26} aria-hidden="true" />
      {url?.startsWith("https://") ? (
        <a href={url} rel="noopener noreferrer">
          {title}
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
      ) : (
        <div>
          <strong>{title}</strong>
          <small>Tautan ulasan {branch.name} belum tersedia.</small>
        </div>
      )}
    </div>
  );
}

function TestimonialCard({ story, demo }: { story: Story; demo: boolean }) {
  return (
    <figure>
      <figcaption>
        <span aria-hidden="true">{story.authorName.slice(0, 2)}</span>
        {demo ? (
          <>
            <span className="sr-only">{story.authorName}, </span>Contoh fiktif
          </>
        ) : (
          story.authorName
        )}
      </figcaption>
      <blockquote>“{story.quote}”</blockquote>
    </figure>
  );
}

function BranchStories({ branch, examples }: { branch: Branch; examples?: Story[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const verified = testimonials.filter((t) => t.verified && t.branchId === branch.id).slice(0, 4);
  const demo = !verified.length && !!examples?.length;
  const stories = demo ? (examples ?? []) : verified;

  function move(index: number) {
    const rail = track.current;
    const target = rail?.children[index] as HTMLElement | undefined;
    if (target) rail?.scrollTo({ left: target.offsetLeft });
  }

  return (
    <>
      <h3 id="storiesTitle">
        Apa Kata Pasien di Cabang Ini?<span className="sr-only"> {branch.name}</span>
      </h3>
      {stories.length ? (
        <div
          className="branchRail"
          ref={track}
          role="region"
          aria-label={`Cerita cabang ${branch.name}`}
          tabIndex={0}
          onScroll={({ currentTarget: rail }) => {
            const step = (rail.children[1] as HTMLElement | undefined)?.offsetLeft;
            if (step)
              setPosition(
                Math.max(0, Math.min(stories.length - 1, Math.round(rail.scrollLeft / step))),
              );
          }}
        >
          {stories.map((story) => (
            <TestimonialCard key={story.authorName + story.quote} story={story} demo={demo} />
          ))}
        </div>
      ) : (
        <p>Belum ada ulasan terverifikasi untuk cabang {branch.name}.</p>
      )}
      {stories.length > 1 && (
        <div className="storyControls">
          <button
            type="button"
            aria-label="Cerita sebelumnya"
            disabled={!position}
            onClick={() => move(position - 1)}
          >
            <ArrowLeft size={20} />
          </button>
          <span aria-live="polite" className="sr-only">
            Cerita {position + 1} dari {stories.length}
          </span>
          {stories.map((story, i) => (
            <button
              key={story.authorName + story.quote}
              type="button"
              className="storyDot"
              aria-label={`Cerita ${i + 1}`}
              aria-current={i === position ? "true" : undefined}
              onClick={() => move(i)}
            />
          ))}
          <button
            type="button"
            aria-label="Cerita berikutnya"
            disabled={position === stories.length - 1}
            onClick={() => move(position + 1)}
          >
            <ArrowRight size={20} />
          </button>
        </div>
      )}
      <ReviewLink branch={branch} />
    </>
  );
}

export function Locations({ examples }: { examples?: Examples }) {
  const [selected, select] = useState(branches[0]);
  function choose(branch: Branch) {
    select(branch);
    trackEvent("select_branch_tab", { branchId: branch.id });
  }
  return (
    <section id="lokasi" aria-labelledby="locationTitle">
      <div className="wrap branchBody">
        <Reveal className="branchIntro">
          <BranchPhotos branch={selected} />
          <p className="label">Lokasi &amp; Testimoni</p>
          <h2 id="locationTitle">
            Temukan Cabang Heygi Dental di Sekitarmu<span>, Lihat Cerita Pasiennya</span>
          </h2>
          <p>Pilih cabang untuk melihat alamat, jam buka, dan cerita pasien.</p>
        </Reveal>
        <BranchSelector selected={selected} onSelect={choose} />
        <div className="branchPanel" id="branch-info">
          <BranchInformation selected={selected} />
          <Reveal
            as="section"
            delay={0.08}
            id="testimoni"
            className="branchStories"
            aria-labelledby="storiesTitle"
          >
            <BranchStories key={selected.id} branch={selected} examples={examples?.[selected.id]} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
