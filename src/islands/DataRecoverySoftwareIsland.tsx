import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/DataRecoverySoftware';

export default function DataRecoverySoftwareIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
