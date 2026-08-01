import { SHOP_NAME, TAGLINE } from "../menu/menuData";

function Header() {
  return (
    <header>
      <h1>{SHOP_NAME}</h1>
      <p>{TAGLINE}</p>
      <hr />
    </header>
  );
}

export default Header;