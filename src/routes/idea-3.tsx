import { createFileRoute } from '@tanstack/react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import { AboutSection } from '../comic-book/components/AboutSection'
import { CategoryGrid } from '../comic-book/components/CategoryGrid'
import { ContactSection } from '../comic-book/components/ContactSection'
import { EventMilestones } from '../comic-book/components/EventMilestones'
import { HeroSection } from '../comic-book/components/HeroSection'
import { PrizePoolSection } from '../comic-book/components/PrizePoolSection'
import { COMIC_DATA } from '../comic-book/data/comicData'

gsap.registerPlugin(ScrollTrigger)

export const Route = createFileRoute('/idea-3')({
  component: IdeaThreeComicBook,
})

function IdeaThreeComicBook() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !rootRef.current) return

    const ctx = gsap.context(() => {
      // Hero dramatic impact entrance
      gsap.from('.hero-title', {
        scale: 1.45,
        opacity: 0,
        y: -40,
        duration: 0.65,
        ease: 'back.out(1.7)',
      })

      gsap.from('.hero-pop', {
        scale: 0.8,
        opacity: 0,
        y: 28,
        stagger: 0.1,
        duration: 0.5,
        delay: 0.2,
        ease: 'back.out(1.5)',
      })

      gsap.to('.hero-float', {
        y: -8,
        rotation: 16,
        repeat: -1,
        yoyo: true,
        duration: 1.8,
        ease: 'sine.inOut',
      })

      // About panels staggered reveal
      gsap.from('.comic-panel-reveal', {
        y: 42,
        opacity: 0,
        scale: 0.94,
        stagger: 0.14,
        duration: 0.55,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#about',
          start: 'top 78%',
          toggleActions: 'play none none reverse',
        },
      })

      // Milestone comic moments staggered pop-in
      gsap.from('.milestone-panel', {
        y: 50,
        opacity: 0,
        scale: 0.9,
        stagger: 0.15,
        duration: 0.55,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: '#schedule',
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      })

      // Prize Pool starburst reveal + counting animation
      gsap.from('.prize-reveal-panel', {
        scale: 0.82,
        opacity: 0,
        duration: 0.6,
        ease: 'back.out(1.6)',
        scrollTrigger: {
          trigger: '#prizes',
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      })

      const counterEl = rootRef.current?.querySelector('.prize-counter')
      if (counterEl) {
        const counterObj = { val: 0 }
        gsap.to(counterObj, {
          val: COMIC_DATA.prizeAmount,
          duration: 1.35,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#prizes',
            start: 'top 72%',
            toggleActions: 'play none none reverse',
          },
          onUpdate: () => {
            counterEl.textContent = `₹${Math.round(counterObj.val).toLocaleString('en-IN')}`
          },
        })
      }

      gsap.to('.comic-confetti', {
        y: -14,
        rotation: '+=20',
        repeat: -1,
        yoyo: true,
        stagger: 0.25,
        duration: 1.6,
        ease: 'sine.inOut',
      })

      // Problem Categories staggered entrance
      gsap.from('.category-panel-item', {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#categories',
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
      })

      // Closing Contact panel
      gsap.from('.contact-panel', {
        scale: 0.9,
        opacity: 0,
        y: 35,
        duration: 0.55,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="comic-cursor min-h-screen bg-[#FFF1D6] text-[#251C2D]">
      <HeroSection />
      <AboutSection />
      <EventMilestones />
      <PrizePoolSection />
      <CategoryGrid />
      <ContactSection />
    </div>
  )
}
