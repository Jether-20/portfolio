/**
 * Portfolio projects — data-driven list rendered by the Projects section.
 * Add, remove, or reorder entries here; the UI adapts automatically.
 *
 * Every field except title, description, and tech is optional. A card with no
 * screenshots renders as a full-width text card, so a project still looks
 * intentional before its images are ready.
 */
import type { StaticImageData } from "next/image";
import sccempImage from "@/image/sccemp.png";

export type ProjectImage = {
  /**
   * Either a statically imported image (e.g. `import img from "@/image/foo.png"`,
   * dimensions auto-detected) or a string path to a file in /public
   * (e.g. "/images/projects/foo.webp").
   */
  src: string | StaticImageData;
  alt: string;
};

export type Project = {
  title: string;
  description: string;
  /** Technology tags shown as pills. */
  tech: string[];
  /** Live/demo URL — omit if not deployed. */
  liveUrl?: string;
  /** Source repository URL — omit if private. */
  repoUrl?: string;
  /**
   * Screenshots, rendered with next/image. The first one is shown large; any
   * others appear as a row of smaller images under it. Omit or leave empty to
   * render the card without images.
   */
  screenshots?: ProjectImage[];
  /** Featured projects can be visually emphasized. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "SCCEMP — Smart College-Centered Equipment Management Platform",
    description:
      "A web platform for managing college equipment: tracking inventory, handling borrow/return requests, and giving staff a clear view of what is available, in use, or overdue. Built to replace manual, paper-based equipment logging with a fast, searchable system.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    liveUrl: "https://sccemp.com",
    screenshots: [
      {
        src: sccempImage,
        alt: "SCCEMP sign-in page — the Smart College-Centered Equipment Management Platform",
      },
    ],
    featured: true,
  },
  {
    title: "HumanKa — Goal Planning App",
    description:
      "A productivity app that connects goals, tasks, and weekly plans in one system, so users always know what to do next.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    liveUrl: "https://humanka-rho.vercel.app/",
    // TODO: add the GitHub repo link.
    // repoUrl: "https://github.com/Jether-20/<repo-name>",
    // TODO: add 2–3 screenshots to public/images/projects/, then uncomment.
    screenshots: [
      // { src: "/images/projects/humanka-dashboard.webp", alt: "HumanKa dashboard showing goals and progress" },
      // { src: "/images/projects/humanka-tasks.webp", alt: "HumanKa task list linked to a goal" },
      // { src: "/images/projects/humanka-plan.webp", alt: "HumanKa weekly plan view" },
    ],
  },
];
