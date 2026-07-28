'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import Navbar from '@/components/Navbar';

type View = 'solar' | 'shader';

const SolarSystem = dynamic(() => import('@/components/SolarSystem'), { ssr: false });
const ThreeScene = dynamic(() => import('@/components/ThreeScene'), { ssr: false });

export default function Home() {
  const [view, setView] = useState<View>('solar');

  return (
    <>
      <Navbar active={view} onChange={setView} />
      {view === 'solar' ? <SolarSystem /> : <ThreeScene />}
    </>
  );
}
