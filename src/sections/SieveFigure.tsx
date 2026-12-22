import { useEffect, useState } from 'react';
import { Sieve } from '@lucasmarkes/hairline/react';

/* Hairline's stack of test sieves, the kind used to sort coffee grounds by
   size. It opens itself briefly on load, then answers only the pointer:
   motion that runs past five seconds would need a pause button. */
export default function SieveFigure() {
  const [demo, setDemo] = useState(true);
  useEffect(() => {
    const stop = setTimeout(() => setDemo(false), 4500);
    return () => clearTimeout(stop);
  }, []);

  return (
    <Sieve
      theme="dark"
      intensity={0.8}
      play={demo}
      label="Line drawing of three stacked coffee grind sieves over a pan. One lifts clear as the pointer moves."
    />
  );
}
