import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/Security';

export default function SecurityIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
