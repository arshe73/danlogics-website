import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/Initialize';

export default function InitializeIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
