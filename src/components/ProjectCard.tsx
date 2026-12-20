import Link from "next/link";

interface ProjectCardProps {
  slug: string;
  title: string;
  date: string;
  summary: string;
}

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export default function ProjectCard({
  slug,
  title,
  date,
  summary,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`} aria-labelledby={`title-${slug}`}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 id={`title-${slug}`}>{title}</h2>
        <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
      </div>
      <p>{summary}</p>
      <span aria-hidden="true">→</span>
    </Link>
  );
}
