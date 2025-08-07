'use client';
import { useEffect, useState } from 'react';

import dayjs from 'dayjs';
import 'dayjs/locale/de';
import 'dayjs/locale/en';
import 'dayjs/locale/fr';

export const useDayjsLocale = (locale: string) => {
  const [currentLocale, setCurrentLocale] = useState(locale);

  useEffect(() => {
    dayjs.locale(locale);
    setCurrentLocale(locale);
  }, [locale]);

  return currentLocale;
};
