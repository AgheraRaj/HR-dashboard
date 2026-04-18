// Admin leave request table used to review, filter, and resolve requests.
import { Space, Table } from 'antd';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { formatDate } from '@/utils/formatDate';

const LeaveRequestTable = ({ data, employeesById, onApprove, onReject }) => {
  const columns = [
    {
      title: 'Employee',
      dataIndex: 'employeeId',
      key: 'employee',
      render: (employeeId) => <span className="font-medium text-slate-900">{employeesById[employeeId]?.name ?? employeeId}</span>,
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: 'Dates',
      key: 'dates',
      render: (_, record) => `${formatDate(record.fromDate)} - ${formatDate(record.toDate)}`,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => <Badge status={status} />,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) =>
        record.status === 'Pending' ? (
          <Space>
            <Button onClick={() => onApprove(record.id)} size="sm">Approve</Button>
            <Button variant="secondary" size="sm" onClick={() => onReject(record.id)}>Reject</Button>
          </Space>
        ) : (
          <span className="text-sm text-muted">Resolved {record.resolvedOn ? formatDate(record.resolvedOn) : ''}</span>
        ),
    },
  ];

  return <Table rowKey="id" columns={columns} dataSource={data} pagination={{ pageSize: 8 }} />;
};

export default LeaveRequestTable;
