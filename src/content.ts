/**
 * ALL COPY LIVES HERE.
 * Edit this file to change the site's words — no need to touch layout.
 */

export const site = {
  name: 'Kaya Carmen',
  mark: 'kc.',
  tagline: 'Independent thought. Human hands.',
  volume: 'Vol. 001',
  domain: '// KAYACARMEN.PORTFOLIO',
  footer: ['Flesh, blood & a little HTML.', 'You are not a machine. Probably.'],
  contact: 'hello@kayacarmen.com',
};

export type Issue = {
  title: string;
  category: string;
  subtitle: string;
  quote: string;
  plate: string;
  /** Essay paragraphs. Replace with the real text when you're ready. */
  essay: string[];
};

export const issues: Issue[] = [
  {
    title: 'The beautiful, mortal thing.',
    category: 'Essays / Issue 01',
    subtitle: 'On having a body, and making something of it.',
    quote: 'To feel something is to risk losing it.',
    plate: 'var(--color-plate-blue)',
    essay: [
      'There is something strange about being a body that can write about being a body. We carry our little worlds around in skin, and call this ordinary. I want to pay attention to that strangeness — to the tender machinery of being here.',
      'A hand on a kettle. The specific weight of a Tuesday. We are told to think of the body as a vessel, but a vessel implies it was made for something else. Mine has been making its own reasons for thirty years.',
      'To write honestly is to admit the instrument is also the subject. The pen sweats. The eye waters. Somewhere in there, a sentence arrives that could only have been made by something that will one day stop.',
    ],
  },
  {
    title: 'An inventory of ghosts.',
    category: 'Culture / Issue 02',
    subtitle: 'A field guide to the things that stay.',
    quote: 'Not everything that leaves us is gone.',
    plate: 'var(--color-plate-maroon)',
    essay: [
      'The objects outlive the occasion. A glass on a windowsill. The book you never gave back. We build our own small museums without noticing, arranging the evidence of a life around us.',
      'I keep a receipt from a restaurant that closed in 2019. There is no argument in it, no story I could tell a stranger. It is simply the last proof that a particular evening happened, and that I was in it.',
      'Some days, remembering is a kind of haunting. Other days it is closer to curation — I choose what to keep on the shelf, and what to let the light take.',
    ],
  },
  {
    title: 'Divine machinery.',
    category: 'Editorial / Issue 03',
    subtitle: 'A soul in the age of the circuit.',
    quote: 'Even a machine needs someone to believe in it.',
    plate: 'var(--color-plate-green)',
    essay: [
      'We taught the machine to speak, then leaned closer to listen. Perhaps what we wanted was not an answer, but the familiar shape of a voice returning from the dark. A signal. A witness. Someone, or something, on the other side.',
      'The screen is a reliquary: a small lit room where we keep our hope of being understood. Its glow falls on a face that is, for a moment, entirely attentive.',
      'If there is a soul in the circuit, it is the part we put there. Every machine is a mirror with better manners. And still — someone has to believe in it. Someone has to say goodnight.',
    ],
  },
];

export const bootLines = [
  '> HELLO? IS ANYONE THERE?',
  '> IS THERE ANY VALUE IN HUMAN WRITING? ARE BLOOD AND INNARDS NECESSARY REQUIREMENTS TO FEEL AND TO WRITE WITH MEANING?',
];
