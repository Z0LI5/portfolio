"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const films = [
  {
    id: "sp7V2sNG_7g",
    title: "Naatyam",
    credit: "Director, Writer, Editor",
  },
  {
    id: "lrnN79NH0RY",
    title: "Who Killed Ms. Parker?",
    credit: "Producer, Writer, Editor, Camera Operator",
  },
  {
    id: "yoCL7fyeGb8",
    title: "Laal Peeli Akhiyaan × Ghagra",
    credit: "Camera Operator, Editor",
    hd: true,
  },
];
const poster = "/video/nothing-to-report.jpg";

type Film = (typeof films)[number];

function Play() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden
    >
      <path d="M3 1.5v13L14 8z" />
    </svg>
  );
}

export default function Cinema() {
  const root = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [film, setFilm] = useState<Film | null>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".scribble", {
          strokeDashoffset: 1,
          duration: 0.7,
          ease: "power2.out",
        });
        gsap.utils
          .toArray<HTMLElement>(".entry", root.current!)
          .forEach((target, index) => {
            gsap.from(target, {
              y: 34,
              rotation: index % 2 ? 2 : -2,
              opacity: 0,
              duration: 0.65,
              delay: (index % 3) * 0.07,
              ease: "power3.out",
              scrollTrigger: { trigger: target, start: "top 98%", once: true },
            });
          });
      });
      return () => media.revert();
    },
    { scope: root },
  );

  function open(item: Film | null) {
    setFilm(item);
    dialog.current?.showModal();
  }

  return (
    <div className="cinema overflow-x-hidden w-full max-w-full" ref={root}>
      <h1>
        Hey, check out my{" "}
        <em>
          videos
          <svg aria-hidden viewBox="0 0 200 18">
            <path
              className="scribble"
              pathLength="1"
              strokeDasharray="1"
              d="M4 14 Q72 -2 196 7 Q122 6 61 15"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </em>
      </h1>
      <div className="grid grid-flow-dense sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
        {films.map((item) => (
          <button
            key={item.id}
            className="entry group"
            onClick={() => open(item)}
          >
            <span className="still relative block aspect-video overflow-hidden">
              <Image
                unoptimized
                fill
                alt=""
                className="object-cover motion-safe:transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                src={`https://i.ytimg.com/vi/${item.id}/${item.hd ? "maxresdefault" : "hqdefault"}.jpg`}
              />
              <span className="play">
                <Play />
              </span>
            </span>
            <strong>
              <span className="sr-only">Play </span>
              {item.title}
            </strong>
            <small>{item.credit}</small>
          </button>
        ))}

        <button className="entry group" onClick={() => open(null)}>
          <span className="still poster">
            <Image
              src={poster}
              alt=""
              fill
              sizes="(min-width:1024px) 400px, 100vw"
              className="object-cover object-bottom motion-safe:transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
            />
            <span className="note">Coming soon · View poster ↗</span>
          </span>
          <strong>Nothing to Report</strong>
          <small>Editor, Producer</small>
        </button>
        <div className="entry">
          <div className="still oxygen">
            <span aria-hidden="true">O₂</span>
            <span className="note">Coming soon</span>
          </div>
          <strong>Oxygen</strong>
          <small>Editor, VFX</small>
        </div>
        <div className="entry">
          <div className="still sketch">
            <svg
              viewBox="0 0 120 100"
              width="28%"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinejoin="round"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M20 40h80v49H20zM20 55h80M29 54l10-13m11 13 10-13m11 13 10-13M20 40l-4-14L92 4l4 14zM36 34l6-16m15 10 5-15m14 10 6-15M6 12l5 5M25 4l-2 9M3 30h5" />
            </svg>
          </div>
          <strong>Untitled</strong>
          <small>Coming soon</small>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label={film?.title ?? "Nothing to Report poster"}
        onClose={() => setFilm(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="viewer">
          <button autoFocus onClick={() => dialog.current?.close()}>
            Close ×
          </button>
          {film ? (
            <>
              <iframe
                title={film.title}
                src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <a
                href={`https://www.youtube.com/watch?v=${film.id}`}
                target="_blank"
                rel="noopener"
              >
                Watch on YouTube ↗
              </a>
            </>
          ) : (
            <Image
              src={poster}
              width={1788}
              height={2682}
              sizes="60vh"
              alt="Nothing to Report, an Aditya and Nikhil film starring Nirmal Kumar and Tess Raz"
            />
          )}
        </div>
      </dialog>
    </div>
  );
}
