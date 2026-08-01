import MenuItem from "./MenuItem";
import Divider from "./Divider";

function Menu() {
  return (
    <>
      <MenuItem
        name="Espresso"
        description="Strong and bold coffee."
      />

      <Divider />

      <MenuItem
        name="Cappuccino"
        description="Espresso with steamed milk."
      />

      <Divider />

      <MenuItem
        name="Latte"
        description="Smooth espresso with milk."
      />
    </>
  );
}

export default Menu;