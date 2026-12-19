import { useCallback, useEffect, useRef, useState } from 'react';
import { NAV_SECTION_IDS } from '../data/clinicData';
import type { NavSectionId } from '../types';
import { computeActiveSectionId, computeScrollDuration, easeOutQuint } from '../utils/clinic';

export function useScrollSpy() {
  const [activeNav, setActiveNav] = useState<NavSectionId>('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const lockedNavRef = useRef<NavSectionId | null>(null);
  const lockTimerRef = useRef<number | null>(null);
  const spyRafRef = useRef<number | null>(null);
  const scrollAnimRafRef = useRef<number | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const sectionElsRef = useRef<Map<NavSectionId, HTMLElement>>(new Map());

  const cancelScrollAnim = useCallback(() => {
    if (scrollAnimRafRef.current !== null) {
      window.cancelAnimationFrame(scrollAnimRafRef.current);
      scrollAnimRafRef.current = null;
    }
    if (lockTimerRef.current !== null) {
      window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = null;
    }
    lockedNavRef.current = null;
  }, []);

  const cacheElements = useCallback(() => {
    headerRef.current = document.getElementById('siteHeader');
    const map = new Map<NavSectionId, HTMLElement>();
    for (const id of NAV_SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) {
        map.set(id, el);
      }
    }
    sectionElsRef.current = map;
  }, []);

  const computeCurrent = useCallback(() => {
    const scrollTop = window.scrollY;
    setIsScrolled(scrollTop > 24);

    if (sectionElsRef.current.size === 0) {
      cacheElements();
    }

    const headerHeight = headerRef.current ? headerRef.current.offsetHeight : 72;
    const sections = NAV_SECTION_IDS.map((id) => {
      const el = sectionElsRef.current.get(id);
      return {
        id,
        top: el ? el.getBoundingClientRect().top + scrollTop : Number.POSITIVE_INFINITY,
      };
    });

    const nextActive = computeActiveSectionId(
      scrollTop,
      window.innerHeight,
      document.documentElement.scrollHeight,
      headerHeight,
      sections,
      lockedNavRef.current,
    );
    setActiveNav(nextActive);
  }, [cacheElements]);

  const smoothScrollToSection = useCallback(
    (sectionId: string) => {
      const targetEl = document.getElementById(sectionId);
      if (!targetEl) {
        return;
      }

      // Immediately cancel any previous scroll animation so rapid nav clicks stay instant
      cancelScrollAnim();

      // Ensure the destination section is already visible before we land on it
      if (targetEl.classList.contains('reveal') && !targetEl.classList.contains('visible')) {
        targetEl.classList.add('visible');
      }

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isNavSection = (NAV_SECTION_IDS as readonly string[]).includes(sectionId);

      if (isNavSection) {
        const navId = sectionId as NavSectionId;
        lockedNavRef.current = navId;
        setActiveNav(navId);
      }

      const headerEl = headerRef.current ?? document.getElementById('siteHeader');
      const offset = sectionId === 'home' ? 0 : headerEl ? headerEl.offsetHeight + 8 : 74;
      const startY = window.scrollY;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const targetY = Math.min(
        maxScroll,
        Math.max(0, targetEl.getBoundingClientRect().top + startY - offset),
      );
      const distance = targetY - startY;
      const duration = reducedMotion ? 0 : computeScrollDuration(distance);

      if (duration === 0) {
        window.scrollTo({ top: targetY, behavior: 'auto' });
        setIsScrolled(targetY > 24);
        lockedNavRef.current = null;
        return;
      }

      let startTime: number | null = null;
      const step = (now: number) => {
        if (startTime === null) {
          startTime = now;
        }
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = easeOutQuint(progress);
        const nextY = startY + distance * eased;
        window.scrollTo({ top: nextY, behavior: 'auto' });
        setIsScrolled(nextY > 24);

        if (progress < 1) {
          scrollAnimRafRef.current = window.requestAnimationFrame(step);
        } else {
          scrollAnimRafRef.current = null;
          // Release nav lock promptly once landing completes
          lockTimerRef.current = window.setTimeout(() => {
            lockedNavRef.current = null;
            lockTimerRef.current = null;
          }, 80);
        }
      };

      scrollAnimRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelScrollAnim],
  );

  useEffect(() => {
    cacheElements();
    computeCurrent();

    const onScroll = () => {
      if (spyRafRef.current !== null) {
        return;
      }
      spyRafRef.current = window.requestAnimationFrame(() => {
        computeCurrent();
        spyRafRef.current = null;
      });
    };

    const onResize = () => {
      cacheElements();
      computeCurrent();
    };

    const releaseOnUserScroll = () => {
      if (scrollAnimRafRef.current !== null || lockedNavRef.current !== null) {
        cancelScrollAnim();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('wheel', releaseOnUserScroll, { passive: true });
    window.addEventListener('touchstart', releaseOnUserScroll, { passive: true });

    return () => {
      cancelScrollAnim();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('wheel', releaseOnUserScroll);
      window.removeEventListener('touchstart', releaseOnUserScroll);
      if (spyRafRef.current !== null) {
        window.cancelAnimationFrame(spyRafRef.current);
      }
    };
  }, [cacheElements, cancelScrollAnim, computeCurrent]);

  return { activeNav, isScrolled, smoothScrollToSection };
}
