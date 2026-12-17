import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { HeroHeader } from './header'
import LogoCloud from '@/components/logo-cloud'
import MetaEventLink from '@/components/meta-event-link'

export default function HeroSection() {
    return (
      <>
        <HeroHeader />
        <main className="overflow-hidden">
          <section id="hero" className="px-2">
            <div className="relative mt-8 sm:mt-0 pt-24 md:pt-36">
              <div
                aria-hidden
                className="absolute inset-0 -z-10 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,var(--color-background)_75%)]"
              />

              <div className="mx-auto max-w-7xl px-2">
                <div className="text-center sm:mx-auto lg:mr-auto lg:mt-0">
                  <Link
                    href="/"
                    className="shadow-lg shadow-[#1C76B980]/50 hover:bg-background dark:hover:border-t-border bg-muted group mx-auto flex w-fit items-center gap-4 rounded-full border p-1 pl-4 transition-colors duration-300 dark:border-t-white/5 dark:shadow-zinc-950"
                  >
                    <span className="text-foreground text-sm ">
                      🎖️ Trusted since 2013
                    </span>
                    <span className="dark:border-background block h-4 w-0.5 border-l bg-white dark:bg-zinc-700"></span>
                  </Link>

                  <h1 className="mx-auto mt-4 max-w-7xl sm:text-balance text-3xl px-3 font-semibold max-md:font-black md:text-7xl lg:mt-8 xl:text-[5.25rem]">
                    Your Gateway to Smarter Trading with Expert Guidance
                  </h1>

                  <p className="mx-auto px-2 mt-4 sm:mt-6 max-w-3xl text-balance text-md sm:text-lg">
                    Trade confidently with AS Traders — backed by 10+ years of
                    market expertise, personalized support, and a platform
                    designed to help you grow your portfolio.
                  </p>

                  <div className="mt-8 sm:mt-10 flex flex-row items-center justify-center gap-4 md:flex-row">
                    <div className="bg-foreground/10 rounded-[calc(var(--radius-xl)+0.125rem)] border p-0.5">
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
                    <Button
                      asChild
                      size="lg"
                      variant="ghost"
                      className="border border-black rounded-xl p-6 px-10"
                    >
                      <Link href="#the-why">
                        <span className="text-nowrap">Learn More</span>
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>

              <div className="relative mt-8 px-4 sm:px-2 sm:mt-12 md:mt-20">
                <div className="inset-shadow-2xs ring-background dark:inset-shadow-white/20 bg-background relative mx-auto max-w-6xl overflow-hidden rounded-2xl border p-2 sm:p-4 shadow-[0_0_25px_-6px] sm:shadow-[0_0_50px_-12px] shadow-blue-900/40 sm:shadow-blue-900/60 ring-1">
                  <Image
                    className="bg-background aspect-[5256/2908] relative hidden sm:block rounded-2xl"
                    src="/hero-desktop.png"
                    alt="app screen"
                    width="5256"
                    height="2908"
                  />
                  <Image
                    className="z-2 border-border/25 aspect-[1760/2084] relative rounded-2xl border sm:hidden"
                    src="/hero-mobile.png"
                    alt="app screen"
                    width="1760"
                    height="2084"
                  />
                </div>
              </div>
            </div>
          </section>
          <LogoCloud />
        </main>
      </>
    );
}
