import { getServerSession } from 'next-auth';
import { authOptions } from '../api/auth/[...nextauth]/route';
import prisma from '@/lib/prisma'; // Import the Prisma client
import AddCustomerForm from './AddCustomerForm';

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  console.log('Session:', session); // Debug session

  if (!session) {
    return <p className="text-red-500 text-center mt-4">Access denied. Please log in.</p>;
  }

  // Fetch customers directly from Prisma
  let customers = [];
  try {
    customers = await prisma.customers.findMany({
      where: { user_id: Number(session.user.id) }, // Filter by the logged-in user's ID
    });
    console.log('Fetched customers:', customers); // Debug data
  } catch (error) {
    console.error('Prisma error:', error); // Debug error
    const errorMessage = typeof error === 'object' && error !== null && 'message' in error ? (error as { message: string }).message : String(error);
    return <p className="text-red-500 text-center mt-4">Error loading customers: {errorMessage}</p>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Customer Dashboard</h1>
      <div className="max-w-4xl mx-auto">
        {/* Customer List */}
        <div className="bg-white shadow-md rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Customers</h2>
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
                {customers.map((customer) => (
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