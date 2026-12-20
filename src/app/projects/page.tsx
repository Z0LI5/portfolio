import { GeistSans } from "geist/font/sans";
import { getAllProjects } from "@/lib/markdown";
import ProjectCard from "@/components/ProjectCard";
import styles from "./projects.module.css";

export const metadata = { title: "Projects | Nikhil Devisetty" };

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <section className={`${styles.gallery} ${GeistSans.className}`}>
      <h1 className="w-full max-w-5xl">Projects</h1>
      <div className="grid grid-flow-dense gap-5 md:grid-cols-2">
        {projects.map(({ slug, cardTitle, title, date, summary }) => (
          <ProjectCard
            key={slug}
            slug={slug}
            title={cardTitle ?? title}
            date={date}
            summary={summary}
          />
        ))}
      </div>
    </section>
  );
}
