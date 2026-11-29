// Dados da vitrine: só fictícios, sem nome real de pessoa e sem dado de saúde (spec RV-2; E12·3; AGENTS.md §6).
// Os textos dos botões seguem o DESIGN.md §6. Os valores dos tokens NÃO ficam aqui: a vitrine lê do tokens.css.
import type { ItemNavegacao } from '@/app/ui/estrutura'
import type { GrupoTempo } from '@/app/ui/conteudo'
import type { CartaoAgenda } from '@/app/ui/grade-agenda'

/** RT-1 e RT-2: nomes dos tokens de cor (o valor é lido do tokens.css na tela) */
export const tokensCor = [
  'page', 'card', 'btn', 'track', 'line', 'ink', 'ink2', 'ink3', 'field', 'id', 'brand',
  'warn', 'warnSoft', 'ok', 'okInk', 'okSoft', 'danger', 'dangerSoft', 'c1', 'c2', 'c3', 'c4',
  'pillSoft', 'warnInk', 'selRing',
] as const

export const tokensTexto = [
  { token: 'fs-20', uso: 'título da tela', forte: true },
  { token: 'fs-18', uso: 'título de folha e janela', forte: true },
  { token: 'fs-16', uso: 'título de bloco', forte: true },
  { token: 'fs-15', uso: 'texto no celular', forte: false },
  { token: 'fs-14', uso: 'texto e botão no computador', forte: false },
  { token: 'fs-13', uso: 'detalhe, subtítulo, tabela', forte: false },
  { token: 'fs-12', uso: 'cabeçalho de tabela, etiqueta, contador', forte: false },
  { token: 'fs-11', uso: 'barra de baixo, menu recolhido, hora da grade', forte: false },
] as const

export const tokensEspaco = ['sp-4', 'sp-8', 'sp-12', 'sp-16', 'sp-20', 'sp-24', 'sp-32'] as const

export const tokensRaio = [
  'r-pilula', 'r-bloco', 'r-campo-multi', 'r-menu-recolhido', 'r-janelinha', 'r-folha', 'r-inicial', 'r-caixinha', 'r-contador', 'r-cartao',
] as const

export const tokensSombra = ['sombra-flutua', 'sombra-escolhido', 'sombra-cabecalho'] as const

export const menuPrincipal: readonly ItemNavegacao[] = [
  { id: 'agenda', rotulo: 'Agenda', icone: 'calendar' },
  { id: 'clientes', rotulo: 'Clientes', icone: 'users' },
  { id: 'catalogo', rotulo: 'Catálogo', icone: 'tag' },
  { id: 'estoque', rotulo: 'Estoque', icone: 'warehouse' },
  { id: 'caixa', rotulo: 'Caixa', icone: 'banknote' },
  { id: 'financeiro', rotulo: 'Financeiro', icone: 'chart-column' },
  { id: 'formularios', rotulo: 'Formulários', icone: 'clipboard-list' },
  { id: 'mensagens', rotulo: 'Mensagens', icone: 'message-circle' },
  { id: 'marketing', rotulo: 'Marketing', icone: 'megaphone' },
  { id: 'fidelidade', rotulo: 'Fidelidade', icone: 'heart' },
  { id: 'equipe', rotulo: 'Equipe', icone: 'briefcase' },
  { id: 'ajustes', rotulo: 'Ajustes', icone: 'settings', fixo: true },
]

export const secoesCatalogo: readonly ItemNavegacao[] = [
  { id: 'servicos', rotulo: 'Serviços', total: 11 },
  { id: 'pacotes', rotulo: 'Pacotes', total: 1 },
  { id: 'combos', rotulo: 'Combos' },
  { id: 'planos', rotulo: 'Planos de assinatura' },
  { id: 'produtos', rotulo: 'Produtos', total: 6 },
]

/** Lista de seções do celular (Formulários, nível 1): ícones só dos nomeados no DESIGN.md */
export const secoesFormularios: readonly ItemNavegacao[] = [
  { id: 'fichas', rotulo: 'Fichas', icone: 'clipboard-list', total: 21, pendente: 4, rotuloContador: '21, 4 pendentes' },
  // PONTO A MUDAR: E25·2 · Modelos e Termos sem ícone nomeado no DESIGN.md ("um ícone por coisa", §5)
  { id: 'modelos', rotulo: 'Modelos', total: 5 },
  { id: 'termos', rotulo: 'Termos', total: 2 },
]

export const barraBaixo = [
  { id: 'agenda', rotulo: 'Agenda', icone: 'calendar' },
  { id: 'clientes', rotulo: 'Clientes', icone: 'users' },
  { id: 'catalogo', rotulo: 'Catálogo', icone: 'tag' },
  // PONTO A MUDAR: E25·2 · ícone do "Mais" não está no DESIGN.md
  { id: 'mais', rotulo: 'Mais' },
] as const satisfies readonly ItemNavegacao[]

/** Pessoas inventadas para a vitrine */
export const clientes = [
  { id: 'c1', nome: 'Lia Moura', iniciais: 'LM', detalhe: 'Última visita há 3 dias', valor: '45,00 €' },
  { id: 'c2', nome: 'Tomás Faria', iniciais: 'TF', detalhe: 'Última visita há 2 semanas', valor: '30,00 €' },
  { id: 'c3', nome: 'Nina Seixas', iniciais: 'NS', detalhe: 'Primeira visita', valor: '60,00 €' },
] as const

