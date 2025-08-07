import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const PendingListingsTable = ({ listings, onApprove, onReject, onViewDetails, onBulkAction }) => {
  const [selectedItems, setSelectedItems] = useState([]);
  const [sortField, setSortField] = useState('submissionDate');
  const [sortDirection, setSortDirection] = useState('desc');

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedItems(listings?.map(listing => listing?.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (id, checked) => {
    if (checked) {
      setSelectedItems([...selectedItems, id]);
    } else {
      setSelectedItems(selectedItems?.filter(item => item !== id));
    }
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleBulkApprove = () => {
    onBulkAction('approve', selectedItems);
    setSelectedItems([]);
  };

  const handleBulkReject = () => {
    onBulkAction('reject', selectedItems);
    setSelectedItems([]);
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-destructive bg-destructive/10';
      case 'medium': return 'text-warning bg-warning/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Table Header with Bulk Actions */}
      <div className="p-4 border-b border-border bg-muted/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Checkbox
              checked={selectedItems?.length === listings?.length && listings?.length > 0}
              indeterminate={selectedItems?.length > 0 && selectedItems?.length < listings?.length}
              onChange={(e) => handleSelectAll(e?.target?.checked)}
              label={`${selectedItems?.length} selected`}
            />
          </div>
          {selectedItems?.length > 0 && (
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Check"
                onClick={handleBulkApprove}
              >
                Approve ({selectedItems?.length})
              </Button>
              <Button
                variant="destructive"
                size="sm"
                iconName="X"
                onClick={handleBulkReject}
              >
                Reject ({selectedItems?.length})
              </Button>
            </div>
          )}
        </div>
      </div>
      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30">
            <tr>
              <th className="w-12 p-4"></th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('businessName')}
                  className="flex items-center space-x-1 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  <span>Business</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('category')}
                  className="flex items-center space-x-1 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  <span>Category</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('submissionDate')}
                  className="flex items-center space-x-1 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  <span>Submitted</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="text-left p-4">User</th>
              <th className="text-left p-4">Priority</th>
              <th className="text-right p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {listings?.map((listing) => (
              <tr key={listing?.id} className="border-b border-border hover:bg-muted/30 transition-smooth">
                <td className="p-4">
                  <Checkbox
                    checked={selectedItems?.includes(listing?.id)}
                    onChange={(e) => handleSelectItem(listing?.id, e?.target?.checked)}
                  />
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted">
                      <Image
                        src={listing?.thumbnail}
                        alt={listing?.businessName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">{listing?.businessName}</p>
                      <p className="text-sm text-muted-foreground">{listing?.location}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-secondary/10 text-secondary">
                    {listing?.category}
                  </span>
                </td>
                <td className="p-4">
                  <div>
                    <p className="text-sm text-card-foreground">{formatDate(listing?.submissionDate)}</p>
                    <p className="text-xs text-muted-foreground">{listing?.timeAgo}</p>
                  </div>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-muted">
                      <Image
                        src={listing?.user?.avatar}
                        alt={listing?.user?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-card-foreground">{listing?.user?.name}</p>
                      <p className="text-xs text-muted-foreground">{listing?.user?.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${getPriorityColor(listing?.priority)}`}>
                    {listing?.priority}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-end space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Eye"
                      onClick={() => onViewDetails(listing?.id)}
                    >
                      View
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Check"
                      onClick={() => onApprove(listing?.id)}
                    >
                      Approve
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      iconName="X"
                      onClick={() => onReject(listing?.id)}
                    >
                      Reject
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Card View */}
      <div className="lg:hidden">
        {listings?.map((listing) => (
          <div key={listing?.id} className="p-4 border-b border-border">
            <div className="flex items-start space-x-3">
              <Checkbox
                checked={selectedItems?.includes(listing?.id)}
                onChange={(e) => handleSelectItem(listing?.id, e?.target?.checked)}
                className="mt-1"
              />
              <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted">
                <Image
                  src={listing?.thumbnail}
                  alt={listing?.businessName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-medium text-card-foreground truncate">{listing?.businessName}</h3>
                    <p className="text-sm text-muted-foreground">{listing?.location}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-secondary/10 text-secondary">
                        {listing?.category}
                      </span>
                      <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${getPriorityColor(listing?.priority)}`}>
                        {listing?.priority}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-full overflow-hidden bg-muted">
                      <Image
                        src={listing?.user?.avatar}
                        alt={listing?.user?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-xs text-muted-foreground">{listing?.user?.name}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{listing?.timeAgo}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Eye"
                      onClick={() => onViewDetails(listing?.id)}
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Check"
                      onClick={() => onApprove(listing?.id)}
                    />
                    <Button
                      variant="destructive"
                      size="sm"
                      iconName="X"
                      onClick={() => onReject(listing?.id)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PendingListingsTable;