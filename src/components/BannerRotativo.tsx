import { useEffect, useState } from 'react';
import '../styles/BannerRotativo.css';

interface BannerRotativoProps {
  imagenes: string[];
  intervalo?: number;
}

function BannerRotativo({ imagenes, intervalo = 3000 }: BannerRotativoProps) {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    if (imagenes.length === 0) return;

    const timer = setInterval(() => {
      setIndice((prev) => (prev + 1) % imagenes.length);
    }, intervalo);

    return () => clearInterval(timer);
  }, [imagenes, intervalo]);

  if (imagenes.length === 0) return null;

  return (
    <div className="banner-rotativo">
      <img src={imagenes[indice]} alt={`banner-${indice}`} className="banner-img" />
    </div>
  );
}

export default BannerRotativo;
