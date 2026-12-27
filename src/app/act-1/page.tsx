import type { Metadata } from "next";
import { Act1Interactive } from "@/components/sections/Act1Interactive";

export const metadata: Metadata = {
  title: "Act I: Intuition First, Reason Second",
};

export default function Act1Page() {
  return <Act1Interactive />;
}
