import LinkOriginal from 'next/link';
import { useRouter } from 'next/router';

export const Link = LinkOriginal;

export const usePathname = () => {
  const { pathname } = useRouter();
  return pathname;
};

export const useRouterAdapter = () => {
  const router = useRouter();
  return router;
};