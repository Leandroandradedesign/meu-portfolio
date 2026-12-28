import figma from '@figma/code-connect'
import { Button, IconCopy } from './Button'

figma.connect(Button, 'https://www.figma.com/design/rwbor72AYxCLnNnNOZ6hgW/Meu-portifolio?node-id=124-91', {
  example: () => <Button icon={<IconCopy />}>Copiar</Button>,
})
