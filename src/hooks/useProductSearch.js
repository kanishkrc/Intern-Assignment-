import { useState, useEffect } from 'react';

const useProductSearch = (limit = 10) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [skip, setSkip] = useState(0);

  // Function to increment skip (triggering the fetch)
  const loadMore = () => {
    setSkip((prev) => prev + limit);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
        const data = await response.json();

        // Append new data to existing list
        setProducts((prev) => [...prev, ...data.products]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [skip, limit]);

  return { products, loading, error, loadMore };
};

export default useProductSearch;