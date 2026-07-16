import Avatar from './Avatar'
import { Underline } from './Decor'
import './Testimonial.css'

const LEFT_FACES = [
  { seed: 21, size: 110, cls: 't-left-0' },
  { seed: 22, size: 170, cls: 't-left-1' },
  { seed: 23, size: 84, cls: 't-left-2' },
  { seed: 24, size: 92, cls: 't-left-3' },
]

const RIGHT_FACES = [
  { seed: 25, size: 110, cls: 't-right-0' },
  { seed: 26, size: 130, cls: 't-right-1' },
  { seed: 27, size: 110, cls: 't-right-2' },
  { seed: 28, size: 160, cls: 't-right-3' },
]

export default function Testimonial() {
  return (
    <section className="testimonial" id="contact">
      <div className="wrap testimonial__inner">
        <div className="testimonial__faces testimonial__faces--left" aria-hidden="true">
          {LEFT_FACES.map((f) => (
            <Avatar key={f.seed} seed={f.seed} size={f.size} className={`testimonial__face ${f.cls}`} />
          ))}
        </div>

        <div className="testimonial__center">
          <h2>
            <span className="hl-green">What</span> our customer
            <br />
            says{' '}
            <span className="underline-swash">
              About Us
              <Underline />
            </span>
          </h2>

          <blockquote className="testimonial__quote">
            <span className="testimonial__mark testimonial__mark--start" aria-hidden="true">&ldquo;</span>
            Elementum&nbsp; delivered the site with inthe timeline as they requested. Inthe end,
            the client found a 50% increase in traffic with in days since its launch. They
            also had an impressive ability to use technologies that the company hasǹt used,
            which have also proved to be easy to use and reliable
            <span className="testimonial__mark testimonial__mark--end" aria-hidden="true">&rdquo;</span>
          </blockquote>
        </div>

        <div className="testimonial__faces testimonial__faces--right" aria-hidden="true">
          {RIGHT_FACES.map((f) => (
            <Avatar key={f.seed} seed={f.seed} size={f.size} className={`testimonial__face ${f.cls}`} />
          ))}
        </div>
      </div>
    </section>
  )
}
