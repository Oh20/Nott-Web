/**
 * Wordmark "Nótt" — a assinatura da marca.
 *
 * O acento no "ó" recebe sempre o toque metálico (prata ou dourado, conforme
 * o tema). Onde o acento aparece, a marca está presente.
 */
export function Wordmark({className = ''}: {className?: string}) {
  return (
    <span className={`nott-wordmark ${className}`.trim()}>
      N<span className="nott-accent">ó</span>tt
    </span>
  );
}
