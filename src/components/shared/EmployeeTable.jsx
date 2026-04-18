// Employee directory table used on the admin employees page with quick-view actions.
import { Table } from 'antd';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Tag from '@/components/ui/Tag';
import { formatDate } from '@/utils/formatDate';

const EmployeeTable = ({ data, onView }) => {
  const columns = [
    {
      title: 'Employee',
      key: 'employee',
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <Avatar name={record.name} department={record.department} avatar={record.avatar} />
          <div>
            <p className="font-medium text-slate-900">{record.name}</p>
            <p className="text-xs text-muted">{record.email}</p>
          </div>
        </div>
      ),
    },
    {
      title: 'Department',
      dataIndex: 'department',
      key: 'department',
      render: (department) => <Tag label={department} />,
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
    },
    {
      title: 'Joining Date',
      dataIndex: 'joiningDate',
      key: 'joiningDate',
      render: (date) => formatDate(date),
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
      render: (_, record) => (
        <Button variant="secondary" size="sm" onClick={(event) => {
          event.stopPropagation();
          onView(record);
        }}>
          View
        </Button>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={data}
      pagination={{ pageSize: 10 }}
      onRow={(record) => ({
        onClick: () => onView(record),
      })}
    />
  );
};

export default EmployeeTable;
