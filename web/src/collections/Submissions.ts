import type { CollectionConfig } from 'payload'
import { adminOnly, isLoggedIn, submissionHandlers } from '@/access/roles'

/**
 * Messages sent through the website's forms. Survivors' messages are private:
 * only Admins and Caseworkers can read them (not Editors). Created only by /api/submit.
 */
export const Submissions: CollectionConfig = {
  slug: 'submissions',
  labels: { singular: 'Message', plural: 'Messages' },
  admin: {
    group: 'Messages',
    useAsTitle: 'reference',
    defaultColumns: ['reference', 'formType', 'status', 'createdAt'],
    description:
      'Messages from the website. Please treat every message with care: reply in the way the person chose, and check whether it is safe to leave a message.',
    hidden: ({ user }) => !['admin', 'caseworker'].includes((user as any)?.role),
  },
  defaultSort: '-createdAt',
  access: {
    admin: isLoggedIn,
    create: () => false,
    read: submissionHandlers,
    update: submissionHandlers,
    delete: adminOnly,
  },
  fields: [
    {
      name: 'reference',
      type: 'text',
      admin: { readOnly: true, description: 'A short reference, so names never appear in lists.' },
      hooks: {
        beforeChange: [
          ({ value, operation }) =>
            operation === 'create' && !value ? `DT-${Date.now().toString(36).toUpperCase().slice(-6)}` : value,
        ],
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'New', value: 'new' },
        { label: 'In progress', value: 'in-progress' },
        { label: 'Closed', value: 'closed' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'formType',
      type: 'select',
      required: true,
      label: 'Type',
      options: [
        { label: 'Support request', value: 'survivor' },
        { label: 'Volunteer', value: 'volunteer' },
        { label: 'Partner', value: 'partner' },
        { label: 'General enquiry', value: 'general' },
      ],
      admin: { readOnly: true },
    },
    { name: 'name', type: 'text', admin: { readOnly: true } },
    {
      name: 'contactMethod',
      type: 'select',
      label: 'How they want to be reached',
      options: [
        { label: 'WhatsApp', value: 'whatsapp' },
        { label: 'Phone call', value: 'phone' },
        { label: 'Email', value: 'email' },
      ],
      admin: { readOnly: true },
    },
    { name: 'contactValue', type: 'text', label: 'Number or email', admin: { readOnly: true } },
    {
      name: 'safeToLeaveMessage',
      type: 'select',
      label: 'Safe to leave a message?',
      options: [
        { label: 'Yes', value: 'yes' },
        { label: 'No — do not leave a message', value: 'no' },
        { label: 'Only at certain times', value: 'sometimes' },
      ],
      admin: { readOnly: true },
    },
    { name: 'safeTimes', type: 'text', label: 'Safe times', admin: { readOnly: true } },
    { name: 'organisation', type: 'text', admin: { readOnly: true } },
    { name: 'message', type: 'textarea', admin: { readOnly: true } },
    {
      name: 'notes',
      type: 'textarea',
      label: 'Team notes (private)',
      admin: { description: 'Only visible to Admins and Caseworkers.' },
    },
    { name: 'clientToken', type: 'text', unique: true, index: true, admin: { hidden: true } },
  ],
}
