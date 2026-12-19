"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";

export default function SiteHeader() {
  const segment = useSelectedLayoutSegment();

  return (
    <header className="site-header w-full bg-[#faf9f5] py-6">
      <div className="mx-auto flex max-w-[1296px] items-center justify-between px-[5%] max-[371px]:flex-col max-[371px]:gap-2.5">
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
          <a
            href="https://nikhildevisetty.mypixieset.com/"
            target="_blank"
            rel="noopener"
          >
            Photos
          </a>
          <Link
            href="/video"
            aria-current={segment === "video" ? "page" : undefined}
          >
            Video
          </Link>
        </nav>
      </div>
    </header>
  );
}
