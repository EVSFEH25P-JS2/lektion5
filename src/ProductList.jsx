import { useEffect, useState } from "react";
import { apiSearchProducts } from "./api";

function ProductList() {
  const [searchInput, setSearchInput] = useState("");
  // Alternativ lösning till sökning
  // const [searchQuery, setSearchQuery] = useState("");
  // 'null' innebär att den laddar
  const [products, setProducts] = useState(null);
  // 'null' innebär att det INTE är ett fel
  const [error, setError] = useState(null);

  const fetchProducts = () => {
    apiSearchProducts(searchInput)
      .then((response) => setProducts(response))
      .catch((err) => setError(err.message));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Alternativ lösning till sökning
  /*useEffect(() => {
    fetchProducts();
  }, [searchQuery]);*/

  const runSearch = () => {
    setProducts(null);
    setError(null);
    fetchProducts();
    // Alternativ lösning till sökning
    // setSearchQuery(searchInput);
  };

  let content = null;

  if (error) {
    content = <p>Fel: {error}</p>;
  } else if (!products) {
    content = <p>Laddar...</p>;
  } else if (products.length === 0) {
    content = <p>Inga produkter hittades</p>;
  } else {
    content = (
      <div>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    );
  }

  return (
    <div>
      <h1>Produkter</h1>

      <div>
        <input
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
          placeholder="Sök bland produkter..."
        />
        <button onClick={runSearch}>Sök</button>
      </div>

      {content}
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <article>
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <span>{product.price} kr</span>
    </article>
  );
}

export default ProductList;
