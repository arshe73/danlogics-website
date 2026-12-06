import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/AISolutions';

export default function AISolutionsIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
