/* eslint-disable @next/next/no-img-element */
import { IMG } from '@/lib/content';

/** LICC lighthouse logo (official white artwork). Inverted to near-black on light backgrounds. */
export function Logo({ tone = 'light', className = '' }: { tone?: 'light' | 'dark'; className?: string }) {
  return (
    <img
      src={IMG.logo}
      alt="Lighthouse International Christian Centre"
      width={180}
      height={60}
      className={`h-10 w-auto transition-[filter] duration-500 md:h-11 ${tone === 'dark' ? 'invert-[.92]' : ''} ${className}`}
    />
  );
}
