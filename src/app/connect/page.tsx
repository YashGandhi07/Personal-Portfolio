import PageShell from "@/components/ide/PageShell";
import ConnectContent from "@/components/connect/ConnectContent";

export const metadata = {
  title: "Yash Gandhi — Connect",
};

export default async function ConnectPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;
  const backHref = from === "home" ? "/browse" : "/about";

  return (
    <PageShell backHref={backHref}>
      <ConnectContent />
    </PageShell>
  );
}
