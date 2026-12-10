import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { getSiteTheme } from "@/lib/site-settings";
import JsonLd from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import { getFeaturedRetreat, retreatCta } from "@/lib/featured-retreat";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, featured] = await Promise.all([getSiteTheme(), getFeaturedRetreat()]);

  return (
    <div data-theme={theme}>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />
      <Nav ctaLabel={featured ? retreatCta(featured.status) : "Explore Retreats"} hasUpcoming={Boolean(featured)} />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
