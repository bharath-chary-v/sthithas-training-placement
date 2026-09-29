import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import WhySthitha from "@/components/WhySthitha";
import Team from "@/components/Team";
import Commitment from "@/components/Commitment";

export const metadata: Metadata = {
  title: "About Us | Sthitha's Training & Placement",
  description:
    "Why candidates choose Sthitha's Training & Placement, and the leadership team behind six years of steady, career-focused training.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Sthitha's"
        title="Steady people,"
        italicWord="steady guidance."
        desc="We're a small, hands-on team that believes training only matters if it leads somewhere. Here's why candidates trust us, and who's behind the work."
      />
      <WhySthitha />
      <Team />
      <Commitment />
    </>
  );
}
