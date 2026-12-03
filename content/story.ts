/**
 * Our Story — set like a small book: our story in chapters, in the order it
 * happened, then a last word to you. The chapters and their order come from
 * the names of the photographs we sent.
 *
 * Each chapter is a stretch of the page with its number on the rail beside
 * it. `photos` lists the chapter's pictures by their names in
 * content/photos.ts (`album`): the first is the main one and is set larger.
 * Captions for single pictures are there too. TypeScript catches a
 * misspelled name.
 *
 * Everything else is optional, and shows only when you fill it in:
 *
 *   date: "2024"
 *     a date or a year on the rail above the chapter's number. Five have
 *     theirs: we started dating on October 7, 2023, Vermont was December 9,
 *     2023, Hawaiʻi January 25, 2024, Bali and Thailand June 8, 2024, and
 *     the proposal was on July 8, 2026.
 *
 *   text: "…"
 *     a few lines of the story, set with a drop cap.
 *
 *   voices: [
 *     { by: "A", text: "…" },
 *     { by: "M", text: "…" },
 *   ]
 *     each of us on the chapter in our own words, word for word as written,
 *     in the order given: two notes taped to the page, "A" for Alan and "M"
 *     for Michelle. The first five chapters have theirs.
 *
 *   notes: [
 *     { by: "M", text: "He was forty minutes late." },
 *     { by: "A", text: "Thirty-five." },
 *   ]
 *     asides in the margin, initialled, one voice each. Keep them short.
 *
 * TODO: our words for the chapters after Bali and Thailand. (A chapter with
 * "TODO" in its date or text is never shown.)
 */

import type { AlbumKey, PhotoKey } from "./photos";

export type StoryNote = { by: "A" | "M"; text: string };
/** One of us on a chapter, in our own words: "A" for Alan, "M" for Michelle. */
export type StoryVoice = { by: "A" | "M"; text: string };
export type StoryMoment = {
  title: string;
  /** Optional: a short name for the chapter in the "Chapters" row; the title otherwise. */
  short?: string;
  date?: string;
  text?: string;
  /** The chapter's pictures, by name in content/photos.ts (`album`). The first is the main one. */
  photos?: AlbumKey[];
  /** A single picture from the main manifest instead, with an optional caption. */
  photo?: PhotoKey;
  caption?: string;
  notes?: StoryNote[];
  /** Optional: more photographs shown small, in a row after the main ones. */
  small?: AlbumKey[];
  /** Optional: each of us in our own words, as written, in the order given: two note blocks. */
  voices?: StoryVoice[];
};

export const story: StoryMoment[] = [
  { date: "October 7, 2023", title: "Where it started: the OU trip", short: "The OU trip", photos: ["ou-trip"], small: ["ou-cooler-field", "ou-cooler-totoro", "ou-cooler-lid"],
    voices: [
      { by: "A", text: "This trip was our first big event together since our first date. Michelle painted me this incredible cooler that had a lot of my life and personality in it, and I could tell how much effort she had put in. In that moment, I think it was a done deal." },
      { by: "M", text: "Alan asked me to go to OU weekend with him after one month of seeing each other; I had a lot of fun researching Alan to surprise him with the cooler, and was super excited for this since I had missed out during college. He asked me to be his girlfriend right before UT lost the game!" },
    ] },
  { date: "December 9, 2023", title: "Vermont", photos: ["vermont", "vermont-friends"],
    voices: [
      { by: "A", text: "Our relationship has been amazing from the start. Even though we had only been going out for 2 months at this point, I was ready to take a bet on her and bring her on a boys’ ski trip. I had a great time watching Michelle struggle down the mountain. We also had a fantastic night out in Montreal (not pictured)." },
      { by: "M", text: "I was thrown off when Alan asked me to come on a trip with his friends when we had just started dating. I thought it was a little crazy - but it ended up being such a great time, and I enjoyed hanging out and making memories with his friends." },
    ] },
  { date: "January 25, 2024", title: "Hawaiʻi", photos: ["hawaii", "hawaii-lighthouse", "hawaii-beach"],
    voices: [
      { by: "M", text: "Hawaii has always had a special place in my heart, so I immediately knew I wanted to share it with Alan. We did some crazy things like shark diving, hiking Diamond Head, and beach hopping. In the end, this was the trip that set the tone for our relationship, and I knew we’d get married here one day." },
      { by: "A", text: "It was pretty easy for me to skip class when Michelle suggested we go to Hawaii together. We were pretty spontaneous back then, and this ended up being the best decision I’ve ever made in my life (besides asking her to marry me). This is the trip where I fell in love with Michelle." },
    ] },
  { title: "Yosemite", photos: ["yosemite", "yosemite-friends"],
    voices: [
      { by: "M", text: "When my friends wanted to go on a trip to Yosemite, I thought it would be a great opportunity for Alan to meet my best friends. It was awesome to reconnect with nature, and spend quality time with the people I care about!" },
      { by: "A", text: "I’m always a little embarrassed when I think about this trip, because I grew out my hair for 3 months. Despite that, I got along well with Michelle’s friends, and had fun getting to know them better." },
    ] },
  { date: "June 8, 2024", title: "Bali and Thailand", photos: ["bali", "thailand"],
    voices: [
      { by: "A", text: "After graduating, I went on a month-long trip around Asia with my best friends. I ended up missing Michelle so much, I decided to fly her out to meet me in Thailand then Bali (thanks Bitcoin!). The 2 weeks we spent in Asia were life changing - one for the better, the other for the worst." },
      { by: "M", text: "The first week after Alan flew me out to Bangkok was incredible. We immersed ourselves in everything Thailand had to offer - boat rides, stunning temples, gorgeous beaches. Then, we were immersed in another trademark experience of Southeast Asia… food poisoning. We spent days shaking on the toilet and in each other’s arms, and came out stronger (and lighter)." },
    ] },
  { title: "Our first New York trip, while we were long-distance", short: "New York", photos: ["new-york-1", "new-york-2"] },
  { title: "Disney", photos: ["disney-1", "disney-2", "disney-3"] },
  { title: "Iceland", photos: ["iceland"] },
  { title: "Japan", photos: ["osaka-aquarium", "japan"] },
  { title: "Moving in together", short: "Moving in", photos: ["moving-in"] },
  { title: "Our two-year anniversary trip", short: "Two years", photos: ["anniversary-1", "anniversary-2"] },
  { title: "Our first Christmas at home", short: "First Christmas", photos: ["first-christmas"] },
  { title: "Guatemala", photos: ["acatenango", "guatemala"] },
  { date: "July 8, 2026", title: "Kauaʻi: the proposal", short: "Kauaʻi", photos: ["proposal", "kauai", "ring"] },
  {
    date: "Next chapter",
    title: "Oʻahu",
    text: "We will begin married life surrounded by the mountains, the water, and all of you.",
    photo: "story4",
  },
];

/** The words around the chapters. {date} is filled in for you. */
export const storyPage = {
  tab: "Our story",
  /** The banner says only this. */
  title: "Our Story",
  notesLabel: "Notes in the margin",
  who: { A: "Alan", M: "Michelle" },
  closingLabel: "Closing",
  closingMarker: "And now",
  edition: "First edition, {date}.",
};

/** The last words on the page. */
export const storyClosing = {
  thanks: "Which brings us to a lawn at the foot of the Koʻolau, and to you. Thank you for coming this far with us.",
  /** The small print under the logo, as at the back of a book. The date is added for you. */
  colophon: "Set in Cormorant Garamond and Lora.",
};
