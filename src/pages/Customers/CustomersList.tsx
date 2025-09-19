import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, MoreVertical, Download } from 'lucide-react';
import { useTable } from '../../hooks/useTable';
import { mockCustomers } from '../../data/mockData';
import { TableColumn } from '../../types';
import Table from '../../components/UI/Table';
import SearchFilter from '../../components/UI/SearchFilter';
import Button from '../../components/UI/Button';

const CustomersList: React.FC = () => {
  const [customers, setCustomers] = useState(mockCustomers);
  const [showActionDropdown, setShowActionDropdown] = useState<string | null>(null);

  const columns: TableColumn[] = [
    { key: 'id', label: 'ID', sortable: true, width: '80px' },
    { key: 'fullName', label: 'Full Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'phone', label: 'Phone', sortable: true },
    { key: 'city', label: 'City', sortable: true },
    { key: 'currentSubject', label: 'Subject', sortable: true },
    { key: 'createdAt', label: 'Created At', sortable: true }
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
  } = useTable(customers, 10);

  const handleBulkAction = (action: 'edit' | 'delete') => {
    if (selectedItems.size === 0) return;

    if (action === 'delete') {
      if (confirm(`Are you sure you want to delete ${selectedItems.size} customer(s)?`)) {
        const updatedCustomers = customers.filter(customer => !selectedItems.has(customer.id));
        setCustomers(updatedCustomers);
      }
    }
  };

  const handleExportCSV = () => {
    const headers = columns.map(col => col.label).join(',');
    const rows = customers.map(customer => 
      columns.map(col => customer[col.key as keyof typeof customer]).join(',')
    );
    const csv = [headers, ...rows].join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'customers.csv';
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Customers</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your customer database
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={handleExportCSV}>
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Link to="/dashboard/customers/add">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Customer
            </Button>
          </Link>
        </div>
      </div>

      <SearchFilter
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        placeholder="Search customers..."
      />

      {selectedItems.size > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-700">
              {selectedItems.size} customer(s) selected
            </span>
            <div className="flex items-center space-x-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleBulkAction('edit')}
              >
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={() => handleBulkAction('delete')}
              >
                <Trash2 className="w-4 h-4 mr-1" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}

      <Table
        columns={columns}
        data={paginatedData}
        selectedItems={selectedItems}
        onSelectItem={toggleSelectItem}
        onSelectAll={toggleSelectAll}
        paginationInfo={paginationInfo}
        onPageChange={goToPage}
      />
    </div>
  );
};

export default CustomersList;