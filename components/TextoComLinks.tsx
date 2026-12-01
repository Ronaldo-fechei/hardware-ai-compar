import Link from 'next/link'
import type { ReactNode } from 'react'

/**
 * Texto de artigo com links no formato [texto](destino).
 *
 * Só dois destinos são aceitos, por segurança: caminhos internos (começam com
 * uma única "/") e endereços https://. Qualquer outra coisa (javascript:, //host,
 * http://) vira texto simples, sem link. Artigos sem esse formato saem
 * exatamente como antes: o texto é devolvido inteiro.
 */
const PADRAO = /\[([^\]\n]{1,120})\]\(([^)\s]{1,300})\)/g

export function TextoComLinks({ texto }: { texto?: string }): ReactNode {
  if (!texto) return null
  if (!texto.includes('](')) return texto

  const partes: ReactNode[] = []
  let ultimo = 0
  let n = 0
  for (const m of texto.matchAll(PADRAO)) {
    const [inteiro, rotulo, destino] = m
    const i = m.index ?? 0
    if (i > ultimo) partes.push(texto.slice(ultimo, i))
    const interno = destino.startsWith('/') && !destino.startsWith('//')
    const externo = destino.startsWith('https://')
    if (interno) {
      partes.push(
        <Link key={n++} href={destino} className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>
          {rotulo}
        </Link>
      )
    } else if (externo) {
      partes.push(
        <a key={n++} href={destino} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2" style={{ color: 'var(--accent)' }}>
          {rotulo}
        </a>
      )
    } else {
      partes.push(inteiro)
    }
    ultimo = i + inteiro.length
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo))
  return <>{partes}</>
}