export const servicos = [
  { id: 's1', nome: 'Design de sobrancelha', detalhe: 'Sobrancelhas · 40 min', valor: '25,00 €', categoria: 1 },
  { id: 's2', nome: 'Hidratação labial', detalhe: 'Lábios · 30 min', valor: '35,00 €', categoria: 2 },
  { id: 's3', nome: 'Extensão de cílios', detalhe: 'Cílios · 90 min', valor: '70,00 €', categoria: 3 },
  { id: 's4', nome: 'Limpeza simples', detalhe: 'Pele · 50 min', valor: '40,00 €', categoria: 4 },
] as const

export const linhaDoTempo: readonly GrupoTempo[] = [
  {
    id: 'hoje',
    dia: 'Hoje',
    itens: [
      { id: 't1', icone: 'calendar-plus', titulo: 'Novo agendamento', detalhe: 'Design de sobrancelha às 15:00', hora: '10:42', naoLido: true },
      { id: 't2', icone: 'circle-check', titulo: 'Ficha concluída', detalhe: 'Modelo de exemplo', hora: '09:15' },
    ],
  },
  {
    id: 'ontem',
    dia: 'Ontem',
    itens: [{ id: 't3', icone: 'banknote', titulo: 'Pagamento recebido', detalhe: '45,00 €', hora: '18:03' }],
  },
]

/** Folha "Adicionar" do botão do meio (DESIGN.md §6 e §7b; E60·5): os mesmos nomes do arquivo de idioma pt (componentes.test.tsx confere) */
export const textosAdicionar = {
  adicionar: 'Adicionar',
  novoAgendamento: 'Novo agendamento',
  bloquearHorario: 'Bloquear horário',
  emDesenvolvimento: 'em desenvolvimento',
  fechar: 'Fechar',
} as const

export const acoesLinha = { editar: 'Editar', duplicar: 'Duplicar', arquivar: 'Arquivar', excluir: 'Excluir' } as const

/** Agenda (DESIGN.md §7b): faixa 08:00–20:00, uma linha por hora cheia */
export const horasAgenda = Array.from({ length: 12 }, (_, i) => {
  const rotulo = `${String(8 + i).padStart(2, '0')}:00`
  return { id: rotulo, rotulo }
})

/** Lista de horários: todo dia tem 24 h na hora de parede (E74), de 15 em 15 min, de 00:00 a 23:45 */
export const horariosAgenda = Array.from({ length: 96 }, (_, i) => {
  const rotulo = `${String(Math.floor(i / 4)).padStart(2, '0')}:${String((i % 4) * 15).padStart(2, '0')}`
  return { valor: rotulo, rotulo }
})

/** Atalhos de motivo do bloqueio (spec RF-22; DESIGN.md §7b, nomes) */
export const atalhosMotivo = ['Almoço', 'Folga', 'Reunião', 'Curso', 'Pessoal'] as const

/** Colunas inventadas; minutos contados desde as 08:00 */
export const colunasAgenda = [
  {
    id: 'p1',
    nome: 'Lia Moura',
    iniciais: 'LM',
    cartoes: [
      {
        id: 'a1', tipo: 'agendamento', inicioMin: 60, duracaoMin: 60, titulo: 'Nina Seixas', hora: '09:00',
        intervalo: '09:00–10:00', servico: 'Design de sobrancelha', status: { tipo: 'confirmado', rotulo: 'Confirmado' },
        nome: 'Nina Seixas 09:00–10:00 · Design de sobrancelha Confirmado',
      },
      {
        id: 'a2', tipo: 'agendamento', inicioMin: 150, duracaoMin: 45, titulo: 'Tomás Faria', hora: '10:30',
        intervalo: '10:30–11:15', servico: 'Hidratação labial', status: { tipo: 'reservado', rotulo: 'Reservado' },
        nome: 'Tomás Faria 10:30 · Hidratação labial, até 11:15, Reservado',
      },
      {
        id: 'b1', tipo: 'bloqueio', inicioMin: 240, duracaoMin: 60, titulo: 'Bloqueio · Almoço', hora: '12:00',
        intervalo: '12:00–13:00', nome: 'Bloqueio · Almoço 12:00–13:00',
      },
      {
        id: 'b2', tipo: 'bloqueio', inicioMin: 360, duracaoMin: 30, titulo: 'Bloqueio', hora: '14:00',
        intervalo: '14:00–14:30', nome: '14:00 Bloqueio, 14:00–14:30',
      },
    ],
  },
  {
    id: 'p2',
    nome: 'Rita Lopes',
    iniciais: 'RL',
    cartoes: [
      {
        id: 'a3', tipo: 'agendamento', inicioMin: 120, duracaoMin: 60, lado: 0, lados: 3, titulo: 'Lia Moura', hora: '10:00',
        intervalo: '10:00–11:00', servico: 'Extensão de cílios', status: { tipo: 'chegou', rotulo: 'Chegou' },
        nome: 'Lia Moura 10:00–11:00 · Extensão de cílios Chegou',
      },
      {
        id: 'a4', tipo: 'agendamento', inicioMin: 120, duracaoMin: 30, lado: 1, lados: 3, titulo: 'Tomás Faria', hora: '10:00',
        intervalo: '10:00–10:30', servico: 'Limpeza simples', status: { tipo: 'iniciado', rotulo: 'Iniciado' },
        nome: '10:00 Tomás Faria, até 10:30, Limpeza simples, Iniciado',
      },
      {
        id: 'm1', tipo: 'mais', inicioMin: 120, duracaoMin: 60, lado: 2, lados: 3, titulo: '+2', hora: '10:00',
        intervalo: '10:00–11:00', nome: '+2, mais 2 itens às 10:00',
      },
    ],
  },
  {
    id: 'p3',
    nome: 'Sem nome',
    iniciais: '',
    cartoes: [],
  },
] as const satisfies readonly {
  id: string
  nome: string
  iniciais: string
  cartoes: readonly CartaoAgenda[]
}[]
