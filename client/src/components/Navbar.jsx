import logo from "../logo.jpeg";

function Navbar() {
  return (
    <header className="navbar">
      <div className="logo-section">
        <img
          src={logo}
          alt="School Logo"
          className="school-logo"
        />

        <h2>Ideal Children's Paradise Public School</h2>
      </div>

      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#admissions">Admissions</a>
        <a href="#gallery">Gallery</a>
        <a href="#dashboard">Dashboard</a>
        <a href="#contact">Contact</a>
        <a href="#login">Login</a>
        <a href="/teacher">Teacher Portal</a>
      </nav>
    </header>
  );
}

export default Navbar;
