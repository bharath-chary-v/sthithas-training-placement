import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact Us | Sthitha's Training & Placement",
  description:
    "Get in touch with Sthitha's Training & Placement to start your training and placement journey.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="Let's map your"
        italicWord="next move."
        desc="Share a few details and our team will reach out to plan your training and placement path — no obligation, just guidance."
      />
      <Contact />
    </>
  );
}
