import { useState } from 'react';
import Desktop from './components/Desktop';
import MobileShell from './components/MobileShell';
import { features } from './content';
import { useMediaQuery } from './hooks/useMediaQuery';

export default function App() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [texture, setTexture] = useState(true);
  const [dim, setDim] = useState(false);

  if (isDesktop) {
    return (
      <Desktop
        showIntro={features.intro}
        texture={texture}
        onTexture={() => setTexture((v) => !v)}
        dim={dim}
        onDim={() => setDim((v) => !v)}
      />
    );
  }

  return (
    <MobileShell
      showIntro={features.intro}
      texture={texture}
      onTexture={() => setTexture((v) => !v)}
    />
  );
}
