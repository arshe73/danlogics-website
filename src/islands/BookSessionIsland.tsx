import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/BookSession';

export default function BookSessionIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
