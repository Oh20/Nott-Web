/**
 * Starfield — fundo de céu noturno estrelado da Nótt.
 *
 * Puro CSS (camadas com radial-gradient + keyframes) para ser leve,
 * SSR-safe (sem aleatoriedade que cause mismatch de hidratação) e
 * respeitar `prefers-reduced-motion` (ver app.css).
 */
export function Starfield() {
  return (
    <div className="starfield" aria-hidden="true">
      <div className="starfield__layer starfield__layer--sm" />
      <div className="starfield__layer starfield__layer--md" />
      <div className="starfield__moon" />
      <div className="starfield__shooting" />
    </div>
  );
}
