import { createFileRoute, redirect } from '@tanstack/react-router'

// Entrar no sistema abre a Agenda (spec RF-12, E55·2·A; ADR 0006 · D16). A tela inicial provisória saiu.
export const Route = createFileRoute('/_app/')({
  beforeLoad: () => {
    throw redirect({ to: '/agenda' })
  },
})
