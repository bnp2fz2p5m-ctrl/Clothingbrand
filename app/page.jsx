import SignupForm from "../components/SignupForm";
import { Hoodie, Crewneck, StraightLeg } from "../components/Garments";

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
            <h2 id="range-title">The set and the hoodie. Done right.</h2>
            <div className="cards">
              <article className="card">
                <div className="art">
                  <figure>
                    <Crewneck fill="#2A2A2A" line="#444" ink="#F4F2ED" size={200} />
                    <figcaption>Crewneck</figcaption>
                  </figure>
                  <figure>
                    <StraightLeg fill="#2A2A2A" line="#444" ink="#F4F2ED" size={110} />
                    <figcaption>Straight-leg</figcaption>
                  </figure>
                </div>
                <h3>The Set</h3>
                <p>
                  A matching crewneck and straight-leg bottoms, in the same heavyweight cotton and the same colour. Wear
                  them together as a tracksuit, or apart.
                </p>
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
                It started with a search for one thing: a tracksuit that felt as good as it looked. Most were thin and
                lost their shape after a few washes. The legs pulled tight at the ankle. The good ones cost a fortune,
                and still came with a logo that cracked.
              </p>
              <p>
                So LOYTH is starting from scratch, in London. No big backers, no shortcuts. Just one question, asked
                again and again: how do you make this properly? Fabric by fabric, sample by sample, until it&rsquo;s
                right.
              </p>
              <p>
                Because that&rsquo;s what LOYTH believes. Starting from nothing isn&rsquo;t a weakness. It&rsquo;s
                where everything good begins. London proves it every day: grey mornings, and still colour everywhere,
                in the people, the music, the way the city keeps reinventing itself. Hope here isn&rsquo;t loud.
                It&rsquo;s in the ones who get up and go again.
              </p>
              <p>
                That&rsquo;s why we&rsquo;re starting with just the set (a matching crewneck and straight-leg
                bottoms) and the hoodie, and doing them right. Heavyweight cotton that holds its shape. A clean straight-leg cut, no cuffs. Every logo
                embroidered, never printed.
              </p>
              <p className="story-close">
                The first drop will be small. If you&rsquo;re building something of your own, it&rsquo;s made for you.
              </p>
            </div>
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
