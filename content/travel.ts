/**
 * TRAVEL — getting here, where to stay, getting around, and going home.
 * Exploring the island (beaches, food, the water) is on The island page,
 * in content/island.ts.
 *
 * Every fact on this page was researched and then checked a second time
 * against primary sources (the State, the City and County of Honolulu, Kualoa
 * Ranch, the hotels themselves) in late 2026. That is not the same as being
 * current when the invitations go out: each claim that can change is marked
 * VERIFY below, with the place to check it. Search this folder for VERIFY to
 * see them all, and keep the same standard when adding anything.
 */

import type { PointKey } from "@/lib/island";
import type { Passage as PassageItem } from "./island";
import { site } from "./site";

export type Stay = {
  /** Only Waikīkī now: the one place we recommend. */
  id: "waikiki";
  title: string;
  /** Where it is, for the little locator map on the card (lib/island.ts). */
  at: PointKey;
  /** Minutes to the gardens without traffic, shown large on the card. */
  minutes: string;
  text: string;
  /** The one place we recommend; its card says so. */
  recommended?: boolean;
};

/** A place on the drawn coast. The drawing itself (pins, positions) is in components/CoastMap.tsx. */
export type MapPlace = {
  name: string;
  kind: string;
  blurb: string;
};

export const travel = {
 /** The banner and the chapter names. */
 page: {
  tab: "Logistics",
  kicker: "Getting here and around",
  title: "Logistics",
  intro:
   "Come for the week if you can. Here is the honest version of getting here, where to stay, and getting around.",
  chapters: {
   coast: "Where everything is",
   gettingThere: "Getting there",
   stay: "Where to stay",
   weather: "Weather",
  },
  /** Under the big number on each place to stay. */
  minutesUnit: "minutes to the gardens",
  /** The small label on the place we recommend. */
  recommended: "Where we recommend",
  print: "Print a copy for the glovebox",
 },

 /** Our recommendation, at the very top of the page: four short points, set two by two. */
 twoMinute: {
  title: "Our recommendation",
  /** Its stop in the "In this guide" row. */
  short: "Our recommendation",
  items: [
   "Arrive any time from the weekend before.",
   "Fly home any time after the ceremony on Friday, October 6.",
   "Stay in Waikīkī: it has the most rooms and restaurants, and the wedding-day shuttle leaves from there.",
   "Take the shuttle on the wedding day: it picks up in Waikīkī at 2:30 PM and takes about an hour to reach the venue.",
  ],
 },

 /**
  * Getting there, in the order a guest meets it: before the flight, landing,
  * driving on the island, the wedding day, and the flight home. Each group is
  * a small heading on the page with its notes under it.
  * TODO: where the shuttle stops in Waikīkī.
  */
 journey: [
  {
   id: "before-you-fly",
   title: "Before you fly",
   items: [
    {
     id: "make-a-week",
     title: "Make a week of it",
     text: "We hope you will treat this as a vacation, not only a wedding. If you can, arrive any time from the weekend before (Saturday, September 30 or Sunday, October 1), and fly home any time after the ceremony on Friday, October 6. To thank you for coming, we will organize a few things to do together, a turtle snorkel among them, and leave plenty of time to enjoy Hawaiʻi your own way.",
    },
    {
     // VERIFY before invitations: REAL ID enforcement, children under 18, the ID-verification fee ($45) and its ten days. Source: tsa.gov (REAL ID; "Acceptable identification at the checkpoint"; TSA ConfirmID).
     id: "right-id",
     title: "Bring the right ID",
     text: "Every adult needs a REAL ID–compliant license, a passport or another ID on TSA’s list to board; TSA has enforced this since May 2025. TSA does not ask children under 18 for ID on domestic flights, though your airline may have its own rules. If your ID is not accepted, TSA can try to confirm who you are for a fee ($45 when we checked in 2026), good for ten days from your travel date, but it is not guaranteed. Please check yours now, while there is plenty of time.",
    },
    {
     // VERIFY before invitations: Akamai Arrival name, five-day window, one form per household. Source: Hawaiʻi Department of Agriculture, hdoa.hawaii.gov (Plant Quarantine, Akamai Arrival).
     title: "The agriculture form, now on your phone",
     text: "Hawaiʻi asks everyone flying in from the mainland to declare any fresh fruit, vegetables, plants, seeds or animals they carry. The form is digital now, called Akamai Arrival, on every domestic flight. Fill it out up to five days before you fly, or on the plane if you have Wi-Fi, and send it even if you have nothing to declare. One adult can file for a household that shares an address and a place to stay.",
    },
   ],
  },
  {
   id: "when-you-land",
   title: "When you land",
   items: [
    {
     // VERIFY before invitations: the consolidated rental car facility and walking access from Terminal 2. Source: airports.hawaii.gov/hnl (Rental cars).
     title: "Land, then collect the car",
     text: "You will fly into Honolulu (HNL). The airport’s ten rental companies share one building: a short walk from most of Terminal 2’s baggage claim, and a shuttle ride from everywhere else. A car is the easiest way to get around during the week. On the wedding day, if you are staying in Waikīkī, the shuttle means you can leave it parked.",
    },
    {
     id: "island-time",
     title: "Island time, quite literally",
     text: "Hawaiʻi never changes its clocks. In early October the mainland is still on daylight time, so Kualoa runs three hours behind the West Coast and six behind the East. Flying west is the gentle direction: your body catches up by about an hour and a half a day. Spend your first afternoon outside in real daylight, keep naps short, drink plenty of water, and stay up until a local bedtime. If you wake before dawn anyway, take it as an invitation: on the windward side the sun comes up out of the sea at about 6:24.",
    },
   ],
  },
  {
   id: "driving",
   title: "Driving on Oʻahu",
   items: [
    {
     title: "How people drive here",
     text: "Outside town the roads are mostly one lane each way and rarely faster than thirty-five. Let people in, wave a car or two out of a side street, and go easy on the horn: nobody here uses it much.",
    },
    {
     // VERIFY before invitations: the hands-free phone law and the child-seat law (ages, height). Source: Hawaiʻi DOT, hidot.hawaii.gov (Highway Safety: distracted driving; child passenger safety), HRS §291C-137 and §291-11.5.
     id: "car-seats",
     title: "Two rules worth knowing",
     text: "In Hawaiʻi a driver may not hold a phone at all, even at a red light. Children under ten ride in a car seat or booster unless they are at least seven and taller than four feet nine, and babies under two ride rear-facing. If little ones are coming, please bring their seats or reserve them with the car.",
    },
    {
     // VERIFY before invitations: GoAkamai still runs live traffic cameras (Hawaiʻi DOT). Source: goakamai.org.
     id: "traffic",
     title: "Check the traffic before you go",
     text: "The state’s Department of Transportation runs a traffic site called GoAkamai (akamai is Hawaiian for smart), with live cameras all over Oʻahu, including the highways over the mountains. It is worth a look before any drive across the island.",
     link: { href: "https://goakamai.org", label: "GoAkamai live traffic" },
    },
   ],
  },
  {
   id: "wedding-day",
   title: "The wedding day",
   items: [
    {
     id: "shuttle",
     title: "The wedding-day shuttle",
     text: "We have booked a shuttle with room for 65 guests between Waikīkī and Kualoa Ranch on the wedding day, so nobody needs to drive to the wedding, or home from it. It picks guests up in Waikīkī at 2:30 PM and takes about an hour to reach the venue. Where it stops is to come.",
    },
    {
     // VERIFY before invitations: the route Kualoa Ranch recommends from Waikīkī (kualoa.com, Directions), and parking at the gardens (three tiers, about 80 cars; Kualoa Ranch's Palikū Gardens venue sheet, or ask the ranch).
     id: "the-drive",
     title: "If you drive: the way to the ranch",
     text: "Kualoa Ranch suggests this way from Waikīkī: the Likelike Highway up through the Wilson Tunnel and down into Kāneʻohe, then north on Kahekili Highway. At the Hygienic Store in Kahaluʻu, Kahekili Highway becomes Kamehameha Highway and the coast opens up. About ten minutes on, the road rounds the point past Mokoliʻi, the little island offshore, and the ranch is on your left. Parking at the gardens is in three tiers, with room for about 80 cars between them, so please take the shuttle or share a car. We will send the exact turn, and where to park, closer to the day.",
    },
    {
     id: "wedding-afternoon",
     title: "Leave early",
     text: "If you are driving yourself, leave more time than your map suggests. For the island, our wedding day is an ordinary Friday: schools are in session, and the afternoon traffic over the mountains flows toward the windward side, the same way you will be going. Along this coast there is one road and little way around a slow stretch. The shuttle leaves Waikīkī at 2:30 PM, and that is a good time to set out if you are driving too.",
    },
    {
     // VERIFY before invitations: the ranch's music curfew (ten o'clock) and the last Route 60 bus. Sources: Kualoa Ranch event rules; thebus.org (Route 60 timetable).
     id: "getting-home",
     title: "Getting home from the reception",
     text: "The shuttle will bring you back to Waikīkī. If you drive instead, please settle your way home before you come: a designated driver or a shared car is safest. The ranch asks that music end by ten. Rideshare cars are few out here at night, and even one reserved ahead is not guaranteed to arrive. When we checked in 2026, the last town-bound bus on Route 60 passed Kualoa a little after eleven; it is a long ride to Ala Moana, with a transfer for Waikīkī.",
    },
   ],
  },
  {
   id: "going-home",
   title: "Going home",
   items: [
    {
     // VERIFY before invitations: the USDA pre-departure inspection, the lei exclusions, and which fruit may travel. Sources: aphis.usda.gov (Traveling from Hawaiʻi to the mainland); hdoa.hawaii.gov.
     // This is the site's one full version of the lei and fruit rules: The island page and the FAQ link here.
     id: "flying-home",
     title: "Flying home",
     text: "On the way back, your bags go through a USDA agricultural check before you reach the airline counter, so leave yourself a little extra time at the airport. Fresh flower lei are welcome as long as they hold no berries or hala (pandanus) fruit, no jade vine or maunaloa flowers, and nothing from citrus or its relatives. That includes mock orange, whose flowers and leaves are sometimes used in lei, so ask the lei maker. Pineapple and coconut can come too, and coffee beans in any amount. Most other fresh fruit stays on the island; papaya and banana travel only if treated at a USDA-approved facility and packed in sealed, stamped boxes.",
    },
   ],
  },
 ] satisfies { id: string; title: string; items: PassageItem[] }[],

 /**
  * Where to stay: Waikīkī, the one place we recommend. Drive time is without
  * traffic.
  */
 stayIntro:
  "We recommend staying in Waikīkī. It has the most rooms, restaurants and evenings out on the island, and the wedding-day shuttle leaves from there. There is no hotel at Kualoa itself.",
 stays: [
  {
   // VERIFY before invitations: Kualoa Ranch's 45-minute figure, and the resort fee and parking ($45 each at one hotel in late 2026). Sources: kualoa.com; the hotels' own rate pages.
   id: "waikiki",
   at: "waikiki",
   recommended: true,
   title: "Waikīkī",
   minutes: "45",
   text: "Waikīkī has the most rooms, restaurants and evenings out on the island, and on the wedding day the shuttle leaves from here at 2:30 PM for the ranch, and brings you back. Kualoa Ranch puts the drive at about 45 minutes, over the Likelike Highway and through the Wilson Tunnel. Most hotels add a nightly resort fee and parking on top of the room; at one we checked in late 2026, each was $45 before tax.",
  },
 ] satisfies Stay[],
 stayNotes: [
  {
   // VERIFY before invitations: the room-tax rates (TAT 11%, Oʻahu TAT 3%, GET 4.712%, total 18.712%), resort fees being taxed, and the 2025 fee-display rule. Source: Hawaiʻi Department of Taxation, tax.hawaii.gov; Hawaiʻi Office of Consumer Protection (fee display).
   title: "What the bill will say",
   text: "As of 2026, taxes add 18.712% to every room night on Oʻahu: the state’s 11% Transient Accommodations Tax, Oʻahu’s own 3%, and 4.712% general excise. Resort fees are taxed too. Since 2025, hotels and rentals have had to show their required fees in the first price you see. The newest part of the tax, added in 2026, is meant to pay for protecting Hawaiʻi’s forests and shores, preparing the islands for a changing climate, and easing tourism’s footprint.",
  },
 ] satisfies PassageItem[],

 /**
  * The drawn coast at the top of the page: a short line for each place. The
  * drawing, the pins and their short names are in components/CoastMap.tsx.
  */
 map: {
  indexLabel: "Places on the chart",
  places: {
   airport: {
    name: "Honolulu airport",
    kind: "Where you land",
    blurb: "Every guest starts here. Collect the car before you do anything else.",
   },
   waikiki: {
    name: "Waikīkī",
    kind: "Where we recommend staying",
    blurb: "The south shore: the most rooms on the island, and where the wedding-day shuttle runs from.",
   },
   ridge: {
    name: "The Koʻolau ridge",
    kind: "The wall down the middle",
    blurb:
     "The green wall that separates the windward side from town. Every drive to the venue crosses it or runs along its foot, and it is the reason the weather changes in ten minutes.",
   },
   kaneohe: {
    name: "Kāneʻohe",
    kind: "The bay town by the venue",
    blurb: "The bay town nearest the venue, with a reef flat in front of it.",
   },
   beaches: {
    name: "Kailua & Lanikai",
    kind: "Where to spend a morning",
    blurb: "Turquoise water and pale sand on the windward coast.",
   },
   venue: {
    name: site.venue,
    kind: "The wedding",
    blurb: site.tagline,
   },
  } satisfies Record<string, MapPlace>,
  panel: {
   date: "Date",
   ceremony: "Time",
   address: "Address",
   maps: "Open the venue in Google Maps",
   here: "Happening here",
   /** Beside each place to stay on the chart. */
   minutes: "{minutes} minutes to the gardens",
  },
 },

 /**
  * The packing list. Ticks are remembered on each guest's own device.
  * VERIFY before invitations: the sunscreen sale ban (oxybenzone, octinoxate; Act 104, 2018) and Oʻahu's checkout-bag charge (at least 15 cents). Sources: capitol.hawaii.gov; City Department of Environmental Services, opala.org.
  */
 packing: ["Sunscreen without oxybenzone or octinoxate, which Hawaiʻi no longer sells; the state suggests mineral ones","A light rain layer; showers pass in minutes","Shoes that like grass, for the ceremony lawn","Swimsuit, and a sarong or towel for the beach morning","A hat and sunglasses","Something light and warm for the breeze off the water at night","Insect repellent for the lawn at dusk; mosquitoes are busiest around sunrise and sunset","Your outfit for the wedding, something that breathes","Your REAL ID or passport","A folding tote; Oʻahu stores charge at least 15 cents for a checkout bag","A refillable water bottle","Any prescriptions, with a copy of the prescription","The venue address and a screenshot of the week’s schedule, saved on your phone"],
 /** The line above the packing list. {packed} and {total} are filled in for you. */
 packingStatus: {
  none: "Nothing packed yet",
  all: "All packed. See you there.",
  some: "{packed} of {total} packed",
 },
};
