import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { getSiteTheme } from "@/lib/site-settings";
import JsonLd from "@/components/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/seo";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const theme = await getSiteTheme();

  return (
    <div data-theme={theme}>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />
      <Nav />
      <main>{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
