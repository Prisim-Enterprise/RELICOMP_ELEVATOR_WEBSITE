"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FAQ } from "@/content/types";
import { trackEvent } from "@/lib/analytics";
import { RichText } from "./RichText";

type FAQSectionProps = {
  faqs: FAQ[];
  title?: string;
  slug?: string;
  pageType?: string;
};

export function FAQSection({
  faqs,
  title = "Frequently asked questions",
  slug,
  pageType,
}: FAQSectionProps) {
  if (!faqs?.length) return null;

  return (
    <section className="my-10" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="text-2xl font-semibold mb-4">
        {title}
      </h2>
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`faq-${index}`}>
            <AccordionTrigger
              className="text-left"
              onClick={() => {
                trackEvent("faq_open", {
                  question: faq.question.slice(0, 120),
                  slug: slug ?? "",
                  page_type: pageType ?? "",
                });
              }}
            >
              {faq.question}
            </AccordionTrigger>
            {/* forceMount keeps every answer in the server HTML, so crawlers that do
                not run JavaScript (most AI crawlers) can read it and the
                `.faq-answer` speakable selector resolves. The transition sits on
                an inner element because Radix zeroes transition-duration on its
                own Content node while measuring. `invisible` keeps closed answers
                out of the tab order and away from screen readers. */}
            <AccordionPrimitive.Content forceMount className="group/faq text-sm">
              <div className="grid grid-rows-[1fr] transition-[grid-template-rows,visibility] duration-200 ease-out group-data-[state=closed]/faq:invisible group-data-[state=closed]/faq:grid-rows-[0fr]">
                <div className="min-h-0 overflow-hidden">
                  <div className="faq-answer pb-4 leading-relaxed text-muted-foreground">
                    <RichText text={faq.answer} />
                  </div>
                </div>
              </div>
            </AccordionPrimitive.Content>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
