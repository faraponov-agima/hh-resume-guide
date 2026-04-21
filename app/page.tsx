import { Benefits1 } from "@/components/shadcncraft/pro-marketing/benefits/benefits-1";
import { Benefits3 } from "@/components/shadcncraft/pro-marketing/benefits/benefits-3";
import { BlogListing3 } from "@/components/shadcncraft/pro-marketing/blog-listings/blog-listing-3";
import { CTA1 } from "@/components/shadcncraft/pro-marketing/cta/cta-1";
import { Faqs4 } from "@/components/shadcncraft/pro-marketing/faqs/faqs-4";
import { Footer1 } from "@/components/shadcncraft/pro-marketing/footers/footer-1";
import { Hero1 } from "@/components/shadcncraft/pro-marketing/heroes/hero-1";
import { Metrics7 } from "@/components/shadcncraft/pro-marketing/metrics/metrics-7";
import { ProductCategory1 } from "@/components/shadcncraft/pro-ecommerce/product-category/product-category-1";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero1 />

      <div id="audience">
        <Benefits3 />
      </div>

      <div id="guide">
        <ProductCategory1 />
      </div>

      <div id="mistakes">
        <Benefits1 />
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
