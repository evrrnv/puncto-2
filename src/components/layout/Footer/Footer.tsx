'use client';
import Link from 'next/link';

import { getCurrentYear } from '@/utils';

function Footer() {
  return (
    <div className="w-full px-4 py-2 mb-5 text-xs text-gray flex flex-col gap-2 border-t border-gray">
      <div className="flex flex-col gap-2 mb-4">
        <Link className="hover:text-primary" href="/">
          FAQ
        </Link>
        <Link className="hover:text-primary" href="/">
          Datenschutzerklärung
        </Link>
        <Link className="hover:text-primary" href="/">
          Impressum
        </Link>
      </div>
      <div className="flex items-center gap-2">
        <span>&copy; {getCurrentYear()}</span>
        <Link className="hover:text-primary" href="/">
          Puncto GmbH
        </Link>
      </div>
    </div>
  );
}

export default Footer;
