import { Helmet } from 'react-helmet-async';
import HeroSection from '@/components/home/HeroSection';
import WhatWeMake from '@/components/home/WhatWeMake';
import HowOrderingWorks from '@/components/home/HowOrderingWorks';

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>J.D.Grace Agency | Industrial Pipe &amp; Fittings Supplier</title>
        <meta
          name="description"
          content="Wholesale manufacturer &amp; supplier of PVC, CPVC, HDPE, and GI pipes, valves, and fittings. High pressure certified for contractors and distributors."
        />
        <meta property="og:title" content="J.D.Grace Agency — Pipes &amp; Fittings" />
        <meta
          property="og:description"
          content="Direct wholesale supply of certified pipes and fittings. Interactive 3D product view and AR on all components."
        />
      </Helmet>

      <div>
        <HeroSection />
        <WhatWeMake />
        <HowOrderingWorks />
      </div>
    </>
  );
}

