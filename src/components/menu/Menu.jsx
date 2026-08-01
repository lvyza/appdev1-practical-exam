import MenuItem from "./MenuItem";
import Divider from "./Divider";

function Menu() {
  return (
    <>
      <MenuItem
        name="Espresso"
        description="Strong and bold coffee."
        price={120}
      />

      <Divider />

      <MenuItem
        name="Cappuccino"
        description="Espresso with steamed milk."
        price={150}
      />

      <Divider />

      <MenuItem
        name="Latte"
        description="Smooth espresso with milk."
        price={170}
      />
    </>
  );
}

export default Menu;