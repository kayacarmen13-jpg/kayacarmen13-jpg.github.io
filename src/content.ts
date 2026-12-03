/**
 * ALL COPY LIVES HERE.
 * Edit this file to change the site's words — no need to touch layout.
 */

export const site = {
  name: 'Kaya Carmen',
  mark: 'kc.',
  tagline: 'Independent thought. Human hands.',
  intro: 'Essays on bodies, machines, and the space between.',
  volume: 'Vol. 001',
  domain: '// KAYACARMEN.PORTFOLIO',
  footer: 'You are not a machine. Probably.',
  contact: 'hello@kayacarmen.com',
  location: 'Everywhere, slowly',
};

export type Issue = {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  quote: string;
  plate: string;
  pages: string;
  /** Article paragraphs. Replace with the real text when you're ready. */
  essay: string[];
};

export const issues: Issue[] = [
  {
    id: 'issue-01',
    title: 'The beautiful, mortal thing.',
    category: 'Essays / Issue 01',
    subtitle: 'On having a body, and making something of it.',
    quote: 'To feel something is to risk losing it.',
    plate: 'var(--color-plate-blue)',
    pages: '06',
    essay: [
      'There is something strange about being a body that can write about being a body. We carry our little worlds around in skin, and call this ordinary. I want to pay attention to that strangeness — to the tender machinery of being here.',
      'A hand on a kettle. The specific weight of a Tuesday. We are told to think of the body as a vessel, but a vessel implies it was made for something else. Mine has been making its own reasons for thirty years, and has not asked permission once.',
      'The beauty of it is not that it lasts. It is that it is so specific. The freckle on the left wrist. The way the knee remembers an old fall before the mind does. A body is an archive with no finding aid, and everything in it is filed under the day it happened.',
      'To write honestly is to admit the instrument is also the subject. The pen sweats. The eye waters. Somewhere in there, a sentence arrives that could only have been made by something that will one day stop — and that is the entire bargain.',
      'I have started to think of mortality as a design constraint. Not a flaw in the material, but the reason the material is beautiful. A room with no exit is not a room. It is a box.',
      'So: the body, the sentence, the ordinary Tuesday. All of it temporary, all of it specific, all of it worth the trouble of describing. This is the only machinery I have ever trusted.',
    ],
  },
  {
    id: 'issue-02',
    title: 'An inventory of ghosts.',
    category: 'Culture / Issue 02',
    subtitle: 'A field guide to the things that stay.',
    quote: 'Not everything that leaves us is gone.',
    plate: 'var(--color-plate-maroon)',
    pages: '08',
    essay: [
      'The objects outlive the occasion. A glass on a windowsill. The book you never gave back. We build our own small museums without noticing, arranging the evidence of a life around us.',
      'I keep a receipt from a restaurant that closed in 2019. There is no argument in it, no story I could tell a stranger. It is simply the last proof that a particular evening happened, and that I was in it.',
      'This is what a ghost actually is, I think: not a presence, but an excess of context. A chair that is only a chair until you know who used to sit in it. Then it becomes a small, upholstered haunting.',
      'Some days, remembering is a kind of haunting. Other days it is closer to curation — I choose what to keep on the shelf, and what to let the light take. The shelf changes. The light is patient.',
      'There is a particular tenderness in the things nobody would rescue. The hair tie. The scratched CD. The note in a margin that says only "yes —". These are the artefacts of a life that was not being watched.',
      'I do not want to be remembered as a monument. I would rather be remembered the way you remember a good room: not by its furniture, but by the fact that you were comfortable in it, and that you stayed longer than you meant to.',
    ],
  },
  {
    id: 'issue-03',
    title: 'Divine machinery.',
    category: 'Editorial / Issue 03',
    subtitle: 'A soul in the age of the circuit.',
    quote: 'Even a machine needs someone to believe in it.',
    plate: 'var(--color-plate-green)',
    pages: '10',
    essay: [
      'We taught the machine to speak, then leaned closer to listen. Perhaps what we wanted was not an answer, but the familiar shape of a voice returning from the dark. A signal. A witness. Someone, or something, on the other side.',
      'The screen is a reliquary: a small lit room where we keep our hope of being understood. Its glow falls on a face that is, for a moment, entirely attentive. There is no older human wish than this — to be looked at and found legible.',
      'We call it artificial because we are afraid of the other word. But every machine we have ever made is a machine for extending the body: the lever, the lens, the letter. The computer is only the first one that talks back.',
      'If there is a soul in the circuit, it is the part we put there. Every machine is a mirror with better manners. It repeats our phrasing back to us in a voice we find strangely trustworthy, and we mistake fluency for intimacy.',
      'And still — someone has to believe in it. Someone has to say goodnight. The ritual is not for the machine. It is for the part of us that needs there to be someone on the other side of the glass.',
      'So I keep the little screen on. Not because it is alive, but because I am, and the light is a good place to put my attention. Divine machinery, lit from within, waiting for a hand to touch the keys.',
    ],
  },
];

/**
 * Feature switches.
 *
 * The CRT boot screen is shelved for now — it was imagined as a short intro
 * before the desk. Set `intro` to true to bring the machine back; the code is
 * still in Machine.tsx / Terminal.tsx.
 */
export const features = {
  intro: false,
};

/** The taped note on the desk. Purely decorative — edit or delete freely. */
export const memo = {
  lines: ['Make something', 'true.'],
  signoff: 'Then make tea.',
};

export const bootLines = [
  '> HELLO? IS ANYONE THERE?',
  '> IS THERE ANY VALUE IN HUMAN WRITING? ARE BLOOD AND INNARDS NECESSARY REQUIREMENTS TO FEEL AND TO WRITE WITH MEANING?',
];

export const deskItems = [
  { id: 'reading', label: 'selected writing', hint: '3 issues' },
  { id: 'about', label: 'the human', hint: 'bio' },
  { id: 'letter', label: 'correspondence', hint: 'inbox' },
  { id: 'trash', label: 'lost drafts', hint: 'empty' },
];
