import { Benefits12 } from "@/components/shadcncraft/pro-marketing/benefits/benefits-12";
import { Benefits13 } from "@/components/shadcncraft/pro-marketing/benefits/benefits-13";
import { Benefits5 } from "@/components/shadcncraft/pro-marketing/benefits/benefits-5";
import { BlogListing3 } from "@/components/shadcncraft/pro-marketing/blog-listings/blog-listing-3";
import { CTA1 } from "@/components/shadcncraft/pro-marketing/cta/cta-1";
import { Faqs4 } from "@/components/shadcncraft/pro-marketing/faqs/faqs-4";
import { Footer1 } from "@/components/shadcncraft/pro-marketing/footers/footer-1";
import { Hero1 } from "@/components/shadcncraft/pro-marketing/heroes/hero-1";
import { Metrics7 } from "@/components/shadcncraft/pro-marketing/metrics/metrics-7";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero1 />

      <div id="audience">
        <Benefits5 />
      </div>

      <div id="guide">
        <Benefits12 />
      </div>

      <div id="mistakes">
        <Benefits13 />
      </div>

      <div id="examples">
        <BlogListing3 />
      </div>

      <Metrics7 />

      <div id="faq">
        <Faqs4 />
      </div>

      <div id="download">
        <CTA1 />
      </div>

      <Footer1 />
    </main>
  );
}
