import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/FocusAreas';

export default function FocusAreasIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
