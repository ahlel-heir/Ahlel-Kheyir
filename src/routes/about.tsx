import { createFileRoute } from "@tanstack/react-router";
import { NavbarCenteredClassic } from "@/components/variable/navbar/NavbarCenteredClassic";
import { LegalFooter } from "@/components/fixed/LegalFooter";
import { orgContent } from "@/data/orgContent";

const aboutData = orgContent.about;
const missionData = orgContent.mission;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About Us — ${orgContent.navbar.orgName}` },
      {
        name: "description",
        content: `${orgContent.navbar.orgName} is a community-driven charity providing shelter, education and healthcare.`,
      },
      { property: "og:title", content: `About ${orgContent.navbar.orgName}` },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="min-h-screen bg-background">
      <NavbarCenteredClassic data={orgContent.navbar} />
      <main className="pb-10 pt-6">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="overflow-hidden rounded-card border border-border bg-card shadow-elevation">
              <img
                src={aboutData.imageUri}
                alt={`${orgContent.navbar.orgName} team and community`}
                className="h-full min-h-[420px] w-full object-cover"
              />
            </div>
            <div className="space-y-6">
              <span className="inline-flex rounded-badge bg-brand-muted px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand">
                Our story
              </span>
              <h2 className="font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
                {aboutData.sectionTitle}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {aboutData.foundingNarrative}
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {missionData.pillars.slice(0, 4).map((pillar) => (
                  <div key={pillar.id} className="rounded-card border border-border bg-secondary/30 p-4">
                    <p className="text-sm font-semibold text-foreground">{pillar.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <LegalFooter data={orgContent.footer} />
    </div>
  );
}
