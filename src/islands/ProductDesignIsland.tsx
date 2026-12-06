import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/ProductDesign';

export default function ProductDesignIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
