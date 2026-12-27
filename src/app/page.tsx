import type { Metadata } from "next";
import { OverviewInteractive } from "@/components/sections/OverviewInteractive";

export const metadata: Metadata = {
  title: "Overview & Summary",
};

export default function HomePage() {
  return <OverviewInteractive />;
}
