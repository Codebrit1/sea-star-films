import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Line Production Services UK | Film & TV Production Support UK",
  description: "Professional line production services in the UK for film, TV, and commercials. Budgeting, scheduling, crew, locations, and full production support across the UK.",
};

export default function LineProductionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
