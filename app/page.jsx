import SignupForm from "../components/SignupForm";
import { Hoodie, TrackTop, StraightLeg } from "../components/Garments";

export default function Home() {
  return (
    <>
      <header className="topbar">
        <img src="/brand/loyth-mark-ink.svg" alt="LOYTH" width="40" height="40" />
        <span className="eyebrow">London</span>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow accent">Coming soon</p>
          <h1>
            <img className="wordmark" src="/brand/loyth-wordmark-ink.svg" alt="LOYTH" width="498" height="100" />
          </h1>
          <p className="lede">
            Tracksuit sets and hoodies, made properly. Heavyweight cotton, a clean straight-leg cut, and nothing you
            don&rsquo;t need.
          </p>
          <SignupForm tone="light" />
          <p className="fine">Be first to hear about the first drop. No spam, ever.</p>
        </section>

        <section className="range" aria-labelledby="range-title">
          <div className="wrap">
            <p className="eyebrow muted">The first range</p>
            <h2 id="range-title">Two pieces. Done right.</h2>
            <div className="cards">
              <article className="card">
                <div className="art">
                  <TrackTop fill="#2A2A2A" line="#444" ink="#F4F2ED" size={200} />
                  <StraightLeg fill="#2A2A2A" line="#444" ink="#F4F2ED" size={110} />
                </div>
                <h3>The Set</h3>
                <p>A matching top and straight-leg bottoms. Cut to sit right, from the shoulders to the hem.</p>
              </article>
              <article className="card">
                <div className="art">
                  <Hoodie fill="#C9C4B9" line="#AFA99D" ink="#1B1B1B" size={200} />
                </div>
                <h3>The Hoodie</h3>
                <p>A heavyweight hoodie with a structured hood, a deep pocket and the LOYTH mark embroidered on the chest.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="quality wrap" aria-labelledby="quality-title">
          <h2 id="quality-title" className="visually-hidden">What makes LOYTH</h2>
          <div className="points">
            <div>
              <h3>Heavyweight cotton</h3>
              <p>Dense, soft fabric that holds its shape and gets better with every wear.</p>
            </div>
            <div>
              <h3>Straight-leg cut</h3>
              <p>No cuffs pulling at the ankle. A clean line that works dressed up or down.</p>
            </div>
            <div>
              <h3>Embroidered, not printed</h3>
              <p>Every logo is stitched, so it won&rsquo;t crack or fade in the wash.</p>
            </div>
          </div>
        </section>

        <section className="story" id="story" aria-labelledby="story-title">
          <div className="story-inner">
            <p className="eyebrow">Our story</p>
            <h2 id="story-title">Wear it like a beginning.</h2>
            <div className="story-body">
              <p>
                LOYTH starts with a name: Aloysius Junior Thomas. Take the heart of the first and the start of the
                last, and you get a word that never existed before. That&rsquo;s the point.
              </p>
              <p>
                Every one of us carries something we were given. A name, a place, a story that started before we
                arrived. LOYTH is about what you do with it. You don&rsquo;t have to repeat what came before. You can
                take the best of it and make something new.
              </p>
              <p>
                London shows you how. Grey mornings, and still colour everywhere: in the people, the music, the way
                the city keeps reinventing itself. Hope here isn&rsquo;t loud. It&rsquo;s in the ones who get up and
                go again.
              </p>
              <p>
                So that&rsquo;s what we make. Tracksuits and hoodies for the days you&rsquo;re building something.
                Heavyweight, so they last. Cut straight, so they stand clean. Made to be lived in while you work on
                what&rsquo;s next.
              </p>
              <p className="story-close">
                LOYTH is for the first of something. The first step. The first drop. The first time you back yourself.
              </p>
            </div>
            <p className="signature">Aloysius Junior Thomas, Founder</p>
          </div>
        </section>

        <section className="cta">
          <img src="/brand/loyth-mark-light.svg" alt="" width="56" height="56" />
          <h2>Get on the list</h2>
          <p>The first drop will be small. People on the list hear first.</p>
          <SignupForm tone="dark" />
        </section>
      </main>

      <footer className="footer">
        <img src="/brand/loyth-wordmark-ink.svg" alt="LOYTH" width="100" height="20" />
        <span>&copy; {new Date().getFullYear()} LOYTH. Made in London.</span>
      </footer>
    </>
  );
}
