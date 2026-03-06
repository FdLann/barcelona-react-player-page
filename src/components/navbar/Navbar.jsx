import { Link } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  return (
    <nav className="nav">
      <h2>FC Barcelona</h2>

      <div className="menu">
        <Link to="/" className="link">
          Skuad
        </Link>
        <Link to="/tentang" className="link">
          Tentang
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
