import { createFileRoute } from "@tanstack/react-router";
import { NavbarCenteredClassic } from "@/components/variable/navbar/NavbarCenteredClassic";
import { HeroMediaSlider } from "@/components/variable/hero/HeroMediaSlider";
import { LegalFooter } from "@/components/fixed/LegalFooter";
import { HomeOverviewSections } from "@/components/variable/home/HomeOverviewSections";
import { orgContent } from "@/data/orgContent";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: orgContent.seo.defaultTitle },
      { name: "description", content: orgContent.seo.defaultDescription },
      { property: "og:title", content: orgContent.seo.defaultTitle },
      { property: "og:description", content: orgContent.seo.defaultDescription },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <NavbarCenteredClassic data={orgContent.navbar} />
      <main id="home">
        <HeroMediaSlider data={orgContent.hero} />
        <HomeOverviewSections />
      </main>
      <LegalFooter data={orgContent.footer} />
    </div>
  );
}
