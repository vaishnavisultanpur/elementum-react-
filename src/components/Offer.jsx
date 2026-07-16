import { Underline, Sticker } from './Decor'
import './Offer.css'

const ITEMS = [
  {
    label: 'Office of multiple\ninterest content',
    title: 'Colaborative & partnership',
  },
  {
    label: 'The hanger US Air force\ndigital experimental',
    title: 'We talk about our weight',
  },
  {
    label: 'Delta faucet content,\nsocial, digital',
    title: 'Piloting digital confidence',
    sticker: true,
  },
]

export default function Offer() {
  return (
    <section className="offer" id="services">
      <div className="wrap offer__inner">
        <div className="offer__heading">
          <h2>
            What we <span className="hl-green">can</span>
            <br />
            <span className="underline-swash">
              offer
              <Underline />
            </span>{' '}
            you!
          </h2>
        </div>

        <ul className="offer__list">
          {ITEMS.map((item) => (
            <li key={item.title} className="offer__item">
              <span className="offer__label">
                {item.label.split('\n').map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
              </span>
              <span className="offer__title-wrap">
                <span className="offer__title">{item.title}</span>
                {item.sticker && <Sticker className="offer__sticker" />}
              </span>
              <span className="offer__arrow" aria-hidden="true">&rarr;</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
