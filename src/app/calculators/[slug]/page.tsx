import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalculatorPageShell } from "@/components/calculators/CalculatorPageShell";
import { CALCULATORS, getCalculatorBySlug } from "@/lib/calculators/registry";
import { buildPageMetadata } from "@/lib/seo/metadata";

interface CalculatorRouteProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return CALCULATORS.map((calc) => ({ slug: calc.slug }));
}

export async function generateMetadata({ params }: CalculatorRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const calculator = getCalculatorBySlug(slug);
  if (!calculator) {
    return {};
  }

  return buildPageMetadata({
    title: calculator.metaTitle,
    description: calculator.metaDescription,
    path: `/calculators/${calculator.slug}`,
    keywords: calculator.keywords,
  });
}

export default async function CalculatorPage({ params }: CalculatorRouteProps) {
  const { slug } = await params;
  const calculator = getCalculatorBySlug(slug);

  if (!calculator) {
    notFound();
  }

  return <CalculatorPageShell calculator={calculator} />;
}
