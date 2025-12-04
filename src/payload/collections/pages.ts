import type { CollectionConfig } from 'payload'
import richText from '../blocks/rich-text'
import contactForm from '../blocks/contact-form'

const pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
  },
  labels: {
    singular: 'Seite',
    plural: 'Seiten',
  },
  fields: [
    {
      name: 'title',
      label: 'Titel',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      label: 'Beschreibung',
      type: 'textarea',
      required: true,
    },
    {
      name: 'slug',
      label: 'Slug',
      type: 'text',
      required: true,
      admin: {
        position: 'sidebar',
        description: 'Der Slug wird verwendet, um die Seite im Browser zu identifizieren.',
      },
    },
    {
      name: 'content',
      label: 'Inhalt',
      type: 'blocks',
      blocks: [richText, contactForm],
    },
  ],
}

export default pages
