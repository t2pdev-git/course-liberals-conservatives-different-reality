import React from "react";

export type CardVariant = "sage" | "ochre" | "ivory" | "parchment" | "ochre-strong";
export type CardCorner = "a" | "b" | "callout";

interface DiagonalCardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  corner?: CardCorner;
  className?: string;
  as?: "div" | "section" | "article";
  border?: "neutral" | "charcoal" | "pine";
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  sage: "bg-sage text-charcoal",
  ochre: "bg-ochre-soft text-charcoal",
  "ochre-strong": "bg-ochre text-charcoal",
  ivory: "bg-ivory text-charcoal",
  parchment: "bg-parchment text-charcoal",
};

const CORNER_CLASSES: Record<CardCorner, string> = {
  a: "card-diag-a",
  b: "card-diag-b",
  callout: "callout-diag",
};

const BORDER_CLASSES: Record<"neutral" | "charcoal" | "pine", string> = {
  neutral: "border-hairline",
  charcoal: "border-charcoal",
  pine: "border-pine",
};

export function DiagonalCard({
  children,
  variant = "sage",
  corner = "a",
  className = "",
  as = "div",
  border = "neutral",
}: DiagonalCardProps) {
  const Tag = as;
  return (
    <Tag
      className={`border ${BORDER_CLASSES[border]} ${VARIANT_CLASSES[variant]} ${CORNER_CLASSES[corner]} ${className}`}
    >
      {children}
    </Tag>
  );
}
