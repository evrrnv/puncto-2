'use client';

import Image from 'next/image';
import Link from 'next/link';

import logo from '@/assets/images/logo.png';
import logoSmall from '@/assets/images/logo_small.png';
import { cn } from '@/utils/general/mergeClass';

export default function SidebarLogo() {
  return (
    <div className="mt-2 mb-8">
      <Link
        href="/"
        className="relative block h-10 w-full overflow-hidden transition-all duration-300"
      >
        {/* Expanded */}
        <div
          className={cn(
            'absolute w-[130px] h-[35px] transition-all duration-300',
            'opacity-100 scale-100 group-data-[state=collapsed]:opacity-0 group-data-[state=collapsed]:scale-95',
            'group-data-[state=collapsed]:pointer-events-none',
          )}
        >
          <Image
            alt="Puncto Logo"
            src={logo}
            fill
            className="object-contain"
            sizes="130px"
            priority
          />
        </div>

        {/* Collapsed */}
        <div
          className={cn(
            'absolute w-[30px] h-[35px] transition-all duration-300',
            'opacity-0 scale-95 group-data-[state=collapsed]:opacity-100 group-data-[state=collapsed]:scale-100',
            'group-data-[state=collapsed]:pointer-events-auto group-data-[state=expanded]:pointer-events-none',
          )}
        >
          <Image
            alt="Small Logo"
            src={logoSmall}
            fill
            className="object-contain"
            sizes="30px"
          />
        </div>
      </Link>
    </div>
  );
}
