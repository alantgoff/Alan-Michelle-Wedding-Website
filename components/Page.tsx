import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { PhotoBackdrop } from "./PhotoFrame";
import { Horizon, type Scene } from "./ink/Horizon";
import type { PhotoKey } from "@/content/photos";

/** Interior page banner: a band of water with the title over it. */
export function PageHero({
  kicker,
  title,
  intro,
  photo,
  scene,
}: {
  /** The small line over the title; leave it out for a title on its own. */
  kicker?: string;
  /** Usually a string; a page may pass its headline set in two lines. */
  title: ReactNode;
  /** The lines under the title; leave it out for a title on its own. */
  intro?: string;
  photo: PhotoKey;
  /** Which stretch of the drawn coast closes the banner. */
  scene: Scene;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-media">
        <PhotoBackdrop name={photo} priority />
      </div>
      <div>
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <h1>{title}</h1>
        {intro ? <p className="lede">{intro}</p> : null}
      </div>
      <Horizon scene={scene} />
    </section>
  );
}

export function Section({
  title,
  children,
  className = "",
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Reveal>
      <section className={`section ${className}`}>
        {title ? <h2>{title}</h2> : null}
        {children}
      </section>
    </Reveal>
  );
}
