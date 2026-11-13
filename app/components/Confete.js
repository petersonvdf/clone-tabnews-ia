"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega o react-confetti em um chunk separado, fora do bundle inicial,
// já que ele só é renderizado no cliente depois da hidratação.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [dimensoes, setDimensoes] = useState(null);

  useEffect(() => {
    function atualizar() {
      setDimensoes({ width: window.innerWidth, height: window.innerHeight });
    }

    atualizar();
    window.addEventListener("resize", atualizar, { passive: true });
    return () => window.removeEventListener("resize", atualizar);
  }, []);

  if (!dimensoes) return null;

  return (
    <Confetti
      width={dimensoes.width}
      height={dimensoes.height}
      numberOfPieces={400}
      recycle={false}
    />
  );
}
