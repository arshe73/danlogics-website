/**
 * Minimal stand-in for the TanStack Router API the original components used.
 * Astro renders every route as its own static page, so links are plain anchors.
 */
import React, { createContext, useContext } from 'react';

const PathContext = createContext<string>('/');

export function PathProvider({ pathname, children }: { pathname: string; children: React.ReactNode }) {
  return <PathContext.Provider value={pathname}>{children}</PathContext.Provider>;
}

export function useRouterState() {
  const pathname = useContext(PathContext);
  return { location: { pathname } };
}

type LinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string;
  hash?: string;
};

export function Link({ to, hash, children, ...rest }: LinkProps) {
  const href = hash ? `${to}#${hash}` : to;
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  );
}
