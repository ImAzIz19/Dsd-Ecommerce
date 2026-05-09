import React, { useState, useEffect } from 'react';
import useAxiosPrivate from '../../../_hooks/useAxiosPrivate';

const UserList = () => {
  const axiosPrivate = useAxiosPrivate();

  const [users, setUsers] = useState([]);
  const [expandedUsers, setExpandedUsers] = useState({});

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const fetchUsers = async () => {
      try {
        const response = await axiosPrivate.get('/users', {
          signal: controller.signal,
        });
        if (isMounted) {
          setUsers(response.data);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchUsers();
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [axiosPrivate]);

  const handleRoleChange = async (id, newRole) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user._id === id ? { ...user, roles: { ...user.roles, Admin: newRole === 'Admin' ? 1 : undefined } } : user
      )
    );

    try {
      await axiosPrivate.put('/users', { _id: id, roles: { Admin: newRole === 'Admin' ? 1 : undefined } });
    } catch (error) {
      console.error('Error updating user role:', error);
      setUsers((prevUsers) =>
        prevUsers.map((user) =>
          user._id === id ? { ...user, roles: { ...user.roles, Admin: prevUsers.find(u => u._id === id).roles.Admin } } : user
        )
      );
    }
  };

  const toggleExpand = (id) => {
    setExpandedUsers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">User List</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 table-auto">
          <thead>
            <tr className="w-full bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
              <th className="py-3 px-6 text-left">Username</th>
              <th className="py-3 px-6 text-left">Email</th>
              <th className="py-3 px-6 text-left">Role</th>
              <th className="py-3 px-6 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 text-sm font-light">
            {users.map((user) => (
              <React.Fragment key={user._id}>
                <tr className="border-b border-gray-200 hover:bg-gray-100">
                  <td className="py-3 px-6 text-left whitespace-nowrap">{user.username}</td>
                  <td className="py-3 px-6 text-left">{user.email}</td>
                  <td className="py-3 px-6 text-left">
                    <select
                      value={user.roles.Admin ? 'Admin' : 'User'}
                      onChange={(e) => handleRoleChange(user._id, e.target.value)}
                      className="bg-gray-200 border border-gray-300 text-gray-600 py-1 px-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="User">User</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </td>
                  <td className="py-3 px-6 text-left">
                    <button
                      onClick={() => toggleExpand(user._id)}
                      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-200"
                    >
                      {expandedUsers[user._id] ? 'Show Less' : 'Show More'}
                    </button>
                  </td>
                </tr>
                {expandedUsers[user._id] && (
                  <tr className="border-b border-gray-200 bg-gray-100">
                    <td className="py-3 px-6" colSpan="4">
                      <div className="text-sm text-gray-700">
                        <p className="font-JosefinSans">Roles: {user.roles.Admin ? 'Admin' : 'User'}</p>
                        <p className="font-JosefinSans">Created At: {new Date(user.createdAt).toLocaleDateString()}</p>
                        <p className="font-JosefinSans">Last Login: {new Date(user.lastLogin).toLocaleDateString()}</p>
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

export default UserList;
