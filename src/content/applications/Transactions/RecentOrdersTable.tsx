import { FC, ChangeEvent, useState } from 'react';
import { format } from 'date-fns';
import numeral from 'numeral';
import PropTypes from 'prop-types';
import DataTable from 'react-data-table-component';
import { Card, Form, Button, Badge, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { FaEdit, FaTrash, FaFilter } from 'react-icons/fa';
import { CryptoOrder, CryptoOrderStatus } from 'src/models/crypto_order';
import BulkActions from './BulkActions';

interface RecentOrdersTableProps {
  className?: string;
  cryptoOrders: CryptoOrder[];
}

interface Filters {
  status?: CryptoOrderStatus;
}

const getStatusLabel = (cryptoOrderStatus: CryptoOrderStatus): JSX.Element => {
  const map = {
    failed: {
      text: 'Failed',
      variant: 'danger'
    },
    completed: {
      text: 'Completed',
      variant: 'success'
    },
    pending: {
      text: 'Pending',
      variant: 'warning'
    }
  };

  const { text, variant }: any = map[cryptoOrderStatus];

  return <Badge bg={variant}>{text}</Badge>;
};

const applyFilters = (
  cryptoOrders: CryptoOrder[],
  filters: Filters
): CryptoOrder[] => {
  return cryptoOrders.filter((cryptoOrder) => {
    let matches = true;

    if (filters.status && cryptoOrder.status !== filters.status) {
      matches = false;
    }

    return matches;
  });
};

const applyPagination = (
  cryptoOrders: CryptoOrder[],
  page: number,
  limit: number
): CryptoOrder[] => {
  return cryptoOrders.slice(page * limit, page * limit + limit);
};

const RecentOrdersTable: FC<RecentOrdersTableProps> = ({ cryptoOrders }) => {
  const [selectedRows, setSelectedRows] = useState<CryptoOrder[]>([]);
  const [filters, setFilters] = useState<Filters>({
    status: null
  });

  const statusOptions = [
    { value: 'all', label: 'All' },
    { value: 'completed', label: 'Completed' },
    { value: 'pending', label: 'Pending' },
    { value: 'failed', label: 'Failed' }
  ];

  const handleStatusChange = (e: ChangeEvent<HTMLSelectElement>): void => {
    let value = null;
    if (e.target.value !== 'all') {
      value = e.target.value as CryptoOrderStatus;
    }
    setFilters((prevFilters) => ({
      ...prevFilters,
      status: value
    }));
  };

  const handleSelectedRowsChange = (state: any) => {
    setSelectedRows(state.selectedRows);
  };

  const filteredCryptoOrders = applyFilters(cryptoOrders, filters);

  const columns = [
    {
      name: 'Order Details',
      selector: (row: CryptoOrder) => row.orderDetails,
      cell: (row: CryptoOrder) => (
        <div>
          <div className="fw-bold">{row.orderDetails}</div>
          <small className="text-muted">
            {format(row.orderDate, 'MMMM dd yyyy')}
          </small>
        </div>
      ),
      sortable: true,
    },
    {
      name: 'Order ID',
      selector: (row: CryptoOrder) => row.orderID,
      cell: (row: CryptoOrder) => (
        <span className="fw-bold">{row.orderID}</span>
      ),
      sortable: true,
    },
    {
      name: 'Source',
      selector: (row: CryptoOrder) => row.sourceName,
      cell: (row: CryptoOrder) => (
        <div>
          <div className="fw-bold">{row.sourceName}</div>
          <small className="text-muted">{row.sourceDesc}</small>
        </div>
      ),
      sortable: true,
    },
    {
      name: 'Amount',
      selector: (row: CryptoOrder) => row.amount,
      cell: (row: CryptoOrder) => (
        <div className="text-end">
          <div className="fw-bold">
            {row.amountCrypto}{row.cryptoCurrency}
          </div>
          <small className="text-muted">
            {numeral(row.amount).format(`${row.currency}0,0.00`)}
          </small>
        </div>
      ),
      sortable: true,
      right: true,
    },
    {
      name: 'Status',
      selector: (row: CryptoOrder) => row.status,
      cell: (row: CryptoOrder) => getStatusLabel(row.status),
      sortable: true,
      right: true,
    },
    {
      name: 'Actions',
      cell: (row: CryptoOrder) => (
        <div className="d-flex gap-2">
          <OverlayTrigger
            placement="top"
            overlay={<Tooltip id="edit-tooltip">Edit Order</Tooltip>}
          >
            <Button variant="outline-primary" size="sm">
              <FaEdit />
            </Button>
          </OverlayTrigger>
          <OverlayTrigger
            placement="top"
            overlay={<Tooltip id="delete-tooltip">Delete Order</Tooltip>}
          >
            <Button variant="outline-danger" size="sm">
              <FaTrash />
            </Button>
          </OverlayTrigger>
        </div>
      ),
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      right: true,
    },
  ];

  const contextActions = selectedRows.length > 0 ? (
    <BulkActions />
  ) : null;

  return (
    <Card>
      <Card.Header className="d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Recent Orders</h5>
        <div className="d-flex align-items-center gap-2">
          <FaFilter className="text-muted" />
          <Form.Select
            value={filters.status || 'all'}
            onChange={handleStatusChange}
            style={{ width: '150px' }}
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Form.Select>
        </div>
      </Card.Header>
      <Card.Body className="p-0">
        <DataTable
          columns={columns}
          data={filteredCryptoOrders}
          selectableRows
          onSelectedRowsChange={handleSelectedRowsChange}
          contextActions={contextActions}
          pagination
          paginationPerPage={10}
          paginationRowsPerPageOptions={[5, 10, 15, 20, 25, 30]}
          highlightOnHover
          striped
          responsive
          customStyles={{
            headCells: {
              style: {
                fontWeight: 'bold',
                backgroundColor: '#f8f9fa',
              },
            },
          }}
        />
      </Card.Body>
    </Card>
  );
};

RecentOrdersTable.propTypes = {
  cryptoOrders: PropTypes.array.isRequired
};

RecentOrdersTable.defaultProps = {
  cryptoOrders: []
};

export default RecentOrdersTable;
