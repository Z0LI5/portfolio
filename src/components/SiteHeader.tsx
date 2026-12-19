"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

export default function SiteHeader() {
  const segment = useSelectedLayoutSegment();

  return (
    <header className="site-header w-full py-6">
      <div className="mx-auto flex max-w-[1296px] items-center justify-between px-[5%] max-[520px]:flex-col max-[520px]:gap-2.5">
        <Link
          href="/"
          aria-current={segment === null ? "page" : undefined}
          className="text-base font-semibold sm:text-xl"
        >
          Nikhil Devisetty
        </Link>
        <nav aria-label="Main" className="flex gap-3 text-sm sm:gap-6">
          <Link
            href="/projects"
            aria-current={segment === "projects" ? "location" : undefined}
          >
            Projects
          </Link>
          <Link
            href="/video"
            aria-current={segment === "video" ? "page" : undefined}
          >
            Video
          </Link>
          <a
            href="https://nikhildevisetty.mypixieset.com/"
            className="whitespace-nowrap"
            target="_blank"
            rel="noopener"
          >
            Photos <span aria-hidden="true">↗</span>
            <span className="sr-only">
              {" "}
              (external site, opens in a new tab)
            </span>
          </a>
          <a
            href="https://www.linkedin.com/in/nikhil-devisetty/"
            className="whitespace-nowrap"
            target="_blank"
            rel="noopener"
          >
            LinkedIn <span aria-hidden="true">↗</span>
            <span className="sr-only">
              {" "}
              (external site, opens in a new tab)
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}
