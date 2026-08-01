function MenuItem({ name, description, price }) {
  function getRating() {
    return "⭐⭐⭐⭐⭐";
  }

  const shop = "Coffee";
  const category = "Menu";
  const available = true;

  return (
    <section>
      <h2>{name}</h2>

      <p>{description}</p>

      {/* Function called inline */}
      <p>Rating: {getRating()}</p>

      {/* String assembled from variables */}
      <p>{`${shop} ${category}`}</p>

      {/* Numeric expression */}
      <p>Price with VAT: ₱{price + 20}</p>

      {/* Ternary expression */}
      <p>{available ? "Available" : "Out of Stock"}</p>
    </section>
  );
}

export default MenuItem;