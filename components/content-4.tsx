import { Button } from '@/components/ui/button'
import { ChevronRight } from 'lucide-react'
import MetaEventLink from '@/components/meta-event-link'

export default function ContentSection() {
    return (
      <section id="how-to-start" className="py-16 md:py-16">
        <div className="mx-auto max-w-[100rem] px-8 md:px-12 lg:px-20">
          <div className="grid gap-6 md:grid-cols-2 md:gap-12 items-center">
            <div className="flex flex-col items-center md:items-start">
              <h2 className="text-4xl font-semibold sm:text-3xl md:text-4xl xl:text-[5.25rem]">
                How to Start ?
              </h2>
            </div>
            <div className="flex flex-col sm:block space-y-6">
              <p className="flex-1 text-center sm:text-start">
                Getting started with AS Traders is quick and easy. Click the
                button below to register your account and begin your trading
                journey right away. If you face any issues, our team is just a
                message away on WhatsApp or Telegram ready to help you at every
                step.
              </p>

              <Button
                asChild
                size="lg"
                className="rounded-xl p-6 px-12 text-base"
              >
                <MetaEventLink
                  href="https://trade.astradelive.net/sign-up"
                  metaEvent="Lead"
                >
                  <span className="text-nowrap">Start Trading</span>
                </MetaEventLink>
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
}
