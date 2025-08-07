import { SectionSidebar } from './SectionSidebar';

import type { Meta, StoryObj } from '@storybook/react';

const meta: Meta<typeof SectionSidebar> = {
  title: 'Components/SectionSidebar',
  component: SectionSidebar,
  tags: ['autodocs'],
  argTypes: {
    // activeHref: {
    //   control: 'text',
    //   description:
    //     'The currently active path, used to highlight links in Storybook.',
    // },
    links: {
      control: 'object',
      description: 'Array of navigation links and optional sublinks.',
    },
  },
  parameters: {
    docs: {
      description: {
        component: `
A vertical navigation menu used in account or settings pages.  
Supports multi-level nested sublinks and visual highlighting for active or parent-of-active states.

### Features
- Active links are highlighted in dark purple
- Recursive rendering allows unlimited nesting
- Works with Next.js routing

Use this to build layouts like:
\`Tabs at the top + Sidebar on the left + Dynamic content in the middle\`.
        `,
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof SectionSidebar>;

const exampleLinks = [
  {
    title: 'Vertragsinformationen',
    path: '/contract',
    sublinks: [
      {
        title: 'Allgemeine Informationen',
        path: '/contract/general',
      },
      {
        title: 'Vertragliche Informationen',
        path: '/contract/info',
        sublinks: [
          {
            title: 'Details',
            path: '/contract/info/details',
          },
          {
            title: 'Dokumente',
            path: '/contract/info/docs',
          },
        ],
      },
    ],
  },
  {
    title: 'Persönliche Daten',
    path: '/personal',
    sublinks: [
      {
        title: 'Kontakt',
        path: '/personal/contact',
      },
    ],
  },
];

export const Default: Story = {
  args: {
    links: exampleLinks,
    // activeHref: '/contract/info/details',
    slug: {},
  },
};
