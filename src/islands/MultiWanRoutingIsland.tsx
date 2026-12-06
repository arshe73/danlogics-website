import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/MultiWanRouting';

export default function MultiWanRoutingIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
