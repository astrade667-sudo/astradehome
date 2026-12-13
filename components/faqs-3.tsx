'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { DynamicIcon, type IconName } from 'lucide-react/dynamic'
import Link from 'next/link'

type FAQItem = {
    id: string
    icon: IconName
    question: string
    answer: string
}

export default function FAQsThree() {
    const faqItems: FAQItem[] = [
      {
        id: "item-1",
        icon: "trending-up",
        question: "What is AS Traders?",
        answer:
          "AS Traders is a trusted trading platform that helps you maximize profits through low brokerage, tax-free guidance, and expert support.",
      },
      {
        id: "item-2",
        icon: "message-circle",
        question: "How do I start trading with AS Traders?",
        answer:
          "Simply reach out to our support team via WhatsApp or Telegram. We’ll guide you through the quick setup process so you can start trading right away.",
      },
      {
        id: "item-3",
        icon: "star",
        question: "What makes AS Traders different from other platforms?",
        answer:
          "We combine 12+ years of trusted experience with industry-low brokerage and dedicated 24/7 support — ensuring every trader gets more value with every trade.",
      },
      {
        id: "item-4",
        icon: "user",
        question: "Do I need prior trading experience?",
        answer:
          "Not at all. Whether you’re new or experienced, our team will help you understand the basics, set up your account, and trade confidently.",
      },
      {
        id: "item-5",
        icon: "shield",
        question: "Is my data and investment secure?",
        answer:
          "Yes. We prioritize transparency and security in every transaction, ensuring your trading experience is safe and reliable.",
      },
      {
        id: "item-6",
        icon: "file-text",
        question: "Can I get tax-related help?",
        answer:
          "Absolutely. Our experts provide clear guidance to help you trade smartly and minimize taxes on your trading gains.",
      },
    ];
      

    return (
      <section id="faqs" className="bg-[#061F1F] py-20 mt-6 sm:mt-12">
        <div className="mx-auto max-w-[100rem] px-8 md:px-12 lg:px-20">
          <div className="flex flex-col gap-10 md:flex-row md:gap-16">
            <div className="md:w-1/3">
              <div className="sticky top-20">
                <h2 className="mt-4 text-4xl sm:text-6xl font-black text-[#c5e8d5]">
                  Frequently Asked Questions
                </h2>
                <p className="text-[#8fb8a0] mt-4">
                  Find answers to common questions and get the information you
                  need quickly
                </p>
              </div>
            </div>
            <div className="md:w-2/3">
              <Accordion type="single" collapsible className="w-full space-y-2">
                {faqItems.map((item) => (
                  <AccordionItem
                    key={item.id}
                    value={item.id}
                    className="bg-[#061F1F] data-[state=open]:bg-[#DBF3E2] rounded-lg border border-[#1a5240] data-[state=open]:border-[##DBF3E2] px-4 last:border-b transition-colors"
                  >
                    <AccordionTrigger className="cursor-pointer items-center py-5 hover:no-underline text-[#DBF3E2] data-[state=open]:text-[#0d3b2e]">
                      <div className="flex items-center gap-3">
                        <span className="text-base font-medium">
                          {item.question}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-5">
                      <div>
                        <p className="text-base text-[#153931]">
                          {item.answer}
                        </p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>
    );
}
