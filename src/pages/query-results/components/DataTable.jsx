import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const DataTable = ({ 
  data = [],
  onRowClick,
  onSort,
  onFilter
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortField, setSortField] = useState('month');
  const [sortDirection, setSortDirection] = useState('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterColumn, setFilterColumn] = useState('all');

  // Mock data for the table
  const mockData = [
    { 
      id: 1, 
      month: 'July 2023', 
      revenue2023: 2400000, 
      revenue2024: 2800000, 
      growth: 16.7, 
      transactions: 1250, 
      avgOrderValue: 1920,
      region: 'North America'
    },
    { 
      id: 2, 
      month: 'August 2023', 
      revenue2023: 2600000, 
      revenue2024: 3100000, 
      growth: 19.2, 
      transactions: 1380, 
      avgOrderValue: 2246,
      region: 'North America'
    },
    { 
      id: 3, 
      month: 'September 2023', 
      revenue2023: 2800000, 
      revenue2024: 3300000, 
      growth: 17.9, 
      transactions: 1420, 
      avgOrderValue: 2324,
      region: 'North America'
    },
    { 
      id: 4, 
      month: 'July 2024', 
      revenue2023: 2400000, 
      revenue2024: 2800000, 
      growth: 16.7, 
      transactions: 1250, 
      avgOrderValue: 2240,
      region: 'Europe'
    },
    { 
      id: 5, 
      month: 'August 2024', 
      revenue2023: 2600000, 
      revenue2024: 3100000, 
      growth: 19.2, 
      transactions: 1380, 
      avgOrderValue: 2246,
      region: 'Europe'
    },
    { 
      id: 6, 
      month: 'September 2024', 
      revenue2023: 2800000, 
      revenue2024: 3300000, 
      growth: 17.9, 
      transactions: 1420, 
      avgOrderValue: 2324,
      region: 'Asia Pacific'
    }
  ];

  const tableData = data?.length > 0 ? data : mockData;

  const columns = [
    { key: 'month', label: 'Month', sortable: true },
    { key: 'revenue2023', label: '2023 Revenue', sortable: true, format: 'currency' },
    { key: 'revenue2024', label: '2024 Revenue', sortable: true, format: 'currency' },
    { key: 'growth', label: 'Growth %', sortable: true, format: 'percentage' },
    { key: 'transactions', label: 'Transactions', sortable: true, format: 'number' },
    { key: 'avgOrderValue', label: 'Avg Order Value', sortable: true, format: 'currency' },
    { key: 'region', label: 'Region', sortable: true }
  ];

  const itemsPerPageOptions = [
    { value: 5, label: '5 per page' },
    { value: 10, label: '10 per page' },
    { value: 25, label: '25 per page' },
    { value: 50, label: '50 per page' }
  ];

  const filterOptions = [
    { value: 'all', label: 'All Columns' },
    { value: 'month', label: 'Month' },
    { value: 'region', label: 'Region' }
  ];

  // Filtering and sorting logic
  const filteredAndSortedData = useMemo(() => {
    let filtered = tableData;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered?.filter(row => {
        if (filterColumn === 'all') {
          return Object.values(row)?.some(value => 
            value?.toString()?.toLowerCase()?.includes(searchTerm?.toLowerCase())
          );
        } else {
          return row?.[filterColumn]?.toString()?.toLowerCase()?.includes(searchTerm?.toLowerCase());
        }
      });
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      let aVal = a?.[sortField];
      let bVal = b?.[sortField];
      
      if (typeof aVal === 'string') {
        aVal = aVal?.toLowerCase();
        bVal = bVal?.toLowerCase();
      }
      
      if (sortDirection === 'asc') {
        return aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      } else {
        return aVal > bVal ? -1 : aVal < bVal ? 1 : 0;
      }
    });

    return filtered;
  }, [tableData, searchTerm, filterColumn, sortField, sortDirection]);

  // Pagination logic
  const totalPages = Math.ceil(filteredAndSortedData?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredAndSortedData?.slice(startIndex, startIndex + itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
    if (onSort) {
      onSort(field, sortDirection === 'asc' ? 'desc' : 'asc');
    }
  };

  const formatValue = (value, format) => {
    switch (format) {
      case 'currency':
        return `$${(value / 1000000)?.toFixed(1)}M`;
      case 'percentage':
        return `${value}%`;
      case 'number':
        return value?.toLocaleString();
      default:
        return value;
    }
  };

  const getSortIcon = (field) => {
    if (sortField !== field) return 'ArrowUpDown';
    return sortDirection === 'asc' ? 'ArrowUp' : 'ArrowDown';
  };

  return (
    <div className="bg-surface border border-border rounded-lg shadow-elevation-1">
      {/* Table Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between p-6 border-b border-border">
        <div className="mb-4 lg:mb-0">
          <h3 className="text-lg font-semibold text-text-primary mb-1">
            Detailed Data View
          </h3>
          <p className="text-sm text-text-secondary">
            {filteredAndSortedData?.length} records found
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
          <div className="flex items-center space-x-2">
            <Select
              options={filterOptions}
              value={filterColumn}
              onChange={setFilterColumn}
              placeholder="Filter by"
              className="w-32"
            />
            <Input
              type="search"
              placeholder="Search data..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-48"
            />
          </div>
          <Select
            options={itemsPerPageOptions}
            value={itemsPerPage}
            onChange={setItemsPerPage}
            className="w-32"
          />
        </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              {columns?.map((column) => (
                <th
                  key={column?.key}
                  className={`px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider ${
                    column?.sortable ? 'cursor-pointer hover:bg-accent/5' : ''
                  }`}
                  onClick={() => column?.sortable && handleSort(column?.key)}
                >
                  <div className="flex items-center space-x-1">
                    <span>{column?.label}</span>
                    {column?.sortable && (
                      <Icon 
                        name={getSortIcon(column?.key)} 
                        size={14} 
                        className={sortField === column?.key ? 'text-accent' : 'text-text-secondary'} 
                      />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginatedData?.map((row, index) => (
              <tr
                key={row?.id || index}
                onClick={() => onRowClick && onRowClick(row)}
                className={`hover:bg-accent/5 transition-colors duration-150 ${
                  onRowClick ? 'cursor-pointer' : ''
                }`}
              >
                {columns?.map((column) => (
                  <td key={column?.key} className="px-6 py-4 whitespace-nowrap text-sm text-text-primary">
                    {formatValue(row?.[column?.key], column?.format)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 border-t border-border">
        <div className="text-sm text-text-secondary mb-4 sm:mb-0">
          Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredAndSortedData?.length)} of {filteredAndSortedData?.length} results
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="ChevronLeft"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          />
          
          <div className="flex items-center space-x-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = i + 1;
              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setCurrentPage(pageNum)}
                >
                  {pageNum}
                </Button>
              );
            })}
          </div>
          
          <Button
            variant="outline"
            size="sm"
            iconName="ChevronRight"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          />
        </div>
      </div>
    </div>
  );
};

export default DataTable;