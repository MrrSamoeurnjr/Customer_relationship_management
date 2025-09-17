
import { getServerSession } from 'next-auth';
import { authOptions } from '../api/auth/[...nextauth]/route';

// Client Component for the form
'use client';

import { useState } from 'react';

function AddCustomerForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    status: 'active',
  });
  const [message, setMessage] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const response = await fetch('/api/customers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      setMessage('Customer added successfully!');
      setFormData({ name: '', email: '', phone: '', company: '', status: 'active' }); // Reset form
    } else {
      const error = await response.json();
      setMessage(`Error: ${error.error || 'Failed to add customer'}`);
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Add New Customer</h2>
      {message && <p className={message.includes('Error') ? 'text-red-500' : 'text-green-500'}>{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Company</label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
        >
          Add Customer
        </button>
      </form>
    </div>
  );
}

// Server Component for the customers page
export default async function CustomersPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return <p className="text-red-500 text-center mt-4">Access denied. Please log in.</p>;
  }

  // Fetch customers (Server-side)
  let customers = [];
  try {
    const response = await fetch('http://localhost:3000/api/customers', {
      cache: 'no-store', // Disable caching for real-time data
    });
    if (!response.ok) throw new Error('Failed to fetch customers');
    customers = await response.json();
  } catch (error) {
    return <p className="text-red-500 text-center mt-4">Error loading customers.</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Customer Management</h1>
      <div className="max-w-4xl mx-auto">
        {/* Customer List */}
        <div className="bg-white shadow-md rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Customer List</h2>
          {customers.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-2 border">Name</th>
                  <th className="p-2 border">Email</th>
                  <th className="p-2 border">Phone</th>
                  <th className="p-2 border">Company</th>
                  <th className="p-2 border">Status</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer: any) => (
                  <tr key={customer.id} className="border-t">
                    <td className="p-2">{customer.name}</td>
                    <td className="p-2">{customer.email || 'N/A'}</td>
                    <td className="p-2">{customer.phone || 'N/A'}</td>
                    <td className="p-2">{customer.company || 'N/A'}</td>
                    <td className="p-2">{customer.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-gray-500">No customers found.</p>
          )}
        </div>

        {/* Add Customer Form */}
        <AddCustomerForm />
      </div>
    </div>
  );
}