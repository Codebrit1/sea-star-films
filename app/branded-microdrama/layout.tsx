import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Branded Micro Drama Production UK | Vertical Branded Storytelling",
  description: "Branded micro drama production for mobile-first campaigns. We create branded vertical drama, micro drama series, and high-impact marketing campaigns for global brands.",
};

export default function BrandedMicrodramaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
