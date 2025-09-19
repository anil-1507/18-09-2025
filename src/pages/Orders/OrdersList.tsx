import React, { useState } from 'react';
import { Eye, Download, Filter } from 'lucide-react';
import { useTable } from '../../hooks/useTable';
import { mockOrders } from '../../data/mockData';
import { TableColumn } from '../../types';
import Table from '../../components/UI/Table';
import SearchFilter from '../../components/UI/SearchFilter';
import Button from '../../components/UI/Button';

const OrdersList: React.FC = () => {
  const [orders] = useState(mockOrders);

  const columns: TableColumn[] = [
    { key: 'id', label: 'Order ID', sortable: true, width: '100px' },
    { key: 'customerName', label: 'Customer', sortable: true },
    { key: 'subject', label: 'Subject', sortable: true },
    { key: 'createdBy', label: 'Created By', sortable: true },
    { key: 'fees', label: 'Fees', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
    { key: 'createdAt', label: 'Created At', sortable: true },
    { key: 'paidAt', label: 'Paid At', sortable: true }
  ];

  const {
    paginatedData,
    paginationInfo,
    searchTerm,
    setSearchTerm,
    selectedItems,
    toggleSelectItem,
    toggleSelectAll,
    goToPage
  } = useTable(orders, 10);

  const handleExportCSV = () => {
    const headers = columns.map(col => col.label).join(',');
    const rows = orders.map(order => 
      columns.map(col => {
        const value = order[col.key as keyof typeof order];
        if (col.key === 'fees') return `$${value}`;
        if (col.key === 'createdAt' || col.key === 'paidAt') {
          return value ? new Date(value).toLocaleDateString() : '-';
        }
        return value;
      }).join(',')
    );
    const csv = [headers, ...rows].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'orders.csv';
    a.click();
  };

  const totalOrders = orders.length;
  const paidOrders = orders.filter(order => order.status === 'paid').length;
  const pendingOrders = orders.filter(order => order.status === 'pending').length;
  const totalRevenue = orders
    .filter(order => order.status === 'paid')
    .reduce((sum, order) => sum + order.fees, 0);
  const averageOrderValue = paidOrders > 0 ? totalRevenue / paidOrders : 0;
  const paymentRate = totalOrders > 0 ? (paidOrders / totalOrders) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
          <p className="mt-1 text-sm text-gray-600">
            Track and manage all customer orders
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={handleExportCSV}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Order Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-600">Total Orders</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">{totalOrders}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-600">Paid Orders</h3>
          <p className="text-2xl font-bold text-green-600 mt-1">{paidOrders}</p>
          <p className="text-xs text-gray-500 mt-1">{pendingOrders} pending</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-600">Payment Rate</h3>
          <p className="text-2xl font-bold text-blue-600 mt-1">{paymentRate.toFixed(1)}%</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-600">Avg Order Value</h3>
          <p className="text-2xl font-bold text-purple-600 mt-1">${averageOrderValue.toFixed(2)}</p>
          <p className="text-xs text-gray-500 mt-1">Total: ${totalRevenue.toFixed(2)}</p>
        </div>
      </div>

      <SearchFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        placeholder="Search orders..."
      />

      <Table
        columns={columns}
        data={paginatedData}
        selectedItems={selectedItems}
        onSelectItem={toggleSelectItem}
        onSelectAll={toggleSelectAll}
        paginationInfo={paginationInfo}
        onPageChange={goToPage}
      />

      {/* Performance Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Subject Creator Performance</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Creator
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Subject
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Orders
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Success Rate
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {['Mathematics', 'Science', 'History'].map((subject) => {
                const subjectOrders = orders.filter(order => order.subject === subject);
                const subjectRevenue = subjectOrders
                  .filter(order => order.status === 'paid')
                  .reduce((sum, order) => sum + order.fees, 0);
                const successRate = subjectOrders.length > 0 
                  ? (subjectOrders.filter(order => order.status === 'paid').length / subjectOrders.length) * 100 
                  : 0;

                return (
                  <tr key={subject} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      admin
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {subject}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {subjectOrders.length}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${subjectRevenue.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {successRate.toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrdersList;