import { useEffect, useRef } from 'react';
import useProductSearch from './hooks/useProductSearch';
import ProductTable from './components/ProductTable';
import LoadingSpinner from './components/LoadingSpinner';

function App() {
  // 1. Use the Custom Hook
  const { products, loading, error, loadMore } = useProductSearch();
  
  // 2. Observer Logic (Stays here or moves to a separate hook if you want to be fancy)
  const observerTarget = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          loadMore();
        }
      },
      { threshold: 1.0 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => {
      if (observerTarget.current) {
        observer.unobserve(observerTarget.current);
      }
    };
  }, [loading, loadMore]);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Product List</h1>

      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      
      {/* The UI is now handled by dedicated components */}
      <ProductTable products={products} />

      {/* The invisible observer target */}
      <div ref={observerTarget} style={{ height: '20px', marginTop: '10px' }}>
        {loading && <LoadingSpinner />}
      </div>
    </div>
  );
}

export default App;