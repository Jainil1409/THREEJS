'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import Navbar from '@/components/Navbar';

type View = 'solar' | 'shader' | 'canon';

const SolarSystem = dynamic(() => import('@/components/SolarSystem'), { ssr: false });
const ThreeScene = dynamic(() => import('@/components/ThreeScene'), { ssr: false });
const Canon = dynamic(() => import('@/components/Canon'), { ssr: false });

export default function Home() {
  const [view, setView] = useState<View>('solar');

  return (
    <>
      <Navbar active={view} onChange={setView} />
      {view === 'solar' ? <SolarSystem /> : view === 'shader' ? <ThreeScene /> : <Canon />}
    </>
  );
}
