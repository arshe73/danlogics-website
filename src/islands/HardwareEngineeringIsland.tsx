import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/HardwareEngineering';

export default function HardwareEngineeringIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
