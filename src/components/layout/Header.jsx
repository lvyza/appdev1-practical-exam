import { SHOP_NAME, TAGLINE } from "../menu/menuData";
import "./Header.css";


function Header() {
  return (
    <header>
      <h1 className="highlight">{SHOP_NAME}</h1>
      <p>{TAGLINE}</p>
    </header>
  );
}

export default Header;