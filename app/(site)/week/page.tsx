import type { Metadata } from "next";
import Link from "next/link";
import { BoatVote } from "@/components/BoatVote";
import { MoreLink } from "@/components/Guide";
import { IslandDot } from "@/components/IslandDot";
import { PageHero, Section } from "@/components/Page";
import { Plumeria } from "@/components/Plumeria";
import { PrintButton } from "@/components/PrintButton";
import { weekPage as copy, type Activity } from "@/content/activities";
import { boatVote } from "@/content/boatVote";
import { heldGroups, visibleActivities } from "@/content/visibleActivities";
import { anchorFor, minutesOf, offsetFromWedding, weekendDay } from "@/lib/weekend";

export const metadata: Metadata = { title: copy.tab };
export const dynamic = "force-dynamic";

/**
 * Wedding week: our schedule, and only our schedule. Each day that has
 * something we planned, and under it each event as a short bulleted entry:
 * the time, where (its little island map, linking straight to the place's own
 * website), whether it is covered by us, and a sign-up link for anything
 * guests book themselves. Days with nothing of ours are left out; our
 * recommendations for free time are on Explore Oʻahu.
 */
export default async function Week({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  // Filtering happens on the server, in visibleActivities: events the visitor
  // cannot see never reach the browser, not in the HTML, not in the payload.
  const [held, visible, { vote }] = await Promise.all([heldGroups(), visibleActivities(), searchParams]);

  // Each event onto its day; an event with no day yet goes under "Dates to come".
  const byTime = (a: { time: string }, b: { time: string }) => minutesOf(a.time) - minutesOf(b.time);
  const days = new Map<string, { iso: string; label: string; wedding: boolean; events: Activity[] }>();
  const undated: Activity[] = [];
  for (const a of visible) {
    const when = weekendDay(a.date);
    if (!when) {
      undated.push(a);
      continue;
    }
    const day = days.get(when.iso) ?? { iso: when.iso, label: when.label, wedding: offsetFromWedding(a.date) === 0, events: [] };
    day.events.push(a);
    days.set(when.iso, day);
  }
  const schedule = [...days.values()].sort((a, b) => a.iso.localeCompare(b.iso));

  // A guest's own group events carry a pressed plumeria. Only groups this
  // visitor already holds are ever named.
  const forYou = (audience: string) => held.find((g) => g.id === audience)?.forYou;
  const own = visible.filter((a) => forYou(a.audience)).length;
  const intro = own === 0 ? copy.intro : `${copy.intro} ${own === 1 ? copy.mineOne : copy.mineMany}`;
  const voting = held.some((g) => g.id === boatVote.audience);

  const event = (a: Activity) => {
    const mine = forYou(a.audience);
    const place = a.at ? <IslandDot at={a.at} label={a.location} /> : <span>{a.location}</span>;
    return (
      <li className={mine ? "schedule-event activity-mine" : "schedule-event"} id={anchorFor(a.title)} key={a.title}>
        {mine ? (
          <p className="activity-for">
            <Plumeria />
            {mine}
          </p>
        ) : null}
        <h3>
          {a.title}
          {a.covered ? <span className="schedule-covered">({copy.covered})</span> : null}
        </h3>
        <p className="schedule-meta">
          <span className="schedule-time">{a.time}</span>
          {a.where ? (
            <a className="schedule-place" href={a.where} target="_blank" rel="noreferrer">
              {place}
            </a>
          ) : (
            <span className="schedule-place">{place}</span>
          )}
        </p>
        <p className="schedule-text">{a.description}</p>
        {a.signup ? (
          <p className="schedule-signup">
            <a className="button" href={a.signup.href} target="_blank" rel="noreferrer">
              {a.signup.label ?? copy.signup}
            </a>
          </p>
        ) : null}
        {a.link ? <MoreLink href={a.link.href} label={a.link.label} /> : null}
      </li>
    );
  };

  return (
    <>
      <PageHero kicker={copy.kicker} title={copy.title} intro={intro} photo="activities" scene="week" />
      <Section>
        <div className="schedule">
          {schedule.map((d) => (
            <section className={d.wedding ? "schedule-day schedule-day-wedding" : "schedule-day"} id={`day-${d.iso}`} key={d.iso} aria-labelledby={`day-${d.iso}-title`}>
              <h2 id={`day-${d.iso}-title`}>
                {d.label}
                {d.wedding ? <span className="day-badge">{copy.weddingDay}</span> : null}
              </h2>
              <ul className="schedule-events">{d.events.sort(byTime).map(event)}</ul>
            </section>
          ))}
          {undated.length ? (
            <section className="schedule-day" id="day-to-come" aria-labelledby="day-to-come-title">
              <h2 id="day-to-come-title">{copy.datesToCome}</h2>
              <ul className="schedule-events">{undated.sort(byTime).map(event)}</ul>
            </section>
          ) : null}
        </div>
        <PrintButton>{copy.print}</PrintButton>
      </Section>

      {/* The friends' boat vote: rendered only for guests holding that group's link. */}
      {voting ? (
        <Section>
          <BoatVote status={typeof vote === "string" ? vote : undefined} />
        </Section>
      ) : null}

      <aside className="onward">
        <p className="onward-text">{copy.freeTime.text}</p>
        <Link className="button button-quiet" href="/island">
          {copy.freeTime.link}
        </Link>
      </aside>
    </>
  );
}
