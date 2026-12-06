import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/Home';

export default function HomeIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
