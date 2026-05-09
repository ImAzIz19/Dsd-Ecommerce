import React, { useState, useEffect } from 'react';
import useAxiosPrivate from '../../../_hooks/useAxiosPrivate';

const OrderList = () => {
  const axiosPrivate = useAxiosPrivate();

  const [orders, setOrders] = useState([]);
  const [expandedOrders, setExpandedOrders] = useState({});
  console.log(orders);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchOrders = async () => {
      try {
        const response = await axiosPrivate.get('/orders', {
          signal: controller.signal,
        });
        if (isMounted) {
          setOrders(response.data);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchOrders();
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [axiosPrivate]);

  const handleStatusChange = async (id, newStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order._id === id ? { ...order, status: newStatus } : order
      )
    );

    try {
      await axiosPrivate.put('/orders', { _id: id, status: newStatus });
    } catch (error) {
      console.error('Error updating order status:', error);
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === id ? { ...order, status: prevOrders.find(o => o._id === id).status } : order
        )
      );
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-green-200 text-green-600';
      case 'Delivered':
        return 'bg-blue-200 text-blue-600';
      case 'Not Confirmed':
        return 'bg-red-200 text-red-600';
      default:
        return '';
    }
  };

  const toggleExpand = (id) => {
    setExpandedOrders((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Order List</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 table-auto">
          <thead>
            <tr className="w-full bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">Nom</th>
              <th className="py-3 px-6 text-left">Prenom</th>
              <th className="py-3 px-6 text-left">Telephone</th>
              <th className="py-3 px-6 text-left">Status</th>
              <th className="py-3 px-6 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {orders.map((order) => (
              <React.Fragment key={order._id}>
                <tr className="border-b border-gray-200 hover:bg-gray-100">
                  <td className="py-3 px-6 text-left whitespace-nowrap">{order.nom}</td>
                  <td className="py-3 px-6 text-left">{order.prenom}</td>
                  <td className="py-3 px-6 text-left">{order.telephone}</td>
                  <td className="py-3 px-6 text-left">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      className={`bg-gray-200 border border-gray-300 text-gray-600 py-1 px-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${getStatusClass(order.status)}`}
                    >
                      <option className="bg-green-200 text-green-600" value="Confirmed">
                        Confirmed
                      </option>
                      <option className="bg-blue-200 text-blue-600" value="Delivered">
                        Delivered
                      </option>
                      <option className="bg-red-200 text-red-600" value="Not Confirmed">
                        Not Confirmed
                      </option>
                    </select>
                  </td>
                  <td className="py-3 px-6 text-left">
                    <button
                      onClick={() => toggleExpand(order._id)}
                      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-200"
                    >
                      {expandedOrders[order._id] ? 'Show Less' : 'Show More'}
                    </button>
                  </td>
                </tr>
                {expandedOrders[order._id] && (
                  <tr className="border-b border-gray-200 bg-gray-100">
                    <td className="py-3 px-6" colSpan="5">
                      <div className="text-sm text-gray-700">
                        <p className='font-JosefinSans'>Email: {order.email}</p>
                        <p className='font-JosefinSans'>Code Postal: {order.codePostal}</p>
                        <p className='font-JosefinSans'>Ville: {order.ville}</p>
                        <p className='font-JosefinSans'>Rue: {order.rue}</p>
                        <div className='font-JosefinSans'>
                          <h3 className="font-bold mb-2">Purchased Items:</h3>
                          {order.Order.length > 0 ? (
                            order.Order.map((item, index) => (
                              <div key={index} className="mb-2 border p-2 rounded bg-white shadow">
                                <img src={item.img} alt={item.Name} className="w-16 h-16 object-cover mb-2" />
                                <p>Name: {item.Name}</p>
                                <p>Price: {item.Prix}</p>
                                <p>Dimension: {item.dimension}</p>
                                <p>Quantity: {item.Num}</p>
                              </div>
                            ))
                          ) : (
                            <p>No items purchased.</p>
                          )}
                        </div>
                        <p className='font-JosefinSans'>Order Sum: {order.orderSum}</p>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderList;
