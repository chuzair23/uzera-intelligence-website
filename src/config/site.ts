/**
 * Site configuration and design tokens.
 * Update SITE_URL when the custom domain is live.
 */
export const SITE_URL = 'https://uzera-intelligence-website.chuzairghug.workers.dev';
export const SITE_NAME = 'Uzera Intelligence';
export const CONTACT_EMAIL = 'uzera.intelligence@gmail.com';
export const DEFAULT_OG_IMAGE = '/images/og-default.svg';

export const COLORS = {
  NAVY_DEEP: '#071A38',
  NAVY_DARK: '#0B1630',
  WHITE: '#FFFFFF',
  LIGHT_BG: '#F5F7FB',
  BRAND_BLUE: '#3978F6',
  MUTED_GREY: '#6B7280',
};

export const GRADIENTS = {
  BRAND: 'linear-gradient(135deg, #071A38 0%, #0B1630 100%)',
  BRAND_SUBTLE: 'linear-gradient(135deg, rgba(7, 26, 56, 0.05) 0%, rgba(57, 120, 246, 0.10) 100%)',
  BRAND_LIGHT: 'linear-gradient(135deg, rgba(57, 120, 246, 0.10) 0%, rgba(7, 26, 56, 0.05) 100%)',
};

export const TYPOGRAPHY = {
  H1: { size: 'text-5xl', md: 'md:text-6xl', lg: 'lg:text-7xl', leading: 'leading-[1.1]', tracking: 'tracking-tight' },
  H2: { size: 'text-4xl', md: 'md:text-5xl', lg: 'lg:text-5xl', leading: 'leading-[1.2]', tracking: 'tracking-tight' },
  H3: { size: 'text-2xl', md: 'md:text-3xl', lg: 'lg:text-3xl', leading: 'leading-[1.3]', tracking: 'tracking-tight' },
  BODY: { size: 'text-lg', md: 'md:text-xl', leading: 'leading-relaxed', color: 'text-[#6B7280]' },
  SMALL: { size: 'text-sm', leading: 'leading-relaxed', color: 'text-[#6B7280]' },
  CAPS: { size: 'text-xs', tracking: 'tracking-widest', uppercase: 'uppercase', fontWeight: 'font-medium' },
};

export const SPACING = {
  SECTION: 'py-20 md:py-32',
  SECTION_LIGHT: 'py-20 md:py-32 bg-[#F5F7FB]',
  SECTION_DARK: 'py-20 md:py-32 bg-[#071A38] text-white',
  CONTAINER: 'container mx-auto px-6 md:px-10 lg:px-14',
  MAXW_3XL: 'max-w-3xl mx-auto',
  MAXW_5XL: 'max-w-5xl mx-auto',
  MAXW_2XL: 'max-w-2xl mx-auto',
};

export const NAVIGATION = [
  { name: 'Home', path: '/' },
  { name: 'Solutions', path: '/solutions' },
  { name: 'How We Work', path: '/how-we-work' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'About', path: '/about' },
];
