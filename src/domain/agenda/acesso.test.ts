// Acesso da Agenda por alcance e usuarioId, nunca papel da sessão (RN-07, RF-10; plan.md §2.3 a §2.5;
// ADR 0006 · D6, D8; ADR 0020 · D5; ADR 0021; CA-03, CA-13).
import { describe, expect, it } from 'vitest'
import { colunasVisiveis, ehColuna, podeAlterar, podeGravarNa } from './acesso'
import type { Coluna, MembroDaEquipe } from './tipos'

const EU = 'eu'
const OUTRA = 'outra'
const colunas: Coluna[] = [
  { id: OUTRA, nome: 'Bia' },
  { id: EU, nome: null },
  { id: 'terceira', nome: 'Cris' },
]
const membro = (papel: string, ativo = true): MembroDaEquipe => ({ usuarioId: 'x', papel, ativo, nome: null })

describe('é coluna (E26·3·A; ADR 0006 · D8)', () => {
  it('dona e profissional ativas são coluna', () => {
    expect(ehColuna(membro('dona'))).toBe(true)
    expect(ehColuna(membro('profissional'))).toBe(true)
  })

  it('recepção, inativa ou papel desconhecido não são', () => {
    expect(ehColuna(membro('recepcao'))).toBe(false)
    expect(ehColuna(membro('profissional', false))).toBe(false)
    expect(ehColuna(membro('dona', false))).toBe(false)
    for (const papel of ['Dona', 'admin', '']) expect(ehColuna(membro(papel))).toBe(false)
  })
})

describe('colunas visíveis (RF-10; ADR 0021)', () => {
  it('todos: todas as colunas, na ordem que vieram', () => {
    expect(colunasVisiveis('todos', EU, colunas)).toEqual(colunas)
  })

  it('proprios: só a própria coluna (ordem do dono de 28/11 e E58·A)', () => {
    expect(colunasVisiveis('proprios', EU, colunas)).toEqual([{ id: EU, nome: null }])
  })

  it('proprios e a pessoa não é coluna: nenhuma (estado "sem profissional")', () => {
    expect(colunasVisiveis('proprios', 'recepcionista', colunas)).toEqual([])
  })

  it('sem alcance ou alcance desconhecido: nenhuma (falha fechada)', () => {
    expect(colunasVisiveis(null, EU, colunas)).toEqual([])
    expect(colunasVisiveis(undefined, EU, colunas)).toEqual([])
    expect(colunasVisiveis('sim' as never, EU, colunas)).toEqual([])
  })
})

describe('pode gravar na coluna (E26·2·A; ADR 0006 · D6)', () => {
  it.each([
    ['todos', EU, true],
    ['todos', OUTRA, true],
    ['proprios', EU, true],
    ['proprios', OUTRA, false],
  ] as const)('%s na coluna %s → %s', (alcance, coluna, pode) => {
    expect(podeGravarNa(alcance, EU, coluna)).toBe(pode)
  })

  it('sem alcance, alcance desconhecido ou sem pessoa: não pode', () => {
    expect(podeGravarNa(null, EU, EU)).toBe(false)
    expect(podeGravarNa(undefined, EU, EU)).toBe(false)
    expect(podeGravarNa('sim' as never, EU, EU)).toBe(false)
    expect(podeGravarNa('proprios', '', '')).toBe(false)
  })
})

describe('alterar: vale para a linha antiga e para a nova (plan.md §2.3)', () => {
  it('todos: move entre quaisquer colunas', () => {
    expect(podeAlterar('todos', EU, OUTRA, 'terceira')).toBe(true)
  })

  it('proprios: só dentro da própria coluna', () => {
    expect(podeAlterar('proprios', EU, EU, EU)).toBe(true)
  })

  it('proprios: mover a própria para outra, ou de outra para a própria, não pode (mover e de volta)', () => {
    expect(podeAlterar('proprios', EU, EU, OUTRA)).toBe(false)
    expect(podeAlterar('proprios', EU, OUTRA, EU)).toBe(false)
    expect(podeAlterar('proprios', EU, OUTRA, OUTRA)).toBe(false)
  })

  it('sem alcance: não pode', () => {
    expect(podeAlterar(null, EU, EU, EU)).toBe(false)
  })
})
