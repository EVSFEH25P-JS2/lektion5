async function apiSearchProducts(search) {
  await delay(2000);

  if (Math.random() < 0.5) {
    throw new Error("Failed to search products");
  }

  const response = await fetch(
    "https://dummyjson.com/products/search?q=" + search,
  );

  if (!response.ok) {
    throw new Error("Failed to search products");
  }

  const products = await response.json();
  return products.products;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export { apiSearchProducts };
