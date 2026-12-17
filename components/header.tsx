'use client'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import React, { useState, useEffect, useCallback, useRef } from 'react'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import gsap from 'gsap'
import MetaEventLink from '@/components/meta-event-link'

const menuItems = [
    { name: 'Why Us', href: '#the-why' },
    { name: 'How To Start', href: '#how-to-start' },
    { name: 'FAQs', href: '#faqs' },
]

export const HeroHeader = () => {
    const [menuState, setMenuState] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    // Refs for GSAP animations
    const menuOverlayRef = useRef<HTMLDivElement>(null)
    const menuContentRef = useRef<HTMLDivElement>(null)
    const menuItemsRef = useRef<(HTMLLIElement | null)[]>([])
    const menuButtonsRef = useRef<HTMLDivElement>(null)
    const menuHeaderRef = useRef<HTMLDivElement>(null)
    const timelineRef = useRef<gsap.core.Timeline | null>(null)

    const handleScroll = useCallback(() => {
        setIsScrolled(window.scrollY > 50)
    }, [])

    useEffect(() => {
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [handleScroll])

    // Handle body scroll lock
    useEffect(() => {
        if (menuState) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = ''
        }
        return () => {
            document.body.style.overflow = ''
        }
    }, [menuState])

    // GSAP animations with circle reveal
    useEffect(() => {
        if (!menuOverlayRef.current) return

        if (menuState) {
            // Kill any existing timeline
            if (timelineRef.current) {
                timelineRef.current.kill()
            }

            // Create opening timeline
            const tl = gsap.timeline()
            timelineRef.current = tl

            // Set initial states - circle reveal from top right
            gsap.set(menuOverlayRef.current, {
                display: 'flex',
                clipPath: 'circle(0% at calc(100% - 28px) 28px)'
            })
            gsap.set(menuContentRef.current, { opacity: 0 })
            gsap.set(menuHeaderRef.current, { opacity: 0, y: -20 })
            gsap.set(menuItemsRef.current, { opacity: 0, y: 30 })
            gsap.set(menuButtonsRef.current, { opacity: 0, y: 20 })

            // Animate circle expansion from hamburger position
            tl.to(menuOverlayRef.current, {
                clipPath: 'circle(150% at calc(100% - 28px) 28px)',
                duration: 0.5,
                ease: 'power3.out'
            })
            .to(menuContentRef.current, {
                opacity: 1,
                duration: 0.2
            }, '-=0.3')
            .to(menuHeaderRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.3,
                ease: 'power2.out'
            }, '-=0.2')
            .to(menuItemsRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.4,
                stagger: 0.08,
                ease: 'power3.out'
            }, '-=0.1')
            .to(menuButtonsRef.current, {
                opacity: 1,
                y: 0,
                duration: 0.3,
                ease: 'power2.out'
            }, '-=0.2')
        } else {
            // Close animation
            if (timelineRef.current) {
                timelineRef.current.kill()
            }

            const tl = gsap.timeline({
                onComplete: () => {
                    if (menuOverlayRef.current) {
                        gsap.set(menuOverlayRef.current, { display: 'none' })
                    }
                }
            })
            timelineRef.current = tl

            tl.to(menuButtonsRef.current, {
                opacity: 0,
                y: 20,
                duration: 0.15,
                ease: 'power2.in'
            })
            .to(menuItemsRef.current, {
                opacity: 0,
                y: -20,
                duration: 0.2,
                stagger: 0.03,
                ease: 'power2.in'
            }, '-=0.1')
            .to(menuHeaderRef.current, {
                opacity: 0,
                y: -20,
                duration: 0.15,
                ease: 'power2.in'
            }, '-=0.1')
            .to(menuContentRef.current, {
                opacity: 0,
                duration: 0.1
            }, '-=0.1')
            .to(menuOverlayRef.current, {
                clipPath: 'circle(0% at calc(100% - 28px) 28px)',
                duration: 0.4,
                ease: 'power3.in'
            }, '-=0.1')
        }
    }, [menuState])

    const closeMenu = () => setMenuState(false)

    return (
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out",
          isScrolled
            ? "bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 shadow-lg"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto max-w-6xl py-2 px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" aria-label="home" className="flex-shrink-0">
              <Image
                src="/logo-astrade.png"
                alt="AS Trade"
                width={100}
                height={40}
                priority
              />
            </Link>

            <ul className="hidden lg:flex lg:items-center lg:gap-8">
              {menuItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-md text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="hidden lg:flex lg:items-center lg:gap-4">
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="border border-black rounded-xl p-6 px-10"
              >
                <Link href="https://trade.astradelive.net/sign-in">
                  <span className="text-nowrap">Login</span>
                </Link>
              </Button>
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
                    <span className="text-nowrap">Sign Up</span>
                  </MetaEventLink>
                </Button>
              </div>
            </div>

            <button
              onClick={() => setMenuState(!menuState)}
              aria-label={menuState ? "Close Menu" : "Open Menu"}
              className="lg:hidden p-2 relative z-[10000]"
            >
              {menuState ? (
                <X className="size-6" />
              ) : (
                <Menu className="size-6" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Full-Screen Menu */}
        <div
          ref={menuOverlayRef}
          className="lg:hidden fixed top-0 left-0 w-screen h-screen z-[9999] flex-col"
          style={{ display: 'none', backgroundColor: '#ffffff' }}
        >
          <div ref={menuContentRef} className="flex flex-col h-full">
            {/* Header bar with logo and close button aligned */}
            <div
              ref={menuHeaderRef}
              className="flex items-center justify-between py-2 px-4 h-20"
            >
              <Link href="/" aria-label="home" onClick={closeMenu}>
                <Image
                  src="/logo-astrade.png"
                  alt="AS Trade"
                  width={100}
                  height={40}
                />
              </Link>
              {/* Spacer for the X button which is in the header */}
              <div className="w-10 h-10"></div>
            </div>

            {/* Centered content */}
            <div className="flex-1 flex flex-col items-center justify-center">
              <ul className="flex flex-col items-center gap-8 mb-12">
                {menuItems.map((item, index) => (
                  <li
                    key={item.name}
                    ref={el => { menuItemsRef.current[index] = el }}
                  >
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className="text-4xl font-medium text-foreground hover:text-primary transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div ref={menuButtonsRef} className="flex flex-col gap-4 w-64">
                <Button asChild variant="outline" size="lg" className="w-full text-lg">
                  <Link href="https://trade.astradelive.net/sign-in" onClick={closeMenu}>Login</Link>
                </Button>
                <Button asChild size="lg" className="w-full text-lg">
                  <MetaEventLink
                    href="https://trade.astradelive.net/sign-up"
                    metaEvent="Lead"
                    onClick={closeMenu}
                  >
                    Sign Up
                  </MetaEventLink>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>
    );
}
