import { p, rt, ul } from '../richText'
import { browsingSafely, privacyBody } from './collections'

const url = (label: string, href: string) => ({ label, type: 'url', url: href })

const CONFIDENTIAL = 'Whatever you share with us stays confidential. You decide what happens next.'

/** Default pages and their sections (spec §6). Copy drawn from the Brand Guideline, written for survivors. */
export const pages = [
  {
    title: 'Home',
    slug: 'home',
    meta: { title: 'Dear Tamar — you are not alone' },
    layout: [
      {
        blockType: 'hero',
        heading: 'You are not alone.',
        subheading:
          'Whatever happened, whenever it happened, you deserve to be heard, believed and supported. Dear Tamar walks with survivors of sexual violence — whoever you are — toward healing and wholeness.',
        showContactOptions: true,
        confidentialityLine: CONFIDENTIAL,
        background: 'lilac',
      },
      {
        blockType: 'steps',
        heading: 'What happens when you reach out',
        intro: 'There is no pressure and no wrong way to start.',
        background: 'white',
        items: [
          { title: 'You reach out, your way', body: 'Message, call or email — whichever feels safest. You can use a nickname and share only what you want to.' },
          { title: 'We listen, and we believe you', body: 'Someone from our team responds with care and confidentiality, and without judgement.' },
          { title: 'We take the next steps together', body: 'Medical care, counselling, legal guidance, or simply someone to talk to — at your pace, for as long as you need.' },
        ],
      },
      {
        blockType: 'pillarsGrid',
        heading: 'How we help',
        intro: 'Sexual violence can affect every part of life, so our support is holistic — body, mind and spirit.',
        background: 'lilac',
      },
      {
        blockType: 'values',
        heading: 'Our approach',
        background: 'white',
        items: [
          { title: 'Trauma-informed', body: 'We go gently, never push, and you stay in control of what you share.' },
          { title: 'Confidential', body: 'What you tell us stays with our support team. Always.' },
          { title: 'For everyone', body: 'We support survivors regardless of gender — women and men, girls and boys.' },
          { title: 'Whole-person', body: 'Physical, emotional, legal and community support, all in one place.' },
        ],
      },
      { blockType: 'quote', text: 'Broken crayons still color.', attribution: 'The belief at the heart of Dear Tamar', background: 'lilac' },
      {
        blockType: 'richText',
        heading: 'Why “Dear Tamar”?',
        background: 'white',
        content: rt(
          p('Our name honours Tamar, a woman in the Bible whose voice was silenced and whose life was left "desolate".'),
          p('We exist to change that ending for every modern-day Tamar — to answer the silence, to help repair what was broken, and to show that what was broken can be made beautiful again.'),
        ),
      },
      {
        blockType: 'ctaBand',
        heading: 'Stand with survivors',
        body: 'Your support helps someone heal — by giving, volunteering, or partnering with us.',
        background: 'navy',
        buttons: [url('Get involved', '/get-involved'), url('About us', '/about')],
      },
    ],
  },
  {
    title: 'About us',
    slug: 'about',
    layout: [
      {
        blockType: 'richText',
        heading: 'Who we are',
        background: 'white',
        content: rt(
          p('Dear Tamar is a holistic, non-governmental organisation supporting survivors of sexual violence, regardless of gender, on their journey toward complete wholeness.'),
          p('Inspired by Isaiah 58:12 — to "build the old waste places" — we see ourselves as a royal bridge over the troubled waters of trauma.'),
          p('Unlike traditional support groups, we respond to the whole aftermath of abuse: medical, psychological, legal and social. No survivor should face these alone.'),
        ),
      },
      {
        blockType: 'richText',
        heading: 'Our vision',
        background: 'lilac',
        content: rt(
          p('A world where every survivor of sexual violence — regardless of gender — is heard, believed, and restored to complete wholeness: body, mind and spirit.'),
          p('A society that rejects silent judgement and stigma, replacing it with compassion, equity and action — where no man, woman or child faces the aftermath of sexual violence alone.'),
        ),
      },
      {
        blockType: 'richText',
        heading: 'Our mission',
        background: 'white',
        content: rt(
          p('To be a royal bridge to restoration for survivors of sexual violence, providing comprehensive, holistic support that addresses every effect of trauma — and the resources needed to heal the physical, mental and legal harm caused by abuse.'),
        ),
      },
      {
        blockType: 'values',
        heading: 'Our values',
        background: 'lilac',
        items: [
          { title: 'Dignity', body: 'We treat every survivor like royalty, recognising their inherent worth.' },
          { title: 'Courage', body: 'We speak the truth in the face of silence.' },
          { title: 'Compassion', body: 'We are a bridge, carrying the weight of support for those on their way to healing.' },
          { title: 'Justice', body: 'We believe in accountability and in pursuing what is right.' },
        ],
      },
      {
        blockType: 'richText',
        heading: 'Our logo: a royal bridge',
        background: 'white',
        content: rt(
          p('The bridge in our logo represents the journey from brokenness to restoration. The line through the circle stands for continuity — every story can continue.'),
          p('Beneath the bridge, three flowing lines of water recall Job 14:7–9: "there is hope of a tree, if it be cut down, that it will sprout again… through the scent of water it will bud."'),
          p('And the butterflies? One in flight for transformation — the journey from pain to healing. One at rest for freedom, and dignity regained.'),
        ),
      },
      { blockType: 'teamGrid', heading: 'Our team', background: 'lilac' },
      {
        blockType: 'ctaBand',
        heading: 'Reach out when you are ready',
        body: 'There is no pressure, and no wrong way to start.',
        background: 'navy',
        buttons: [url('Get support', '/get-support')],
      },
    ],
  },
  {
    title: 'How we help',
    slug: 'how-we-help',
    layout: [
      {
        blockType: 'pillarsGrid',
        heading: 'Support for every part of you',
        intro: 'Sexual violence can leave scars across body, mind and community. Our support covers all of it — and you choose what you need.',
        detailed: true,
        background: 'white',
      },
      {
        blockType: 'ctaBand',
        heading: 'Ready to talk?',
        body: 'Message, call or email. We will listen.',
        background: 'navy',
        buttons: [url('Get support', '/get-support')],
      },
    ],
  },
  {
    title: 'Get support',
    slug: 'get-support',
    layout: [
      {
        blockType: 'hero',
        heading: 'Reaching out takes courage. We’re here.',
        subheading: 'You can talk to us in the way that feels safest. You don’t have to explain everything, and you don’t have to decide anything today.',
        showContactOptions: true,
        confidentialityLine: CONFIDENTIAL,
        background: 'lilac',
      },
      {
        blockType: 'steps',
        heading: 'What to expect',
        background: 'white',
        items: [
          { title: 'A kind reply', body: 'Someone from our team will reply in the way you chose — and only leave a message if you said it is safe.' },
          { title: 'A conversation, not a form', body: 'We will listen and ask what you need. You can stop at any time.' },
          { title: 'Support that fits you', body: 'Together we will find the care that is right for you — medical, emotional, legal, or all three.' },
        ],
      },
      {
        blockType: 'form',
        formType: 'survivor',
        heading: 'Send us a message',
        intro: 'Only our support team will read this.',
        background: 'lilac',
      },
      { blockType: 'faqList', heading: 'Questions you may have', category: 'support', background: 'white' },
      { blockType: 'richText', heading: 'Browsing safely', background: 'lilac', content: browsingSafely },
      {
        blockType: 'emergencyNotice',
        heading: 'If you are in immediate danger',
        body: 'Please call the emergency services now.',
        background: 'white',
      },
    ],
  },
  {
    title: 'Get involved',
    slug: 'get-involved',
    layout: [
      {
        blockType: 'richText',
        heading: 'Stand with survivors',
        background: 'white',
        content: rt(
          p('Every survivor deserves to be believed and supported. Your generosity, time and partnership make that possible.'),
        ),
      },
      { blockType: 'donateDetails', heading: 'Give', background: 'lilac' },
      { blockType: 'form', formType: 'volunteer', heading: 'Volunteer with us', intro: 'Tell us a little about yourself.', background: 'white' },
      {
        blockType: 'richText',
        heading: 'Training for organisations, families and churches',
        background: 'lilac',
        content: rt(
          p('Survivors are too often met with silence or judgement. Our sensitivity training helps communities respond with understanding and care.'),
          ul(['Institutions and workplaces', 'Families and carers', 'Churches and faith communities']),
        ),
      },
      { blockType: 'form', formType: 'partner', heading: 'Partner with us', intro: 'For organisations, churches and institutions.', background: 'white' },
      { blockType: 'faqList', heading: 'Questions about getting involved', category: 'involved', background: 'lilac' },
    ],
  },
  {
    title: 'Contact',
    slug: 'contact',
    layout: [
      {
        blockType: 'contactOptions',
        heading: 'Talk to us',
        intro: 'Choose whatever feels easiest. If you need support, our Get support page explains what to expect.',
        showHours: true,
        background: 'white',
      },
      { blockType: 'form', formType: 'general', heading: 'Send us a message', background: 'lilac' },
      { blockType: 'emergencyNotice', heading: 'If you are in immediate danger', background: 'white' },
    ],
  },
  {
    title: 'Privacy',
    slug: 'privacy',
    layout: [{ blockType: 'richText', heading: 'How we look after your information', background: 'white', content: privacyBody }],
  },
] as const

export const NAV = [
  ['About', 'about'],
  ['How we help', 'how-we-help'],
  ['Get support', 'get-support'],
  ['Get involved', 'get-involved'],
  ['News', '/news'],
  ['Contact', 'contact'],
] as const
