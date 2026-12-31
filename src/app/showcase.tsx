"use client";
import Reveal from "../components/Reveal";
import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowRight, Expand, X } from "lucide-react";
import { categories } from "../data/treatments";
import { Contact } from "./interactive";
import "./showcase.css";

type Treatment = (typeof categories)[number]["items"][number];
function Pair({ item }: { item: Treatment }) {
  return (
    <span className="comparison">
      {item.photos.map((photo) => (
        <span className="comparisonSide" key={photo.src}>
          {item.id === "konsultasi" && photo.label === "Konsultasi" ? (
            <Image src="/images/care1.webp" alt={photo.alt} width={410} height={410} />
          ) : (
            <Image src={photo.src} alt={photo.alt} width={616} height={268} />
          )}
          <span>{photo.label}</span>
        </span>
      ))}
    </span>
  );
}
function TreatmentList({
  items,
  enlarge,
}: {
  items: Treatment[];
  enlarge: (item: Treatment) => void;
}) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="treatments">
      {items.map((item) => {
        const expanded = open === item.id;
        const panel = `example-${item.id}`;
        return (
          <div key={item.id} data-treatment={item.id}>
            <h4>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panel}
                onClick={() => setOpen(expanded ? null : item.id)}
              >
                {item.name}
                <span aria-hidden="true">+</span>
              </button>
            </h4>
            <div id={panel} className="treatmentReveal" inert={!expanded}>
              <div>
                <button
                  type="button"
                  className="previewPair"
                  aria-label={"Perbesar ilustrasi " + item.name}
                  aria-haspopup="dialog"
                  onClick={() => enlarge(item)}
                >
                  <Pair item={item} />
                  <span>
                    Perbesar ilustrasi <Expand size={16} aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Treatments() {
  const [active, setActive] = useState(categories[0].service.id);
  const [selected, setSelected] = useState<Treatment>();
  const dialog = useRef<HTMLDialogElement>(null);
  function enlarge(item: Treatment) {
    setSelected(item);
    dialog.current?.showModal();
  }
  return (
    <>
      <div className="serviceLayout">
        <Reveal as="figure">
          <Image
            src="/images/care1.webp"
            width={410}
            height={410}
            alt="Pasien berdiskusi dengan dokter gigi"
          />
          <figcaption>Foto ilustrasi AI</figcaption>
        </Reveal>
        <Reveal className="serviceIndex" role="group" aria-label="Kategori layanan">
          {categories.map(({ service }, index) => (
            <button
              type="button"
              key={service.id}
              aria-pressed={active === service.id}
              onClick={() => setActive(service.id)}
            >
              <span aria-hidden="true">0{index + 1}</span>
              {service.title}
              {active === service.id && <ArrowRight size={18} aria-hidden="true" />}
            </button>
          ))}
        </Reveal>
        <Reveal delay={0.08} className="servicePanel">
          <select
            aria-label="Kategori layanan"
            value={active}
            onChange={(event) =>
              setActive(categories[event.currentTarget.selectedIndex].service.id)
            }
          >
            {categories.map(({ service }) => (
              <option key={service.id} value={service.id}>
                {service.title}
              </option>
            ))}
          </select>
          {categories.map(({ service, items }) => (
            <div key={service.id} hidden={active !== service.id}>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <TreatmentList items={items} enlarge={enlarge} />
              <p className="disclosure">
                Ilustrasi AI dan simulasi digital, bukan foto pasien Heygi Dental. Hasil perawatan
                dapat berbeda.
              </p>
              <Contact service={service} />
            </div>
          ))}
        </Reveal>
      </div>
      <dialog
        ref={dialog}
        className="viewer"
        aria-labelledby="treatment-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <div className="viewerHead">
            <h3 id="treatment-title">{selected?.name}</h3>
            <button aria-label="Tutup gambar" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          {selected && <Pair item={selected} />}
          <p className="disclosure">
            Simulasi digital untuk edukasi, bukan hasil perawatan pasien.
          </p>
        </div>
      </dialog>
    </>
  );
}
