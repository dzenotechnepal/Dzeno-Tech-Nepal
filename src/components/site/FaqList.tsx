import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export type Faq = { q: string; a: string };

/** Accessible FAQ accordion. Pair with `faqJsonLd` for structured data. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <Accordion type="single" collapsible className="border-t border-border">
      {items.map((f, i) => (
        <AccordionItem key={f.q} value={`faq-${i}`} className="border-border">
          <AccordionTrigger className="py-5 text-base font-medium text-foreground hover:no-underline md:text-[1.05rem] [&>svg]:size-5 [&>svg]:transition-transform [&>svg]:duration-300">
            {f.q}
          </AccordionTrigger>
          <AccordionContent className="max-w-2xl pb-6 text-[0.95rem] leading-relaxed text-muted-foreground">
            {f.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
