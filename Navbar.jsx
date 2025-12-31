import { Link } from "react-router-dom";
import './Navbar.css';

const Navbar = () => {
  return (
    <nav>
      
        <Link to="/">
          <li>Home</li>
        </Link>
        <Link to="/Class-comp">
          <li>Learning React</li>
        </Link>
        <ol>
          <div>
            {" "}
            Hooks
            <Link to="/usestate">
              <li>UseState</li>
            </Link>
            <Link to="/useeffect">
              <li>UseEffect</li>
            </Link>
            <Link to="/useeffect-api">
              <li>UseEffectWitAPI</li>
            </Link>
          <li><Link to="/use-ref">useRef</Link></li>
          </div>
        </ol>
        <Link to="/contact">
          <li>Contact</li>
        </Link>
        <Link to="/login">
          <li>Login</li>
        </Link>
      
    </nav>
  );
};
export default Navbar;
