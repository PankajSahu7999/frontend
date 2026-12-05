'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks/useRedux';
import { fetchCasinos } from '@/store/slices/casinoSlice';
import { fetchBonuses } from '@/store/slices/bonusSlice';
import { fetchCategories } from '@/store/slices/categorySlice';
import { fetchNews } from '@/store/slices/newsSlice';
import { fetchSiteSettings } from '@/store/slices/siteSettingsSlice';
import { fetchBlogs } from '@/store/slices/blogSlice';
import { fetchFaqs } from '@/store/slices/faqSlice';
import { initUserFromStorage } from '@/store/slices/userSlice';
import { isCrawlerOrBot } from '@/lib/crawlerDetection';

export function DataInitializer() {
  const dispatch = useAppDispatch();
  const hasCasinos = useAppSelector((s) => (s.casinos?.casinos?.length ?? 0) > 0);
  const hasNews = useAppSelector((s) => (s.news?.news?.length ?? 0) > 0);

  useEffect(() => {
    // Search engine crawlers already have server-rendered HTML; skip background Redux fetches
    if (isCrawlerOrBot()) return;

    dispatch(initUserFromStorage());

    const initializeData = async () => {
      try {
        const tasks: Promise<unknown>[] = [
          dispatch(fetchBonuses()),
          dispatch(fetchCategories()),
          dispatch(fetchSiteSettings()),
          dispatch(fetchBlogs()),
          dispatch(fetchFaqs()),
        ];
        if (!hasCasinos) tasks.push(dispatch(fetchCasinos()));
        if (!hasNews) tasks.push(dispatch(fetchNews()));
        await Promise.allSettled(tasks);
      } catch {
        // Silently handle initialization failures so console stays clean
      }
    };

    // Defer background Redux preload until main thread is idle to minimize TBT
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => {
        initializeData();
      }, { timeout: 2000 });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = setTimeout(initializeData, 1200);
    return () => clearTimeout(timer);
  }, [dispatch, hasCasinos, hasNews]);

  return null;
}
