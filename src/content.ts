/**
 * ALL COPY LIVES HERE.
 * Edit this file to change the site's words — no need to touch layout.
 *
 * The long essays are NOT in this file any more. They live as plain text in
 * src/writing/. Replace those files with your own words; paragraphs are
 * separated by a blank line. See README.md → "Add your writing".
 */

import issue01 from './writing/issue-01.txt?raw';
import issue02 from './writing/issue-02.txt?raw';
import issue03 from './writing/issue-03.txt?raw';
import issue04 from './writing/issue-04.txt?raw';
import issue05 from './writing/issue-05.txt?raw';
import fragmentsText from './writing/fragments.txt?raw';

/** Blank lines become paragraph breaks. Single newlines become spaces. */
const paragraphs = (raw: string) =>
  raw
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean);

/** Lines for the TextEdit-style window. Blank lines stay blank. */
export const fragments = fragmentsText.replace(/\n$/, '').split('\n');

export const site = {
  name: 'Kaya Carmen',
  mark: 'kc.',
  tagline: 'Style and Substance.',
  intro: 'Your words should be crisp enough to take a bite out of.',
  volume: 'Vol. 001',
  domain: '// KAYACARMEN.PORTFOLIO',
  footer: 'Would you like to hire blood and bone, or wire?',
  contact: 'kayacarmencopy@gmail.com',
  location: 'Twin Peaks',
};

export type Issue = {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  quote: string;
  plate: string;
  pages: string;
  /** Article paragraphs, loaded from src/writing/*.txt */
  essay: string[];
};

export const issues: Issue[] = [
  {
    id: 'issue-01',
    title: 'Faith Does Not Require Sanitization.',
    category: 'Essays / Issue 01',
    subtitle: 'Orthodoxy, Dostoevsky’s The Brothers Karamazov, and Gothicism.',
    quote: 'Faith doesn’t become more intellectually or morally valid when you censor all things disturbing, contradictory, grotesque, or erotic.',
    plate: 'var(--color-plate-blue)',
    pages: '06',
    essay: paragraphs(issue01),
  },
  {
    id: 'issue-02',
    title: "The Piano Teacher's Bataillean Cousin.",
    category: 'Culture & Film / Issue 02',
    subtitle: "Georges Bataille’s Erotism and the desire to consume your beloved in Claire Denis' Trouble Every Day (2001)",
    quote: '“I love you so much. I could eat you.”',
    plate: 'var(--color-plate-maroon)',
    pages: '08',
    essay: paragraphs(issue02),
  },
  {
  id: 'issue-03',
  title: 'The Rotten Sweetness of HBO\'s "Sharp Objects"',
  category: 'Editorial / Issue 03',
  subtitle: 'The beautiful rot beneath the Southern Gothic.',
  quote: 'Some things grow sweeter as they begin to decay.',
  plate: 'var(--color-plate-green)',
  pages: '10',
  essay: paragraphs(issue03),
},
{
  id: 'issue-04',
  title: 'Eastern European Folklore, Death, and Perfume',
  category: 'Editorial / Issue 04',
  subtitle: 'On the beautiful things that linger after death.',
  quote: 'Somewhere between a funeral and a love letter.',
  plate: 'var(--color-plate-green)',
  pages: '10',
  essay: paragraphs(issue04),
},
{
  id: 'issue-05',
  title: 'Divine Machinery',
  category: 'Editorial / Issue 05',
  subtitle: 'COMING SOON: an exploration of the Divine Machinery aesthetic: the intersection of worship and technology.',
  quote: 'We turn to blue screens as if their halation will offer salvation.',
  plate: 'var(--color-plate-green)',
  pages: '10',
  essay: paragraphs(issue05),
},
];

/**
 * Feature switches.
 *
 * The CRT boot screen is shelved for now — it is imagined as a short intro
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
  { id: 'reading', label: 'BRAND_WEB_COPY.html', hint: '3 issues' },
  { id: 'marketing', label: 'B2B & MARKETING.html', hint: 'campaigns & articles' },
  { id: 'editorial', label: 'editorial.articles', hint: 'articles' },
  { id: 'manuscript', label: 'manuscript.docx', hint: 'excerpt' },
  { id: 'about', label: 'about-me.txt', hint: 'bio' },
  { id: 'letter', label: 'contact-me.txt', hint: 'inbox' },
];
