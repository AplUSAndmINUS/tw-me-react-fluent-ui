// Simple route constants for navigation and lookups
interface Routes {
  name: string;
  path: string;
  isMenuItem: boolean;
}

export const ROUTES: Routes[] = [
  { name: 'home', path: '', isMenuItem: true },
  { name: 'about', path: 'about', isMenuItem: true },
  { name: 'blog', path: 'blog', isMenuItem: true },
  { name: 'portfolio', path: 'portfolio', isMenuItem: true },
  { name: 'events', path: 'events', isMenuItem: true },
  { name: 'contact', path: 'contact-me', isMenuItem: true },
  { name: 'books', path: 'my-books', isMenuItem: false },
  { name: 'github', path: 'github', isMenuItem: false },
  { name: 'music', path: 'music', isMenuItem: false },
  { name: 'onboarding', path: 'onboarding', isMenuItem: false },
  {
    name: 'onboarding-skip',
    path: 'onboarding-skip',
    isMenuItem: false,
  },
  {
    name: 'onboarding-animation',
    path: 'animation',
    isMenuItem: false,
  },
  {
    name: 'onboarding-welcome',
    path: 'welcome',
    isMenuItem: false,
  },
  {
    name: 'onboarding-name',
    path: 'name',
    isMenuItem: false,
  },
  {
    name: 'onboarding-layout',
    path: 'layout',
    isMenuItem: false,
  },
  {
    name: 'onboarding-font-size',
    path: 'font-size',
    isMenuItem: false,
  },
  {
    name: 'onboarding-theme',
    path: 'theme',
    isMenuItem: false,
  },
  {
    name: 'onboarding-accessibility',
    path: 'accessibility',
    isMenuItem: false,
  },
  // Add more as needed
];
