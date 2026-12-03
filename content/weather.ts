/**
 * WEATHER — what early October does on the windward coast.
 *
 * These are long-term typical conditions, not a forecast: rounded figures
 * for the Kāneʻohe / Kualoa side of the island, which runs a few degrees
 * cooler and a good deal wetter than Waikīkī. Adjust any of them freely.
 *
 * A real forecast for the wedding day appears here automatically once the
 * date comes within range — see components/WeatherPanel.tsx. Nothing needs
 * to be switched on.
 */

export const weather = {
  /**
   * The panel once the real forecast is in. The figures come from the
   * forecast; these are the words beside them. {date}, {when} and {time}
   * are filled in for you.
   */
  forecast: {
    status: "The forecast for {date}{when}, updated through the day.",
    today: " — today",
    tomorrow: " — tomorrow",
    high: { label: "High", note: "On the lawn, in the afternoon sun." },
    low: { label: "Low", note: "After dark, with the breeze off the water." },
    rain: { label: "Rain", wet: "Enough to bring a rain layer; there is a covered pavilion and a tent on the lawn.", dry: "Passing showers at most, if any." },
    wind: { label: "Wind", note: "Usually strongest in the early afternoon, easing after dark." },
  },
  /** Always shown last, from the sun's own times for the day. */
  sunset: { label: "Sunset", note: "Sunrise at {time}." },

  /** Shown until the forecast window opens. */
  typical: [
    { label: "Daytime high", value: "Mid 80s°F", note: "About 29°C. Warm and sunny, made for the beach." },
    { label: "Evening low", value: "Low 70s°F", note: "About 22°C. Balmy evenings, just right on the lawn." },
    { label: "Ocean", value: "About 80°F", note: "Warm enough to stay in all day." },
    { label: "Wind", value: "10–15 mph", note: "Gentle trade winds off the ocean keep the warmth comfortable." },
    { label: "Rain", value: "Brief showers", note: "A passing sprinkle now and then, gone in minutes." },
  ],

  /**
   * A typical day at this time of year, morning to night: shown on the home
   * page until the real forecast takes over. {sunrise} and {sunset} are the
   * sun's own times on the wedding day.
   */
  day: {
    title: "A typical day",
    parts: [
      { when: "Morning", text: "The sun rises out of the sea at about {sunrise}. Mornings are bright, calm and already warm: lovely for a swim, a walk or a slow breakfast outside." },
      { when: "Afternoon", text: "Warm sun in the mid 80s, softened by the trade winds, which are liveliest in the early afternoon. If a shower drifts down off the mountains, it is usually gone within minutes." },
      { when: "Evening", text: "The sun slips behind the Koʻolau before it sets at {sunset}, the breeze eases, and the evening settles into the low 70s: just right for dinner and dancing on the lawn." },
      { when: "Overnight", text: "Most of the season’s rain falls at night, which helps keep the days bright." },
    ],
  },

  /** The line under the panel while it is still showing typical conditions. */
  standin:
    "It is too early for a real forecast, so here is what early October usually brings to this coast. About two weeks before the wedding, the actual forecast takes its place here automatically.",

  /** The line under the panel once the wedding day has passed. */
  after: "The day has come and gone. This is what early October usually brings to this side of the island.",

  /**
   * Practical notes, shown whichever panel is up. The figures come from
   * eleven Octobers of hourly records at the Kāneʻohe Bay weather station.
   */
  notes: [
    "Good news for an evening wedding: most October rain on this coast falls at night. At the Kāneʻohe Bay weather station about three-fifths of it arrives between 8 PM and 8 AM, and only about one late-afternoon hour in twenty brings measurable rain. The ranch, tucked under the cliffs, sees more showers, but they come and go quickly.",
    "It is warm and a little humid, so linen and anything loose and breathable will feel wonderful.",
    "The trade wind blows from the east-northeast most days and is liveliest in the early afternoon. After dark it softens, so a light layer is all you need for the evening.",
  ],
} as const;
