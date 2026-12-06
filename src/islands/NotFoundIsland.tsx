import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/NotFound';

export default function NotFoundIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
