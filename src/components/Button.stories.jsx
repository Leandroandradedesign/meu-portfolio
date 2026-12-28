import { Button, IconCopy, IconCheck, Tag } from './Button'
import { ArrowLink, NavLink, TextLink } from './Links'

export default {
  title: 'Componentes/Botões e links',
  parameters: { backgrounds: { default: 'claro', values: [{ name: 'claro', value: '#fafafb' }] } },
}

export const Botao = {
  name: 'Botão (ação na página)',
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      <Button icon={<IconCopy />}>Copiar</Button>
      <Button icon={<IconCheck />}>Copiado</Button>
    </div>
  ),
}

export const LinkComSeta = {
  name: 'Link com seta (outra página)',
  render: () => <ArrowLink to="#">Ver estudo de caso</ArrowLink>,
}

export const LinkDeTexto = {
  name: 'Link de texto',
  render: () => (
    <p className="text-body text-text-muted">
      Fale comigo pelo <TextLink to="#">LinkedIn</TextLink> ou baixe o <TextLink to="#">CV (PDF)</TextLink>.
    </p>
  ),
}

export const LinkDeNavegacao = {
  name: 'Link de navegação',
  render: () => (
    <nav style={{ display: 'flex', gap: 40 }}>
      <NavLink to="#">Projetos</NavLink>
      <NavLink to="#">Sobre</NavLink>
      <NavLink to="#">Contato</NavLink>
    </nav>
  ),
}

export const Tags = {
  name: 'Tag (só informa, não é clicável)',
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Tag>Discovery</Tag><Tag>Design System</Tag><Tag>Pesquisa</Tag>
    </div>
  ),
}
