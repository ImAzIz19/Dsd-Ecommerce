export const filterProductsByPrice = (products, minPrice, maxPrice) => {
    return products.filter(product => product.price >= minPrice && product.price <= maxPrice);
};
export const sortProducts = (products, sortOption) => {
    return products.sort((a, b) => {
      if (sortOption === "asc") {
        return a.price - b.price;
      } else if (sortOption === "desc") {
        return b.price - a.price;
      } else {
        return 0;
      }
    });
};