import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/SoftwareEngineering';

export default function SoftwareEngineeringIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
