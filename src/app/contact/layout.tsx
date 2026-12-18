import type { Metadata } from "next";

// The contact page is a Client Component, so its metadata lives here.
export const metadata: Metadata = {
  title: "Contact — Visit or Message Our Abuja Atelier",
  description:
    "Reach DÁMS Footwear in Abuja by WhatsApp, email or the enquiry form for sizing help, order updates, bespoke commissions and wholesale.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
