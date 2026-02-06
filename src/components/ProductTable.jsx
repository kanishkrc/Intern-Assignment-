import ProductRow from './ProductRow';

const ProductTable = ({ products }) => {
  return (
    <table border="1" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
      <thead>
        <tr style={{ background: '#f4f4f4', textAlign: 'left' }}>
          <th style={{ padding: '10px' }}>Title</th>
          <th style={{ padding: '10px' }}>Brand</th>
          <th style={{ padding: '10px' }}>Category</th>
          <th style={{ padding: '10px' }}>Price</th>
          <th style={{ padding: '10px' }}>Rating</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <ProductRow key={product.id} product={product} />
        ))}
      </tbody>
    </table>
  );
};

export default ProductTable;