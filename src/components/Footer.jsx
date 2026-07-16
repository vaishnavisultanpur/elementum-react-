import './Footer.css'

const COLUMNS = [
  {
    id: 'company',
    title: 'Company',
    links: ['Home', 'Studio', 'Service', 'Blog'],
  },
  {
    id: 'terms',
    title: 'Terms & Policies',
    links: ['Privacy Policy', 'Terms & Conditions', 'Explore', 'Accesibility'],
  },
  {
    id: 'follow',
    title: 'Follow Us',
    links: ['Instagram', 'LinkedIn', 'Youtube', 'Twitter'],
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="footer__cols">
          {COLUMNS.map((col) => (
            <div className="footer__col" key={col.id}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#top">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer__col">
            <h3>Terms & Policies</h3>
            <ul className="footer__contact">
              <li>1498w Fluton ste, STE 2D Chicgo, IL 63867.</li>
              <li>
                <a href="tel:+1234567890000">(123) 456789000</a>
              </li>
              <li>
                <a href="mailto:info@elementum.com">info@elementum.com</a>
              </li>
            </ul>
          </div>
        </div>

        <p className="footer__copyright">&copy;2023 Elementum. All rights reserved.</p>
      </div>
    </footer>
  )
}
