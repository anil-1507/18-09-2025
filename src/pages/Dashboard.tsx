import React from 'react';
import { Link } from 'react-router-dom';
import { Users, ShoppingCart, HelpCircle, TrendingUp, DollarSign, CheckCircle, Clock } from 'lucide-react';
import { mockCustomers, mockOrders, mockQuestions } from '../data/mockData';

const Dashboard: React.FC = () => {
  const totalCustomers = mockCustomers.length;
  const totalOrders = mockOrders.length;
  const paidOrders = mockOrders.filter(order => order.status === 'paid').length;
  const pendingOrders = mockOrders.filter(order => order.status === 'pending').length;
  const totalRevenue = mockOrders
    .filter(order => order.status === 'paid')
    .reduce((sum, order) => sum + order.fees, 0);
  const averageOrderValue = paidOrders > 0 ? totalRevenue / paidOrders : 0;
  const paymentRate = totalOrders > 0 ? (paidOrders / totalOrders) * 100 : 0;

  const liveQuestions = mockQuestions.filter(q => q.status === 'live').length;
  const reviewQuestions = mockQuestions.filter(q => q.status === 'review').length;

  const stats = [
    {
      title: 'Total Customers',
      value: totalCustomers,
      icon: Users,
      color: 'blue',
      link: '/dashboard/customers'
    },
    {
      title: 'Total Orders',
      value: totalOrders,
      icon: ShoppingCart,
      color: 'green',
      link: '/dashboard/orders'
    },
    {
      title: 'Live Questions',
      value: liveQuestions,
      icon: HelpCircle,
      color: 'purple',
      link: '/dashboard/questions'
    },
    {
      title: 'Total Revenue',
      value: `$${totalRevenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'emerald',
      link: '/dashboard/orders'
    }
  ];

  const orderStats = [
    {
      label: 'Paid Orders',
      value: paidOrders,
      icon: CheckCircle,
      color: 'green'
    },
    {
      label: 'Pending Orders',
      value: pendingOrders,
      icon: Clock,
      color: 'yellow'
    },
    {
      label: 'Payment Rate',
      value: `${paymentRate.toFixed(1)}%`,
      icon: TrendingUp,
      color: 'blue'
    },
    {
      label: 'Avg Order Value',
      value: `$${averageOrderValue.toFixed(2)}`,
      icon: DollarSign,
      color: 'purple'
    }
  ];

  const recentOrders = mockOrders.slice(-5).reverse();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-600">
          Welcome back! Here's what's happening with your business today.
        </p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'bg-blue-500',
            green: 'bg-green-500',
            purple: 'bg-purple-500',
            emerald: 'bg-emerald-500'
          };

          return (
            <Link
              key={index}
              to={stat.link}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center">
                <div className={`${colorClasses[stat.color as keyof typeof colorClasses]} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Order Statistics */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {orderStats.map((stat, index) => {
            const Icon = stat.icon;
            const colorClasses = {
              green: 'text-green-600 bg-green-100',
              yellow: 'text-yellow-600 bg-yellow-100',
              blue: 'text-blue-600 bg-blue-100',
              purple: 'text-purple-600 bg-purple-100'
            };

            return (
              <div key={index} className="flex items-center p-4 rounded-lg border border-gray-100">
                <div className={`p-2 rounded-lg ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="ml-3">
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-lg font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
          <Link
            to="/dashboard/orders"
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            View all →
          </Link>
        </div>
        <div className="space-y-3">
          {recentOrders.map((order) => (
            <div key={order.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100">
              <div className="flex-1">
                <p className="font-medium text-gray-900">#{order.id}</p>
                <p className="text-sm text-gray-600">{order.customerName} • {order.subject}</p>
              </div>
              <div className="flex items-center space-x-4">
                <span className="font-medium text-gray-900">${order.fees.toFixed(2)}</span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  order.status === 'paid' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          to="/dashboard/customers/add"
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
        >
          <Users className="w-8 h-8 text-blue-500 mb-3" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Add Customer</h3>
          <p className="text-sm text-gray-600">Register a new customer to the system</p>
        </Link>

        <Link
          to="/dashboard/questions/add"
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
        >
          <HelpCircle className="w-8 h-8 text-purple-500 mb-3" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Add Question</h3>
          <p className="text-sm text-gray-600">Create a new question for the question bank</p>
        </Link>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <TrendingUp className="w-8 h-8 text-green-500 mb-3" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Performance</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Questions in Review:</span>
              <span className="font-medium">{reviewQuestions}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Active Customers:</span>
              <span className="font-medium">{totalCustomers}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;