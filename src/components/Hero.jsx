import Avatar from './Avatar'
import { Blob, Squiggle, Underline } from './Decor'
import './Hero.css'

// Avatars are grouped the way the design lays them out: overlapping
// pairs alternating with single faces, in a low-high-high-high-low rhythm.
const CLUSTERS = [
  { pair: [11, 12], align: 'low' },
  { pair: [13, 14], align: 'high' },
  { pair: [15, 16], align: 'high' },
  { single: 17, align: 'high' },
  { single: 18, align: 'low', big: true },
]

export default function Hero() {
  return (
    <section className="hero" id="home">
      <Squiggle className="hero__squiggle-left hero__squiggle-left--red" variant="c" color="#ff7171" />
      <Squiggle className="hero__squiggle-left hero__squiggle-left--black" variant="c" color="#0e0e0e" />

      <div className="wrap hero__inner">
        <h1 className="hero__title">
          The{' '}
          <span className="underline-swash">
            thinkers
            <Underline />
          </span>{' '}
          and doers were <span className="hl-pink">changing</span>
          <br className="hero__br" />
          the <span className="hl-green">status</span> Quo with
        </h1>

        <Blob className="hero__blob" />

        <p className="hero__subtext">
          We are a team of strategists, designers communicators, researchers. Togeather,
          we belive that progress only hghappens when you refuse to play things safe.
        </p>

        <div className="hero__faces" role="group" aria-label="Team members">
          {CLUSTERS.map((cluster, i) => (
            <div
              key={i}
              className={`hero__cluster hero__cluster--${cluster.align} ${
                cluster.big ? 'hero__cluster--big' : ''
              }`}
            >
              {cluster.pair ? (
                <>
                  <Avatar seed={cluster.pair[0]} size={100} className="hero__face hero__face--back" />
                  <Avatar seed={cluster.pair[1]} size={92} className="hero__face hero__face--front" />
                </>
              ) : (
                <Avatar seed={cluster.single} size={cluster.big ? 128 : 108} className="hero__face hero__face--solo" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
