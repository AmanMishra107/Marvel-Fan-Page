// Footer component
function Footer() {
  return (
    <footer
      data-name="footer"
      className="bg-gray-900 text-white py-12" data-id="imvf46sd2" data-path="components/Footer.js">

      <div className="container-custom mx-auto px-4" data-id="pp9zuf0zj" data-path="components/Footer.js">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8" data-id="2zhfccz8u" data-path="components/Footer.js">
          {/* Logo and description */}
          <div data-name="footer-brand" className="md:col-span-2" data-id="3ltux5izk" data-path="components/Footer.js">
            <div
              data-name="footer-logo"
              className="text-2xl font-bold mb-4" data-id="b85omdmxf" data-path="components/Footer.js">

              <span className="text-avengers-red" data-id="ivcf6i45x" data-path="components/Footer.js">A</span>
              <span className="text-white" data-id="406xc4r88" data-path="components/Footer.js">vengers</span>
              <span className="text-avengers-blue ml-1" data-id="qxqbpocmw" data-path="components/Footer.js">Universe</span>
            </div>
            <p
              data-name="footer-description"
              className="text-gray-400 mb-6 max-w-md" data-id="r196ig5le" data-path="components/Footer.js">

              The official website for Marvel's Avengers movies. Explore the epic cinematic universe featuring Earth's Mightiest Heroes.
            </p>
            <div
              data-name="footer-social"
              className="flex space-x-4" data-id="skrtbs1kl" data-path="components/Footer.js">

              <a
                href="#"
                data-name="social-facebook"
                className="text-gray-400 hover:text-avengers-blue transition-colors duration-300" data-id="m8p84g0qp" data-path="components/Footer.js">

                <i className="fab fa-facebook-f text-xl" data-id="rw2xlxwf5" data-path="components/Footer.js"></i>
              </a>
              <a
                href="#"
                data-name="social-twitter"
                className="text-gray-400 hover:text-avengers-blue transition-colors duration-300" data-id="rvy37ytyw" data-path="components/Footer.js">

                <i className="fab fa-twitter text-xl" data-id="9yfl6qezv" data-path="components/Footer.js"></i>
              </a>
              <a
                href="#"
                data-name="social-instagram"
                className="text-gray-400 hover:text-avengers-blue transition-colors duration-300" data-id="v54l220al" data-path="components/Footer.js">

                <i className="fab fa-instagram text-xl" data-id="remqnnxgh" data-path="components/Footer.js"></i>
              </a>
              <a
                href="#"
                data-name="social-youtube"
                className="text-gray-400 hover:text-avengers-red transition-colors duration-300" data-id="w7oqjk6h4" data-path="components/Footer.js">

                <i className="fab fa-youtube text-xl" data-id="02n7p33zs" data-path="components/Footer.js"></i>
              </a>
            </div>
          </div>
          
          {/* Quick links */}
          <div data-name="footer-links" data-id="tyd0icf9q" data-path="components/Footer.js">
            <h3
              data-name="links-title"
              className="text-lg font-bold mb-4 text-white" data-id="uk2n7vc8a" data-path="components/Footer.js">

              Quick Links
            </h3>
            <ul className="space-y-2" data-id="fe8tmqpp2" data-path="components/Footer.js">
              {navLinks.map((link, index) =>
              <li key={index} data-id="nixgzvi8n" data-path="components/Footer.js">
                  <a
                  href={link.path}
                  data-name={`footer-link-${link.name.toLowerCase()}`}
                  className="text-gray-400 hover:text-avengers-gold transition-colors duration-300" data-id="r43z0lsds" data-path="components/Footer.js">

                    {link.name}
                  </a>
                </li>
              )}
            </ul>
          </div>
          
          {/* Contact info */}
          <div data-name="footer-contact" data-id="lc6dgc85v" data-path="components/Footer.js">
            <h3
              data-name="contact-title"
              className="text-lg font-bold mb-4 text-white" data-id="6qat2ki8n" data-path="components/Footer.js">

              Contact Us
            </h3>
            <ul className="space-y-3" data-id="ywvfuvevq" data-path="components/Footer.js">
              <li
                data-name="contact-email"
                className="flex items-start" data-id="vg4lo437c" data-path="components/Footer.js">

                <i className="fas fa-envelope text-avengers-red mt-1 mr-3" data-id="eurpqzago" data-path="components/Footer.js"></i>
                <span className="text-gray-400" data-id="pxmjx3smf" data-path="components/Footer.js">info@avengers-universe.com</span>
              </li>
              <li
                data-name="contact-phone"
                className="flex items-start" data-id="09ohig255" data-path="components/Footer.js">

                <i className="fas fa-phone text-avengers-red mt-1 mr-3" data-id="l2pwod1ap" data-path="components/Footer.js"></i>
                <span className="text-gray-400" data-id="32amityp1" data-path="components/Footer.js">+1 (555) 123-4567</span>
              </li>
              <li
                data-name="contact-address"
                className="flex items-start" data-id="7avzt92bg" data-path="components/Footer.js">

                <i className="fas fa-map-marker-alt text-avengers-red mt-1 mr-3" data-id="0lln79se7" data-path="components/Footer.js"></i>
                <span className="text-gray-400" data-id="c0aidcbbl" data-path="components/Footer.js">890 Fifth Avenue, Manhattan, New York</span>
              </li>
            </ul>
          </div>
        </div>
        
        <hr className="border-gray-800 my-8" data-id="vh4q8pl7u" data-path="components/Footer.js" />
        
        {/* Bottom footer */}
        <div
          data-name="footer-bottom"
          className="flex flex-col md:flex-row justify-between items-center" data-id="i9fx7lg4v" data-path="components/Footer.js">

          <div
            data-name="footer-copyright"
            className="text-gray-500 text-sm mb-4 md:mb-0" data-id="s54c82pxa" data-path="components/Footer.js">

            &copy; {new Date().getFullYear()} Avengers Universe. All rights reserved.
          </div>
          <div
            data-name="footer-legal"
            className="flex flex-wrap justify-center gap-4 text-sm" data-id="9hdeegqvt" data-path="components/Footer.js">

            <a
              href="#"
              data-name="legal-terms"
              className="text-gray-500 hover:text-white transition-colors duration-300" data-id="8lar94cp0" data-path="components/Footer.js">

              Terms of Service
            </a>
            <a
              href="#"
              data-name="legal-privacy"
              className="text-gray-500 hover:text-white transition-colors duration-300" data-id="lpd8ix6p7" data-path="components/Footer.js">

              Privacy Policy
            </a>
            <a
              href="#"
              data-name="legal-cookies"
              className="text-gray-500 hover:text-white transition-colors duration-300" data-id="px9ezz0in" data-path="components/Footer.js">

              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>);

}