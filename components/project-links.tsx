import { CodeXml, ExternalLink, LockKeyhole } from "lucide-react";
import { githubRepoUrl, isProduct, type Project } from "@/config/site";
import { buttonSecondary, externalLink, icon } from "./ui";

export function LiveLink({ project, className = buttonSecondary }: { project: Project; className?: string }) {
  const label = isProduct(project) ? "Visit site" : "Live demo";
  return (
    <a href={`https://${project.live}`} {...externalLink} aria-label={`${label}: ${project.name} (opens in a new tab)`} className={className}>
      {label}
      <ExternalLink {...icon} />
    </a>
  );
}

/** Renders only for public repositories. */
export function CodeLink({ project, className = buttonSecondary }: { project: Project; className?: string }) {
  if (!project.repo) return null;
  return (
    <a href={githubRepoUrl(project.repo)} {...externalLink} aria-label={`Code: ${project.name} on GitHub (opens in a new tab)`} className={className}>
      <CodeXml {...icon} />
      Code
    </a>
  );
}

export function PrivateNote() {
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] text-muted">
      <LockKeyhole {...icon} size={16} />
      Private code
    </span>
  );
}
