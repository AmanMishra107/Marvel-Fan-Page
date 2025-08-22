// Navbar component
function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  // Handle scroll event to change navbar appearance
  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav
      data-name="navbar"
      className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ?
      'bg-black bg-opacity-90 shadow-lg py-2' :
      'bg-transparent py-4'}`
      } data-id="q94copn0t" data-path="components/Navbar.js">

      <div className="container-custom mx-auto px-4 flex justify-between items-center" data-id="cm97n5vca" data-path="components/Navbar.js">
        {/* Logo */}
        <a
          href="#home"
          data-name="logo-link"
          className="flex items-center" data-id="dcc79ue60" data-path="components/Navbar.js">

          <div
            data-name="logo"
            className="text-3xl font-bold logo-animation flex items-center" data-id="e0vd9hm83" data-path="components/Navbar.js">

            <span className="text-avengers-red" data-id="9clk45m0l" data-path="components/Navbar.js">A</span>
            <span className="text-white" data-id="lx9yuqnq8" data-path="components/Navbar.js">vengers</span>
            <span className="text-avengers-blue ml-1" data-id="p3g830lkl" data-path="components/Navbar.js">Universe</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div
          data-name="desktop-nav"
          className="hidden md:flex items-center space-x-8" data-id="43q1km8iw" data-path="components/Navbar.js">

          {navLinks.map((link, index) =>
          <a
            key={index}
            href={link.path}
            data-name={`nav-link-${link.name.toLowerCase()}`}
            className="text-white hover:text-avengers-gold transition-colors duration-300 font-medium" data-id="xmrl9fj45" data-path="components/Navbar.js">

              {link.name}
            </a>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          data-name="mobile-menu-button"
          className="md:hidden text-white focus:outline-none"
          onClick={toggleMenu} data-id="v7pel8mex" data-path="components/Navbar.js">

          <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl`} data-id="4bv5gtitb" data-path="components/Navbar.js"></i>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        data-name="mobile-nav"
        className={`md:hidden bg-black bg-opacity-95 overflow-hidden transition-all duration-300 ${
        isOpen ? 'max-h-screen py-4' : 'max-h-0'}`
        } data-id="9iptnrgt0" data-path="components/Navbar.js">

        <div className="container-custom mx-auto px-4 flex flex-col space-y-4" data-id="ggtlkr9tc" data-path="components/Navbar.js">
          {navLinks.map((link, index) =>
          <a
            key={index}
            href={link.path}
            data-name={`mobile-nav-link-${link.name.toLowerCase()}`}
            className="text-white hover:text-avengers-gold transition-colors duration-300 py-2 font-medium"
            onClick={() => setIsOpen(false)} data-id="x2xcl0vo1" data-path="components/Navbar.js">

              {link.name}
            </a>
          )}
        </div>
      </div>
    </nav>);

}