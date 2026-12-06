import React from 'react';
import { Root } from '@/components/Root';
import Page from '@/views/NeuralERP';

export default function NeuralERPIsland({ pathname }: { pathname: string }) {
  return (
    <Root pathname={pathname}>
      <Page />
    </Root>
  );
}
