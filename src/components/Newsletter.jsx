import { Blob, Squiggle } from './Decor'
import './Newsletter.css'

export default function Newsletter() {
  return (
    <section className="newsletter">
      <div className="wrap newsletter__inner">
        <Squiggle className="newsletter__squiggle newsletter__squiggle--a" variant="a" color="#ff6d6d" />
        <Squiggle className="newsletter__squiggle newsletter__squiggle--b" variant="a" color="#ff6d6d" />
        <Blob className="newsletter__blob" color="#934cec" />

        <h2>
          Subscribe to
          <br />
          our newsletter
        </h2>
        <p>To make your stay special and even more memorable</p>

        <button type="button" className="newsletter__button">
          Subscribe Now
        </button>
      </div>
    </section>
  )
}
