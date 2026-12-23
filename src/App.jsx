
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Utensils,
  Compass,
  Heart,
} from "lucide-react";

import Navbar from "./components/Navbar";
import SectionHeading from "./components/SectionHeading";
import Lightbox from "./components/Lightbox";
import { siteContent as content } from "./data/siteContent";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65 } },
};

const icons = [BookOpen, Utensils, Compass, Heart];

function Placeholder({ item, index, onClick }) {
  return (
    <button
      className={`photo-card photo-${index % 4}`}
      onClick={onClick}
      aria-label={`Open photograph: ${item.caption}`}
    >
      <div className="photo-inner">
        <img
          src={item.src}
          alt={item.caption}
          className="gallery-image"
        />
        <div className="photo-caption">
          <span>{item.caption}</span>
          <small>{item.date}</small>
        </div>
      </div>
    </button>
  );
}

export default function App() {
  const [typed, setTyped] = useState("");
  const [photoIndex, setPhotoIndex] = useState(null);
  const [progress, setProgress] = useState(0);

  const intro =
    "Some lives are ordinary. Some are extraordinary. And some are simply too interesting to leave undocumented.";

  useEffect(() => {
    let i = 0;

    const timer = setInterval(() => {
      i++;
      setTyped(intro.slice(0, i));

      if (i >= intro.length) {
        clearInterval(timer);
      }
    }, 34);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const update = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;

      setProgress(
        max > 0 ? (window.scrollY / max) * 100 : 0
      );
    };

    window.addEventListener("scroll", update, { passive: true });
    update();

    return () => window.removeEventListener("scroll", update);
  }, []);

  const jump = (id) =>
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

  const closeLightbox = () => setPhotoIndex(null);

  return (
    <div className="site-shell">
      <div className="top-rule">
        <span>AN ARCHIVE OF ONE EXTRAORDINARY LIFE</span>
        <span>EST. WITH LOVE · SPECIAL EDITION</span>
      </div>

      <div className="progress-track">
        <div style={{ width: `${progress}%` }} />
      </div>

      <Navbar />

      <main>
        {/* HERO */}
        <section id="case" className="hero paper-section">
          <div className="hero-topline">
            <span>VOL. I&nbsp; / &nbsp;SPECIAL BIRTHDAY EDITION</span>
            <span>
              CLASSIFIED ARCHIVES&nbsp; • &nbsp;PRIVATE INVESTIGATION DIVISION
            </span>
          </div>

          <div className="masthead">
            THE DAILY <em>EXTRAORDINARY</em>
          </div>

          <div className="masthead-sub">
            <span>ALL THE STORIES THAT MATTER</span>
            <span>CASE NO. {content.caseNumber}</span>
            <span>PRICELESS · NOT FOR SALE</span>
          </div>

          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">
                <span className="red-dot" /> AN OPEN INVESTIGATION / CASE 001
              </p>

              <h1>
                THE CURIOUS
                <br />
                CASE OF
                <br />
                <i>Mr. {content.dadName}</i>
              </h1>

              <p className="hero-deck">
                An extraordinary life.
                <br />
                An ongoing investigation.
              </p>

              <div className="typewriter">
                <span className="typewriter-mark">“</span>
                {typed}
                <span className="cursor">|</span>
              </div>

              <div className="hero-actions">
                <button
                  className="primary-button"
                  onClick={() => jump("profile")}
                >
                  OPEN CASE FILE <ArrowDown size={15} />
                </button>

                <span className="hand-note">
                  A matter worth investigating ↗
                </span>
              </div>
            </div>

            <div className="hero-evidence">
              <div className="portrait-frame">
                <img
                  src="/images/cover-portrait.jpg"
                  alt="Dad's portrait"
                  className="portrait-image"
                />
                <div className="photo-corner">FIG. 01</div>
              </div>

              <div className="classified-stamp">CLASSIFIED</div>

              <div className="profile-slip">
                <p>
                  SUBJECT: <b>RAKESH</b>
                </p>
                <p>
                  OCCUPATION: <b>BEING THE COOLEST PERSON ON EARTH</b>
                </p>
                <p>
                  KNOWN INTERESTS:{" "}
                  <b>GOOD FOOD, MOVIES, BOOKS, TRAVEL & ADVENTURES</b>
                </p>
                <p>
                  SPECIAL DESIGNATION: <b>THE WORLD'S BESTEST ACHA</b>
                </p>
                <p>
                  CURRENT STATUS: <b>STILL EVERYONE'S FAVOURITE</b>
                </p>
              </div>

              <span className="hand-note evidence-note">
                Handle with affection.
              </span>
            </div>
          </div>

          <div className="hero-bottom">
            <span>THE PERSON OF INTEREST</span>
            <span>
              SCROLL TO BEGIN THE INVESTIGATION <ArrowDown size={13} />
            </span>
            <span>VOL. I / 04</span>
          </div>
        </section>

        {/* PROFILE */}
        <section id="profile" className="section profile-section">
          <SectionHeading
            number="01"
            eyebrow="SUBJECT UNDER INVESTIGATION"
            title="The man behind the mystery."
            subtitle="A few things you should know about our favourite person."
          />

          <div className="profile-layout">
            <div className="profile-photo">
              <img
                src="/images/profile-portrait.jpg"
                alt="Acha"
                className="portrait-image"
              />

              <span className="image-label">
                SUBJECT IDENTIFIED / RAKESH
              </span>

              <span className="hand-note profile-note">
                Looks innocent. Highly questionable.
              </span>
            </div>

            <div className="profile-details">
              <div className="dossier-heading">
                <span>CONFIDENTIAL SUBJECT RECORD</span>
                <span>RECORD NO. 001</span>
              </div>

              {content.profile.map(([label, value], i) => (
                <div className="profile-row" key={label}>
                  <span>{label}</span>
                  <p>{i === 0 ? content.nicknames : value}</p>
                </div>
              ))}

              <div className="classification">
                <span>FINAL CLASSIFICATION</span>
                <b>ONE OF A KIND. CASE CLOSED.</b>
                <span className="seal">R.K.</span>
              </div>
            </div>
          </div>
        </section>

        {/* INVESTIGATION */}
        <section
          id="investigation"
          className="section investigation-section"
        >
          <SectionHeading
            number="02"
            eyebrow="FOUR LEADS / ONE REMARKABLE SUBJECT"
            title="The many lives of one man"
            subtitle="An extensive investigation in which the findings are rather interesting."
          />

          <div className="case-files">
            {content.files.map((file, i) => {
              const Icon = icons[i];

              return (
                <motion.article
                  className={`case-file file-${i + 1}`}
                  key={file.number}
                  variants={reveal}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                >
                  <div className="file-meta">
                    <span>CASE FILE {file.number}</span>
                    <span>{file.tag}</span>
                  </div>

                  <div className="file-body">
                    <div className="file-icon">
                      <Icon size={26} />
                    </div>

                    <div className="file-content">
                      <p className="eyebrow">{file.kicker}</p>
                      <h3>{file.title}</h3>
                      <p className="file-copy">{file.copy}</p>
                      <span className="file-note">{file.note}</span>
                    </div>
                  </div>

                  <div className="file-foot">
                    <span>CONFIDENTIAL INVESTIGATION NOTES</span>
                    <span>ARCHIVE / {file.number}</span>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <p className="investigation-footnote">
            <span>FINAL FINDING:</span> A curious mind, an adventurous
            spirit, an appreciation for good food, an endless supply
            of questionable jokes and a heart that makes him
            everyone's favourite person. The evidence is overwhelming.
            Further investigation is unnecessary.
          </p>
        </section>

        {/* PHOTO ARCHIVE */}
        <section id="archive" className="section archive-section">
          <SectionHeading
            number="03"
            eyebrow="PHOTOGRAPHIC EVIDENCE / PRIVATE COLLECTION"
            title="Photographs from the case"
            subtitle="Collected moments. Unforgettable evidence."
          />

          <div className="archive-intro">
            <p>
              Every photograph holds a clue. Every little moment
              belongs in the record.
            </p>

            <span>
              {content.gallery.length} ITEMS / PERSONAL ARCHIVE
            </span>
          </div>

          <div className="gallery-grid">
            {content.gallery.map((item, i) => (
              <Placeholder
                key={`${item.src}-${i}`}
                item={item}
                index={i}
                onClick={() => setPhotoIndex(i)}
              />
            ))}
          </div>

          <div className="archive-footer">
            <span>END OF AVAILABLE EVIDENCE</span>
            <span>MORE MEMORIES MAY BE ADDED AT ANY TIME</span>
          </div>
        </section>

        {/* FINAL REPORT */}
        <section id="closed" className="case-closed">
          <div className="closed-top">
            <span>THE DAILY EXTRAORDINARY</span>
            <span>FINAL REPORT / 04</span>
          </div>

          <p className="eyebrow">THE LAST PAGE, FOR NOW</p>

          <h2>
            INVESTIGATION
            <br />
            <i>CONCLUDED.</i>
          </h2>

          <p className="closed-verdict">
            Subject remains extraordinary.
            <br />
            Case permanently open.
          </p>

          <div className="birthday-line">
            <span>HAPPY BIRTHDAY,</span>
            <strong>ACHA.</strong>
          </div>

          <p className="birthday-message">
            {content.birthdayMessage}
          </p>

          <div className="case-stamp">
            <span>CASE STATUS</span>
            <b>
              NEVER REALLY
              <br />
              CLOSED.
            </b>
            <small>FILED WITH LOVE</small>
          </div>

          <div className="closed-bottom">
            <span>END OF EDITION</span>
            <span>THE BEST STORIES ARE STILL AHEAD</span>
            <span>♥</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>MADE WITH LOVE BY ANUKUTTA</span>
        <span>THE DAILY EXTRAORDINARY © SPECIAL BIRTHDAY EDITION</span>

        <button
          onClick={() => jump("case")}
          aria-label="Back to top"
        >
          <ArrowUp size={15} /> BACK TO THE BEGINNING
        </button>
      </footer>

      {photoIndex !== null && (
        <Lightbox
          items={content.gallery}
          index={photoIndex}
          setIndex={setPhotoIndex}
          onClose={closeLightbox}
        />
      )}
    </div>
  );
}
