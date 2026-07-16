import { Squiggle, Triangle, Underline, FlowLine } from './Decor'
import './Journey.css'

export default function Journey() {
  return (
    <section className="journey" id="studio">
      <div className="wrap journey__inner">
        <article className="journey__row">
          <FlowLine className="journey__flow journey__flow--a" />
          <div className="journey__text">
            <h2>
              <span className="underline-swash">
                Tomorrow
                <Underline />
              </span>{' '}
              should
              <br />
              be better than <span className="hl-green">today</span>
            </h2>
            <p>
              We are a team of strategists, designers communicators, researchers.
              Togeather, we belive that progress only happens when you refuse
              to play things safe.
            </p>
            <a className="journey__link" href="#services">
              Read more <span className="journey__link-arrow" aria-hidden="true" />
            </a>
          </div>

          <div className="journey__media">
            <img
              src="https://picsum.photos/seed/elementum-meeting/500/500"
              alt="Two colleagues reviewing work together at a table"
            />
            <Triangle className="journey__triangle journey__triangle--a" />
          </div>
        </article>

        <Squiggle className="journey__squiggle" variant="b" />

        <article className="journey__row journey__row--reverse">
          <FlowLine className="journey__flow journey__flow--b" />
          <div className="journey__media">
            <img
              src="https://picsum.photos/seed/elementum-desk/500/500"
              alt="A designer sketching ideas at a desk"
            />
            <Triangle className="journey__triangle journey__triangle--b" />
            <Triangle className="journey__triangle journey__triangle--c" />
          </div>

          <div className="journey__text">
            <h2>
              <span className="hl-green">See</span> how we can
              <br />
              help you{' '}
              <span className="underline-swash">
                progress
                <Underline />
              </span>
            </h2>
            <p>
              We add a layer of fearless insights and action that allows change
              makers to accelerate their progress in areas such as brand, design
              digital, comms and social research.
            </p>
            <a className="journey__link" href="#services">
              Read more <span className="journey__link-arrow" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}
