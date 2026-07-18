import React from 'react';
import { moments } from '../src/data/mock';
import { MomentCard } from '../src/components/cards';
import { HeaderBar, Screen } from '../src/components/ui';
import { useT } from '../src/state/AppState';

export default function Moments() {
  const t = useT();
  return (
    <Screen>
      <HeaderBar title={t.moments} />
      {moments.map((m) => (
        <MomentCard key={m.id} moment={m} />
      ))}
    </Screen>
  );
}
