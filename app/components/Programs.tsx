import { useEffect, useRef, useState } from "react";
import { donateTracking } from "../analytics";
import { assetPath } from "../assetPath";
import { formatDateKey, todayKey } from "../dates";
import { currentPrograms, nextDate, parseProgram, type Program } from "../programs";
import { siteConfig } from "../siteConfig";

const files = import.meta.glob<string>("../../content/programs/*.md", { query: "?raw", import: "default", eager: true });
const today = todayKey();
const programs = currentPrograms(
  Object.entries(files).map(([path, raw]) => parseProgram(path.split("/").pop()!, raw)),
  today,
);
const scheduled = programs.filter((program) => nextDate(program, today));

export const hasPrograms = programs.length > 0;

const shortDate = (dateKey: string) => formatDateKey(dateKey, { month: "short", day: "numeric" });
const dayLabel = (dateKey: string) => dateKey === today ? "Today" : formatDateKey(dateKey, { weekday: "short", month: "short", day: "numeric" });

function whenLabel(program: Program) {
  if (program.weekday) return `${program.weekday}s · Next: ${dayLabel(nextDate(program, today)!)}`;
  if (program.date) return program.until && program.until !== program.date ? `${shortDate(program.date)} – ${shortDate(program.until)}` : dayLabel(program.date);
  return program.until ? `Until ${shortDate(program.until)}` : "Ongoing";
}

function ProgramLink({ program, className }: { program: Program; className: string }) {
  if (!program.link) return null;
  const opensNewTab = /^https?:/.test(program.link);
  return (
    <a
      className={className}
      href={program.link.startsWith("/") ? assetPath(program.link) : program.link}
      {...(opensNewTab ? { target: "_blank", rel: "noreferrer" } : {})}
      data-umami-event="Program link click"
      data-umami-event-program={program.id}
    >
      {program.linkLabel} <span aria-hidden="true">{opensNewTab ? "↗" : "→"}</span>
    </a>
  );
}

/** Caption text with its web addresses, emails and phone numbers made clickable. */
function Caption({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s]*[^\s.,;:!?)]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+|\b\d{3}-\d{3}-\d{4}\b)/);
  return (
    <p className="program-caption">
      {parts.map((part, index) => {
        if (index % 2 === 0) return part;
        if (part.startsWith("http")) return <a href={part} key={index} target="_blank" rel="noreferrer">{part.replace(/^https?:\/\/(www\.)?/, "")}</a>;
        return <a href={part.includes("@") ? `mailto:${part}` : `tel:+1${part.replace(/-/g, "")}`} key={index}>{part}</a>;
      })}
    </p>
  );
}

function ProgramDialog({ program, onClose }: { program: Program; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current!;
    const closeOnBackdrop = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };
    if (!dialog.open) dialog.showModal();
    dialog.addEventListener("click", closeOnBackdrop);
    return () => dialog.removeEventListener("click", closeOnBackdrop);
  }, []);

  return (
    <dialog className="program-dialog" ref={dialogRef} onClose={onClose} aria-labelledby="program-dialog-title">
      <button className="program-dialog-close" type="button" onClick={() => dialogRef.current?.close()} aria-label="Close">×</button>
      <div className="program-dialog-grid">
        <img src={assetPath(program.poster)} alt={program.alt} />
        <div className="program-dialog-copy">
          <p className="program-when">{whenLabel(program)}</p>
          <h3 id="program-dialog-title">{program.title}</h3>
          <p className="program-dialog-time">{program.time}{program.location && <><br />{program.location}</>}</p>
          <Caption text={program.caption} />
          <ProgramLink program={program} className="button" />
        </div>
      </div>
    </dialog>
  );
}

/** Slim bar under the hero with the next three dated programs. */
export function ProgramsBar() {
  if (scheduled.length === 0) return null;
  return (
    <section className="programs-bar" aria-labelledby="programs-bar-title">
      <h2 id="programs-bar-title">Upcoming Programs</h2>
      <ul>
        {scheduled.slice(0, 3).map((program) => (
          <li key={program.id}><strong>{program.title}</strong><span>{dayLabel(nextDate(program, today)!)} · {program.time}</span></li>
        ))}
      </ul>
      <a className="inline-link" href="#programs">All programs <span aria-hidden="true">↓</span></a>
    </section>
  );
}

export function ProgramsSection() {
  const railRef = useRef<HTMLUListElement>(null);
  const [openProgram, setOpenProgram] = useState<Program | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = () => {
    const rail = railRef.current;
    if (rail) setEdges({ start: rail.scrollLeft < 8, end: rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8 });
  };

  useEffect(() => {
    const observer = new ResizeObserver(updateEdges);
    if (railRef.current) observer.observe(railRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollByCard = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const [first, second] = rail.children as unknown as HTMLElement[];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({ left: direction * (second ? second.offsetLeft - first.offsetLeft : rail.clientWidth), behavior: reduceMotion ? "auto" : "smooth" });
  };

  if (!hasPrograms) return null;
  return (
    <section className="programs-section section" id="programs">
      <div className="programs-heading">
        <div className="section-heading">
          <p className="eyebrow dark">Join us</p>
          <h2>Programs &amp; events in your community</h2>
          <p>Taiba Musallah has been serving the community since 2013. Join a class, come to an event, or lend a hand.</p>
        </div>
        <div className="programs-arrows" hidden={edges.start && edges.end}>
          <button type="button" onClick={() => scrollByCard(-1)} disabled={edges.start} aria-label="Previous programs">←</button>
          <button type="button" onClick={() => scrollByCard(1)} disabled={edges.end} aria-label="More programs">→</button>
        </div>
      </div>
      <ul className="programs-rail" ref={railRef} onScroll={updateEdges}>
        {programs.map((program) => (
          <li className="program-card" key={program.id}>
            <button
              className="program-poster"
              type="button"
              onClick={() => setOpenProgram(program)}
              aria-label={`${program.title}: view poster and details`}
              data-umami-event="Program poster open"
              data-umami-event-program={program.id}
            >
              {/* Posters come in different shapes: each is shown whole over a blurred copy of itself. Gallery photos fill the frame. */}
              {program.poster.startsWith("/gallery/")
                ? <img className="is-photo" src={assetPath(program.poster)} alt="" loading="lazy" />
                : <><img className="is-backdrop" src={assetPath(program.poster)} alt="" loading="lazy" /><img src={assetPath(program.poster)} alt="" loading="lazy" /></>}
            </button>
            <div className="program-card-copy">
              <p className="program-when">{whenLabel(program)}</p>
              <h3>{program.title}</h3>
              <p>{program.time}{program.location && <><br />{program.location}</>}</p>
              <ProgramLink program={program} className="inline-link" />
            </div>
          </li>
        ))}
      </ul>
      <div className="programs-donate">
        <p>New West Masjid will give this work a permanent home.</p>
        <a className="button" href={siteConfig.donationUrl} {...donateTracking("programs")}>Donate to the masjid</a>
      </div>
      {openProgram && <ProgramDialog program={openProgram} onClose={() => setOpenProgram(null)} />}
    </section>
  );
}
