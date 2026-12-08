import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/Legal';

export default function LegalIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
