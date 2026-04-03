import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vertical Drama Production Company UK | Vertical Series & Mini Series Studio",
  description: "Sea Star Productions is a leading vertical drama production company in the UK. We specialise in vertical series production, vertical mini series, and short-form vertical drama content for mobile-first audiences.",
};

export default function VerticalDramaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
