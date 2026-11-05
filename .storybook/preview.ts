import type { Preview } from '@storybook/react-vite'
import '../app/styles/globals.css'

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    // Stories fail in `pnpm test` on accessibility violations.
    a11y: { test: 'error' },
  },
}

export default preview
