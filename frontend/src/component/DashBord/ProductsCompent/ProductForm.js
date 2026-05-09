import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import useAxiosPrivate from "../../../_hooks/useAxiosPrivate";

const ProductForm = ({ product, onUpdateSubmit }) => {
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    price: '',
    popularitee: '',
    note_moyenne: '',
    createdAt: '',
    image: '',
    chategory: '',
    dimensions: [{ dim: '', prix: '' }],
    plan: ''
  });

  const axiosPrivate = useAxiosPrivate();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (product) {
      setFormData({
        ...product,
        createdAt: product.createdAt.toISOString().slice(0, 10),
        dimensions: product.dimensions || [{ dim: '', prix: '' }],
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleDimensionChange = (index, e) => {
    const { name, value } = e.target;
    const dimensions = [...formData.dimensions];
    dimensions[index][name] = value;
    setFormData({
      ...formData,
      dimensions,
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({
        ...formData,
        image: URL.createObjectURL(file),
      });
    }
  };

  const handlePlanChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({
        ...formData,
        plan: URL.createObjectURL(file),
      });
    }
  };

  const addDimension = () => {
    setFormData({
      ...formData,
      dimensions: [...formData.dimensions, { dim: '', prix: '' }],
    });
  };

  const removeDimension = (index) => {
    const dimensions = formData.dimensions.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      dimensions,
    });
  };

  const handleClear = () => {
    setFormData({
      id: '',
      name: '',
      price: '',
      popularitee: '',
      note_moyenne: '',
      createdAt: '',
      image: '',
      chategory: '',
      dimensions: [{ dim: '', prix: '' }],
      plan: ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (product?._id) {
      onUpdateSubmit(formData);
    }else{
    if (!formData.name || !formData.price || !formData.popularitee || !formData.note_moyenne) {
      alert('Please fill in all required fields');
      return;
    }

    const preparedData = {
      ...formData,
      createdAt: new Date(formData.createdAt),
      price: parseFloat(formData.price),
      note_moyenne: parseFloat(formData.note_moyenne),
      dimensions: formData.dimensions.map((dim) => ({
        ...dim,
        prix: parseFloat(dim.prix),
      })),
    };

    try {
      const response = await axiosPrivate.post('/products', JSON.stringify(preparedData), {
        headers: { 'Content-Type': 'application/json' },
      });

      console.log('Product added successfully:', response.data);
      handleClear();

    } catch (error) {
      console.error('Error adding product:', error);
      alert('An error occurred while adding the product. Please try again.');
      navigate('/mon-Compte', { state: { from: location }, replace: true });
    }
  }
  };

  return (
    <div className="lg:w-[50%] p-4 mt-20 lg:mt-5 lg:ml-8 bg-white rounded-lg shadow-md max-h-[90vh] overflow-y-auto">
      <h2 className="text-xl font-bold mb-4">{formData._id ? 'Update' : 'Add New'} Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Price</label>
          <input
            type="text"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Popularitee</label>
          <input
            type="text"
            name="popularitee"
            value={formData.popularitee}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Note Moyenne</label>
          <input
            type="number"
            name="note_moyenne"
            value={formData.note_moyenne}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Created At</label>
          <input
            type="date"
            name="createdAt"
            value={formData.createdAt}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Image</label>
          <input
            type="file"
            name="image"
            onChange={handleImageChange}
            required
            className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100"
          />
          {formData.image && (
            <img src={formData.image} alt="Product" className="mt-2 w-32 h-32 object-cover" />
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Plan Image</label>
          <input
            type="file"
            name="plan"
            onChange={handlePlanChange}
            required
            className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-600 hover:file:bg-indigo-100"
          />
          {formData.plan && (
            <img src={formData.plan} alt="Plan" className="mt-2 w-32 h-32 object-cover" />
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Category</label>
          <input
            type="text"
            name="chategory"
            value={formData.chategory}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Dimensions</label>
          {formData.dimensions.map((dimension, index) => (
            <div key={index} className="flex space-x-2 mb-2">
              <input
                type="text"
                name="dim"
                value={dimension.dim}
                onChange={(e) => handleDimensionChange(index, e)}
                placeholder="Dimension"
                required
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              <input
                type="number"
                name="prix"
                value={dimension.prix}
                onChange={(e) => handleDimensionChange(index, e)}
                placeholder="Price"
                required
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
              <button
                type="button"
                onClick={() => removeDimension(index)}
                className="text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addDimension}
            className="w-full py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Add Dimension
          </button>
        </div>
        <div className="flex space-x-2">
          <button
            type="submit"
            className="w-full py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            {formData._id ? 'Update' : 'Add'} Product
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="w-full py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
