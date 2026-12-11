import type { Block, Field } from 'payload'
import { backgroundField } from './backgroundField'
import { linkFields } from '@/globals/Header'

/**
 * The 15 on-brand sections editors can add to a page (spec §9).
 * Each offers only a few plain-language choices, so nothing an editor does can break the design.
 */

const heading = (description = 'The title of this section'): Field => ({
  name: 'heading',
  type: 'text',
  admin: { description },
})
const intro: Field = {
  name: 'intro',
  type: 'textarea',
  admin: { description: 'A sentence or two under the title (optional).' },
}

export const HeroBlock: Block = {
  slug: 'hero',
  labels: { singular: 'Welcome banner', plural: 'Welcome banners' },
  fields: [
    { name: 'heading', type: 'text', required: true, admin: { description: 'Large, gentle headline, e.g. "You are not alone."' } },
    { name: 'subheading', type: 'textarea', admin: { description: 'One or two warm sentences.' } },
    {
      name: 'showContactOptions',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show WhatsApp / Call / Email buttons',
    },
    {
      name: 'confidentialityLine',
      type: 'text',
      admin: { description: 'A short reassurance, e.g. "Whatever you share stays confidential."' },
    },
    backgroundField('lilac'),
  ],
}

export const ContactOptionsBlock: Block = {
  slug: 'contactOptions',
  labels: { singular: 'Ways to reach us', plural: 'Ways to reach us' },
  fields: [heading(), intro, { name: 'showHours', type: 'checkbox', defaultValue: true, label: 'Show opening hours' }, backgroundField()],
}

export const StepsBlock: Block = {
  slug: 'steps',
  labels: { singular: 'Steps', plural: 'Steps' },
  fields: [
    heading(),
    intro,
    {
      name: 'items',
      type: 'array',
      label: 'Steps',
      minRows: 1,
      maxRows: 4,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea' },
      ],
    },
    backgroundField(),
  ],
}

export const PillarsGridBlock: Block = {
  slug: 'pillarsGrid',
  labels: { singular: 'What we do (pillars)', plural: 'What we do (pillars)' },
  fields: [
    heading(),
    intro,
    {
      name: 'pillars',
      type: 'relationship',
      relationTo: 'pillars',
      hasMany: true,
      admin: { description: 'Leave empty to show all pillars in their set order.' },
    },
    {
      name: 'detailed',
      type: 'checkbox',
      defaultValue: false,
      label: 'Show the full description of each pillar (for the "How we help" page)',
    },
    backgroundField(),
  ],
}

export const RichTextBlock: Block = {
  slug: 'richText',
  labels: { singular: 'Text', plural: 'Text' },
  fields: [heading('A title above the text (optional)'), { name: 'content', type: 'richText', required: true }, backgroundField()],
}

export const ImageTextBlock: Block = {
  slug: 'imageText',
  labels: { singular: 'Image and text', plural: 'Image and text' },
  fields: [
    heading(),
    { name: 'body', type: 'richText' },
    { name: 'image', type: 'upload', relationTo: 'media', admin: { description: 'A calm, hopeful image.' } },
    {
      name: 'imageSide',
      type: 'radio',
      defaultValue: 'right',
      options: [
        { label: 'Image on the left', value: 'left' },
        { label: 'Image on the right', value: 'right' },
      ],
      admin: { layout: 'horizontal' },
    },
    backgroundField(),
  ],
}

export const QuoteBlock: Block = {
  slug: 'quote',
  labels: { singular: 'Quote', plural: 'Quotes' },
  fields: [
    { name: 'text', type: 'textarea', required: true },
    { name: 'attribution', type: 'text', admin: { description: 'Who said it (optional). Never use a survivor’s real name without consent.' } },
    backgroundField('lilac'),
  ],
}

export const ValuesBlock: Block = {
  slug: 'values',
  labels: { singular: 'Values', plural: 'Values' },
  fields: [
    heading(),
    intro,
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      maxRows: 6,
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'body', type: 'textarea' },
      ],
    },
    backgroundField(),
  ],
}

export const CtaBandBlock: Block = {
  slug: 'ctaBand',
  labels: { singular: 'Call to action', plural: 'Calls to action' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'body', type: 'textarea' },
    { name: 'buttons', type: 'array', maxRows: 2, fields: linkFields },
    backgroundField('navy'),
  ],
}

export const FaqListBlock: Block = {
  slug: 'faqList',
  labels: { singular: 'Questions & answers', plural: 'Questions & answers' },
  fields: [
    heading(),
    {
      name: 'category',
      type: 'select',
      defaultValue: 'support',
      options: [
        { label: 'Getting support', value: 'support' },
        { label: 'Getting involved', value: 'involved' },
        { label: 'General', value: 'general' },
      ],
      admin: { description: 'Which group of questions to show.' },
    },
    backgroundField(),
  ],
}

export const TeamGridBlock: Block = {
  slug: 'teamGrid',
  labels: { singular: 'Our team', plural: 'Our team' },
  fields: [heading(), intro, backgroundField()],
}

export const DonateDetailsBlock: Block = {
  slug: 'donateDetails',
  labels: { singular: 'Donation details', plural: 'Donation details' },
  fields: [heading(), backgroundField('lilac')],
}

export const FormBlock: Block = {
  slug: 'form',
  labels: { singular: 'Form', plural: 'Forms' },
  fields: [
    {
      name: 'formType',
      type: 'select',
      required: true,
      defaultValue: 'general',
      options: [
        { label: 'Reach out for support (confidential)', value: 'survivor' },
        { label: 'Volunteer with us', value: 'volunteer' },
        { label: 'Partner with us', value: 'partner' },
        { label: 'General enquiry', value: 'general' },
      ],
    },
    heading(),
    intro,
    backgroundField(),
  ],
}

export const DividerBlock: Block = {
  slug: 'divider',
  labels: { singular: 'Gentle divider', plural: 'Gentle dividers' },
  fields: [
    {
      name: 'style',
      type: 'select',
      defaultValue: 'waterLines',
      options: [
        { label: 'Water lines', value: 'waterLines' },
        { label: 'Butterfly', value: 'butterfly' },
      ],
    },
  ],
}

export const EmergencyNoticeBlock: Block = {
  slug: 'emergencyNotice',
  labels: { singular: 'Emergency notice', plural: 'Emergency notices' },
  fields: [
    { name: 'heading', type: 'text', defaultValue: 'If you are in immediate danger' },
    { name: 'body', type: 'textarea', admin: { description: 'The emergency numbers from "Contact details & hours" are shown underneath.' } },
    backgroundField(),
  ],
}

export const allBlocks: Block[] = [
  HeroBlock,
  ContactOptionsBlock,
  StepsBlock,
  PillarsGridBlock,
  RichTextBlock,
  ImageTextBlock,
  QuoteBlock,
  ValuesBlock,
  CtaBandBlock,
  FaqListBlock,
  TeamGridBlock,
  DonateDetailsBlock,
  FormBlock,
  DividerBlock,
  EmergencyNoticeBlock,
]
