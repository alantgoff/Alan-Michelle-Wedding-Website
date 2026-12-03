/**
 * MY WEEK: the words for planning the week day by day, on the Utility page.
 *
 * A guest taps "Add to my week" on a restaurant, or "Add a plan" under a day,
 * and picks from our picks; their plans then sit in that day. It lives in
 * their browser only: nothing is sent anywhere. `{name}`, `{day}` and `{n}`
 * are filled in.
 */
export const myWeek = {
  title: "My week",
  note: "Kept on this device only.",

  // The button on each restaurant and day out, and its day picker
  add: "Add to my week",
  /** The same button on a phone, where space is short. */
  addShort: "Add",
  addLabel: "Add {name} to a day of my week",
  onLabel: "{name} is on {day}. Change the day",
  pick: "Which day?",
  closed: "closed",
  wedding: "wedding",
  someday: "Not sure yet",
  remove: "Remove",
  removeLabel: "Remove {name} from my week",

  // In each day of the planner
  yours: "Your plans",
  move: "Move",
  moveLabel: "Move {name} to another day",
  addPlan: "Add a plan",
  /** Over the list in "Add a plan". */
  fromPicks: "From our picks",
  addPlanLabel: "Add a plan to {day}",
  filter: "Find a place",
  eat: "Eat",
  out: "Days out",
  added: "added",
  closedThatDay: "Closed that day",
  done: "Done",

  // Plans saved without a day
  unplaced: "Not on a day yet",
  unplacedHint: "Pick a day for each and it moves into the week below.",
  pickDay: "Pick a day",

  // The week strip over the planner
  plans: "{n} plans",
  plansOne: "1 plan",
  stripEmpty: "Tap “Add a plan” under any day below, or “Add to my week” on a restaurant, and your plans sit in that day.",
  stripLabel: "My week, day by day",
  /** The key under the strip where our events are marked. */
  legendOurs: "Planned by us",
  legendYours: "Your plans",
  forYou: "Just for you",
};

export type MyWeekWords = typeof myWeek;
