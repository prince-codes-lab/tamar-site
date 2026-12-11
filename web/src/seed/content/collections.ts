import { p, rt, ul } from '../richText'

/** The four pillars (Brand Guideline §1.4), rewritten for survivors. */
export const pillars = [
  {
    name: 'Physical wholeness & medical advocacy',
    icon: 'heart',
    order: 1,
    summary: 'Caring for your body after sexual violence — now and in the longer term — with dignity and without judgement.',
    description: rt(
      p('Sexual violence can leave physical effects that are hard to face alone. We help you get the medical care you need, and we can go with you.'),
      p('Everything happens at your pace and with your consent. You decide what care you want.'),
    ),
    offers: [
      'Help to access testing and treatment for STIs',
      'Reproductive health support',
      'Support with pregnancy and difficult decisions',
      'Connection with trusted, specialist medical practitioners',
    ],
  },
  {
    name: 'Mental & emotional restoration',
    icon: 'mind',
    order: 2,
    summary: 'Space to be heard and to heal — with trauma-informed counselling, support groups and, if you wish, spiritual care.',
    description: rt(
      p('What happened to you was not your fault. Healing is not a straight line, and there is no right way to feel.'),
      p('Our counselling is trauma-informed: we go gently, we never push, and you stay in control of what you share.'),
    ),
    offers: [
      'Trauma-informed professional counselling and therapy',
      'Support groups, so you never have to feel alone',
      'Spiritual guidance for those who would like it',
    ],
  },
  {
    name: 'Legal & justice advocacy',
    icon: 'scales',
    order: 3,
    summary: 'Clear guidance and steady support if you choose to seek justice — you are never pressured to report.',
    description: rt(
      p('If you decide to take legal steps, you should not have to navigate the system alone. We explain your options in plain words and support you through each stage.'),
      p('Choosing not to report is also a valid choice. Our support does not depend on it.'),
    ),
    offers: [
      'Legal guidance and resources',
      'Support through reporting and court processes, if you choose them',
      'Advocacy for laws that better protect survivors and hold perpetrators to account',
    ],
  },
  {
    name: 'Societal rebuilding',
    icon: 'community',
    order: 4,
    summary: 'Changing the silence and judgement survivors face, so communities believe and support them.',
    description: rt(
      p('Too often, survivors face "silent judgement" from the people around them. We work with communities so that survivors are met with compassion instead.'),
    ),
    offers: [
      'Community education to end stigma',
      'Sensitivity training for institutions, families and churches',
    ],
  },
] as const

export const faqs = [
  {
    category: 'support',
    order: 1,
    question: 'Do I have to report to the police?',
    answer: rt(
      p('No. You never have to report to receive our support. If you would like to explore legal options, we can explain them and walk with you — but the choice is always yours.'),
    ),
  },
  {
    category: 'support',
    order: 2,
    question: 'Is this only for women?',
    answer: rt(
      p('No. Dear Tamar supports survivors regardless of gender — women and men, girls and boys. We understand that men and boys often face particular stigma, and you are just as welcome here.'),
    ),
  },
  {
    category: 'support',
    order: 3,
    question: 'Will anyone find out that I contacted you?',
    answer: rt(
      p('What you share with us is confidential. When you contact us you can tell us whether it is safe for us to leave a message, and we will respect that.'),
      p('If you are worried someone may check your phone or computer, see "Browsing safely" on this page, and remember the "Leave this site" button.'),
    ),
  },
  {
    category: 'support',
    order: 4,
    question: 'What if it happened a long time ago?',
    answer: rt(p('It is never too late to reach out. Whether it happened last week or many years ago, your experience matters and you deserve support.')),
  },
  {
    category: 'support',
    order: 5,
    question: 'Do I have to talk about what happened?',
    answer: rt(p('No. You can share as much or as little as you want. Some people start simply by saying "I need to talk to someone". That is enough.')),
  },
  {
    category: 'support',
    order: 6,
    question: 'Does it cost anything?',
    answer: rt(p('[PLACEHOLDER] Please confirm with the Dear Tamar team how costs are handled before publishing this answer.')),
  },
  {
    category: 'involved',
    order: 1,
    question: 'Can I volunteer if I am not a counsellor?',
    answer: rt(p('Yes. There are many ways to help — from events and outreach to administration and community education. Tell us a little about yourself using the volunteer form and we will be in touch.')),
  },
  {
    category: 'involved',
    order: 2,
    question: 'Do you offer training for churches and organisations?',
    answer: rt(p('Yes. We offer sensitivity training for institutions, families and churches, so that survivors are met with understanding rather than judgement. Use the partner form to start a conversation.')),
  },
  {
    category: 'general',
    order: 1,
    question: 'Is Dear Tamar a religious organisation?',
    answer: rt(
      p('Our name and values are inspired by the story of Tamar in the Bible, and we offer spiritual guidance to anyone who would like it. Our support is for everyone, whatever your faith — or none.'),
    ),
  },
] as const

export const posts = [
  {
    title: 'A letter to every Tamar',
    excerpt: 'Why our organisation carries the name of a woman whose story was left unfinished — and why yours does not have to be.',
    contentNote: 'mentions sexual violence in general terms',
    publishedDate: '2026-12-01T09:00:00.000Z',
    body: rt(
      p('In the Bible, Tamar was harmed and then silenced. Her story ends with the word "desolate".'),
      p('We exist to change that ending. To every survivor reading this: you are not defined by what was done to you. You are worthy of care, of justice, and of a future that is wholly your own.'),
      p('Broken crayons still color. The story continues.'),
      p('— The Dear Tamar team'),
    ),
  },
  {
    title: 'Welcome to our new website',
    excerpt: 'A calmer, simpler place to find support, learn about our work, and get involved.',
    publishedDate: '2026-12-10T09:00:00.000Z',
    body: rt(
      p('We built this website with survivors in mind: calm, clear, and private. You can reach us by WhatsApp, phone or email, and you can leave the site at any moment using the button in the corner.'),
      p('If you would like to support our work, visit Get involved.'),
    ),
  },
] as const

export const team = [] as const

export const privacyBody = rt(
  p('[PLACEHOLDER] This privacy notice should be reviewed by the Dear Tamar team (and, ideally, a legal adviser) before launch.'),
  p('**What we collect.** When you send us a message, we keep only what you choose to give us: a name or nickname, how to reach you, whether it is safe to leave a message, and your message.'),
  p('**Who can see it.** Only members of our support team can read messages. Messages are never included in emails, and we never sell or share your information.'),
  p('**No tracking.** This website does not use advertising trackers, social media pixels or third-party analytics.'),
  p('**Your choices.** You can ask us to see or delete the information we hold about you at any time by contacting us.'),
)

export const browsingSafely = rt(
  p('If you are worried that someone may see what you have been looking at:'),
  ul([
    'Use a private or incognito window — it does not keep your history.',
    'Use the "Leave this site" button, or press Esc twice, to leave quickly.',
    'Clear your browsing history afterwards, or delete just the pages from this site.',
    'If you can, use a device that only you have access to.',
  ]),
)
