import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/Privacy';

export default function PrivacyIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
