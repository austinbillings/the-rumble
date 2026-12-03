import Image from "next/image";
import Link from "next/link";
import Reveal from "../../_components/Reveal";
import ShareButton from "../../_components/ShareButton";
import MailingListBlade from "../../_components/MailingListBlade";
import { IconArrow, IconPlay } from "../../_components/icons";
import { grammy, albumListenUrl } from "@/content/site";

const description = `Ain't No Dying by The Rumble ft. Big Chief Joseph Boudreaux Jr. is nominated for ${grammy.category} at the ${grammy.ordinal} GRAMMY Awards.`;

export const metadata = {
  title: "GRAMMY® Nominee: Ain't No Dying",
  description,
  alternates: { canonical: "/grammy" },
  openGraph: {
    title: "The Rumble · GRAMMY® Nominee, Best Regional Roots Music Album",
    description,
    url: "/grammy",
    type: "website",
    images: [{ url: grammy.ogImage, width: 1800, height: 945, alt: "The Rumble, nominated for Best Regional Roots Music Album at the 69th GRAMMY Awards for Ain't No Dying" }],
  },
  twitter: { card: "summary_large_image", images: [grammy.ogImage] },
};

export default function GrammyPage() {
  const [ordNum, ordSuffix] = [grammy.ordinal.slice(0, -2), grammy.ordinal.slice(-2)];
  const v = grammy.featuredVideo;

  return (
    <>
      {/* HERO */}
      <section className="gr-hero">
        <div className="gr-hero__bg" aria-hidden="true">
          <Image src="/images/album/aint-no-dying.jpg" alt="" fill priority sizes="100vw" />
        </div>
        <div className="gr-hero__beads" aria-hidden="true" />
        <div className="wrap gr-hero__inner">
          <div className="gr-hero__text">
            <p className="gr-eyebrow">
              <span>{ordNum}<sup>{ordSuffix}</sup> Annual GRAMMY<sup>®</sup> Awards</span>
            </p>
            <h1 className="display gr-nominated">
              Nominated<span className="gr-spark" aria-hidden="true" />
            </h1>
            <p className="gr-category">{grammy.category}</p>
            <h2 className="gr-album">{grammy.album}</h2>
            <p className="gr-credit">
              The Rumble <span>featuring</span> <b>Big Chief Joseph Boudreaux&nbsp;Jr.</b>
            </p>
            <div className="gr-hero__cta">
              <a href={albumListenUrl} target="_blank" rel="noreferrer" className="btn btn--gold">
                Listen to the album <IconArrow style={{ width: 16, height: 16 }} />
              </a>
              <a href="#second-line-for-me" className="btn btn--ghost">
                <IconPlay style={{ width: 14, height: 14 }} /> Watch “{v.title}”
              </a>
            </div>
          </div>

          <div className="gr-hero__art">
            <div className="gr-record" aria-hidden="true" />
            <Image
              src="/images/album/aint-no-dying.jpg"
              alt="Ain't No Dying album cover"
              width={1319}
              height={1312}
              sizes="(max-width: 880px) 80vw, 34vw"
              priority
            />
          </div>
        </div>
      </section>

      {/* VOTING STRIP */}
      <section className="gr-strip">
        <div className="wrap gr-strip__inner">
          <span className="gr-strip__label">For your consideration</span>
          <p>
            <b>Recording Academy voting members:</b> {grammy.votingNote}. <em>{grammy.album}</em> appears
            in the {grammy.category} category.
          </p>
        </div>
      </section>

      {/* FEATURED VIDEO */}
      <section className="section wrap" id="second-line-for-me">
        <div className="section-head">
          <div>
            <p className="gr-kicker">The lead single</p>
            <h2 className="display">{v.title}</h2>
            <p className="dim">{v.context}</p>
          </div>
        </div>
        <Reveal className="video__frame gr-video">
          <iframe
            src={`https://www.youtube.com/embed/${v.id}?rel=0`}
            title={`${v.title}, official music video`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </Reveal>
      </section>

      {/* THE RECORD */}
      <section className="section--tight wrap">
        <div className="split">
          <Reveal className="split--text">
            <p className="gr-kicker">The record</p>
            <h2 className="display">{grammy.album}</h2>
            {/* Album copy from GroundUP Music's release notes (groundupmusic.net). */}
            <p className="dim">
              <em>{grammy.album}</em>, The Rumble’s sophomore studio record, explores the many facets
              of life in New Orleans from the unique perspective of a Black Masking Indian
              culture-bearer. It breathes new life into ancestral chants like “Lightning and
              Thunder,” “Second Line for Me,” and “Big Chief Joe,” while adding entirely new pieces to
              the cultural lexicon with “What They Say,” “Ain’t No Dying,” and “Ain’t Your Year.”
            </p>
            <p className="dim">
              The true star of the record is the band’s collective synergy: massive seven-piece
              vocal harmonies, infectious rhythms, and unforgettable melodies.
            </p>
            <div className="gr-inline-cta">
              <a href={albumListenUrl} target="_blank" rel="noreferrer" className="btn btn--primary">
                Stream {grammy.album} <IconArrow style={{ width: 16, height: 16 }} />
              </a>
              <Link href="/music" className="btn btn--ghost">All music</Link>
            </div>
          </Reveal>
          <Reveal className="split__media gr-bandshot" delay={120}>
            <Image
              src="/images/band/noe-studio-green.jpg"
              alt="The Rumble, with Big Chief Joseph Boudreaux Jr. at center"
              width={2560}
              height={1440}
              sizes="(max-width: 820px) 100vw, 50vw"
            />
          </Reveal>
        </div>
      </section>

      {/* THREE NOMINATIONS */}
      <section className="section wrap">
        <div className="section-head">
          <div>
            <p className="gr-kicker">Three albums, three nominations</p>
            <h2 className="display">A GRAMMY<sup className="gr-reg">®</sup> Tradition</h2>
            <p className="dim">Every one in {grammy.category}.</p>
          </div>
        </div>
        <ol className="gr-history">
          {grammy.history.map((h, i) => (
            <Reveal as="li" key={h.title} delay={i * 110} className={`gr-history__item ${h.current ? "is-current" : ""}`}>
              <div className="gr-history__art">
                <Image src={h.cover} alt={`${h.title} album cover`} width={600} height={600} sizes="(max-width: 760px) 80vw, 30vw" />
              </div>
              <p className="gr-history__ord">
                <span>{h.ordinal.slice(0, -2)}<sup>{h.ordinal.slice(-2)}</sup> GRAMMY<sup>®</sup> Awards</span>
                {h.current && <span className="gr-history__badge">Nominee</span>}
              </p>
              <h3 className="gr-history__title">{h.title}</h3>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* SHARE / LISTEN CTA */}
      <section className="section--tight wrap">
        <Reveal className="cta-band gr-cta">
          <h2 className="display">Spread the word</h2>
          <p>Send this page to anyone who should hear <em>{grammy.album}</em>.</p>
          <div className="gr-cta__btns">
            <a href={albumListenUrl} target="_blank" rel="noreferrer" className="btn btn--gold">
              Listen now <IconArrow style={{ width: 16, height: 16 }} />
            </a>
            <ShareButton
              className="btn btn--ghost tourlist__all"
              title="The Rumble · GRAMMY® Nominee"
              text={`Ain't No Dying by The Rumble is nominated for ${grammy.category}.`}
            />
          </div>
        </Reveal>
      </section>

      <MailingListBlade />
    </>
  );
}
