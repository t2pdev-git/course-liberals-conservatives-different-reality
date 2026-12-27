import type { Metadata } from "next";
import { QuizModule } from "@/components/quizzes/QuizModule";

export const metadata: Metadata = {
  title: "Assessment Hub (3 Quizzes · 35 Questions)",
};

export default function QuizzesPage() {
  return <QuizModule />;
}
