'use client';

import { useEffect, useMemo } from 'react';

import { usePathname, useSearchParams } from 'next/navigation';

const useListQueryParams = (
  selectedTab?: number,
  tabContainerIndex?: number,
) => {
  const pathname = usePathname(); // ✅ usePathname returns a string
  const searchParams = useSearchParams(); // ✅ Note: this is read-only

  const searchParamsFromStorage = useMemo(() => {
    const storedParams =
      sessionStorage.getItem(pathname) ?? searchParams.toString();
    return new URLSearchParams(storedParams);
  }, [pathname, searchParams]);

  useEffect(() => {
    if (
      selectedTab !== undefined &&
      tabContainerIndex !== undefined &&
      selectedTab !== tabContainerIndex
    ) {
      return;
    }

    if (searchParamsFromStorage.toString() === searchParams.toString()) {
      return;
    }

    sessionStorage.setItem(pathname, searchParamsFromStorage.toString());

    // ❗️Can't use setSearchParams directly like in React Router — Next.js's `useSearchParams()` is read-only
    // You'll need to use router.push or router.replace if you want to change the URL

    console.log(
      'setting searchParams to searchParamsFromStorage',
      searchParamsFromStorage,
    );

    // Example: updating URL (optional, if you want to reflect changes in browser URL)
    // const newUrl = `${pathname}?${searchParamsFromStorage.toString()}`;
    // router.replace(newUrl); // You’d need `useRouter` for this
  }, [
    pathname,
    searchParams,
    searchParamsFromStorage,
    selectedTab,
    tabContainerIndex,
  ]);

  return searchParamsFromStorage;
};

export default useListQueryParams;
