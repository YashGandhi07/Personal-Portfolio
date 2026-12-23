import {
  CONTACT_EMAIL,
  bio,
  certifications,
  education,
  experience,
  leadership,
  projects,
  skills,
} from "@/lib/portfolio-content";

const has = (q: string, pattern: RegExp) => pattern.test(q);

/** Answers from the site's own data when the AI endpoint is unavailable. */
export function answerLocally(question: string): string {
  const q = question.toLowerCase();

  const project = projects.find((p) => q.includes(p.name.toLowerCase()));
  if (project) return `${project.name}: ${project.description}`;

  const job = experience.find((e) => q.includes(e.company.toLowerCase().split(" ")[0]) && e.company !== "University of Guelph");
  if (job) return `${job.title} at ${job.company} (${job.dates}). ${job.bullets[0]}`;

  if (has(q, /\b(contact|email|e-mail|reach|hire|hiring|linkedin|available|availability)\b/))
    return `The best way to reach Yash is ${CONTACT_EMAIL}. Links are in contact.sh.`;
  if (has(q, /\b(projects?|built|build|made|portfolio)\b/))
    return `Projects: ${projects.map((p) => p.name).join(", ")}. Open projects.md for details, or ask about one by name.`;
  if (has(q, /\b(skills?|stack|languages?|frameworks?|tools?|tech|technologies)\b/))
    return `Languages: ${skills.languages.join(", ")}.\n\nFrameworks: ${skills.frameworks.join(", ")}.`;
  if (has(q, /\b(experience|work|worked|jobs?|intern|internships?|co-?op|roles?|companies)\b/))
    return [...experience]
      .reverse()
      .map((e) => `${e.title}, ${e.company} (${e.dates})`)
      .join("\n");
  if (has(q, /\b(lead|leadership|robotics|clubs?|gdsc|extracurriculars?)\b/))
    return leadership.map((l) => `${l.title}, ${l.org} (${l.dates})`).join("\n");
  if (has(q, /\b(certs?|certifications?|certificates?)\b/)) return certifications.join("\n");
  if (has(q, /\b(school|study|studying|education|university|degree|gpa|graduat\w*|guelph)\b/))
    return `${education.degree} at ${education.school}. ${education.minor}. ${education.expected}.`;
  if (has(q, /\b(resume|cv)\b/)) return "Open resume.pdf in the explorer to read or download it.";
  if (has(q, /\b(who|about|yash|bio)\b/)) return `${bio}\n\n${education.degree}, ${education.school}.`;

  return "I can answer questions about projects, experience, skills, education, or how to get in touch.";
}
