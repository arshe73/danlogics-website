import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/ConnectedInfrastructure';

export default function ConnectedInfrastructureIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
