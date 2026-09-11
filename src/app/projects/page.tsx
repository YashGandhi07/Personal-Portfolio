import ProjectsContent from "@/components/projects/ProjectsContent";
import PageShell from "@/components/ide/PageShell";

export const metadata = {
  title: "Yash Gandhi — Projects",
};

export default function ProjectsPage() {
  return (
    <PageShell maxWidthClassName="max-w-5xl">
      <ProjectsContent />
    </PageShell>
  );
}
