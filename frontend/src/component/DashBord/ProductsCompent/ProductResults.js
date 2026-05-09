import React from 'react';

const ProductResults = ({ products, onDelete, onUpdate }) => {
  if (products.length === 0) {
    return (
      <div className="max-w-3xl mx-auto p-4 bg-white rounded shadow-md">
        <p className="text-center text-lg text-gray-700">No product found</p>
      </div>
    );
  }
  return (
    <div className="max-w-3xl mx-auto p-4 bg-white rounded shadow-md">
      <h2 className="text-xl font-bold mb-4">Search Results</h2>
      <ul className="space-y-4">
        {products.map((product) => (
          <li 
            key={product._id} 
            className="flex items-center justify-between p-4 border border-gray-200 rounded-md"
          >
            <div className="flex items-center space-x-4">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-16 h-16 object-cover rounded"
              />
              <span className="text-lg font-medium text-gray-800">{product.name}</span>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => onUpdate(product._id)}
                className="px-4 py-2 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Update
              </button>
              <button
                onClick={() => onDelete(product._id)}
                className="px-4 py-2 text-sm text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductResults;
