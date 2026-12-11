import type { FormType } from './submissions'

const LABEL: Record<FormType, string> = {
  survivor: 'support request',
  volunteer: 'volunteering',
  partner: 'partnership',
  general: 'general enquiry',
}

/**
 * The email the team receives. It deliberately contains NO content from the message —
 * no name, number or words — only a link to read it behind the portal login.
 */
export function buildNotificationEmail(
  sub: { formType: FormType; id: string | number },
  adminUrl: string,
): { subject: string; text: string } {
  const label = LABEL[sub.formType] ?? 'new'
  return {
    subject: 'New message in the Dear Tamar portal',
    text: [
      `A new ${label} message has arrived in the portal.`,
      '',
      `Open it here (you will need to log in): ${adminUrl}/collections/submissions/${sub.id}`,
      '',
      'For privacy, the message itself is never included in emails.',
    ].join('\n'),
  }
}
