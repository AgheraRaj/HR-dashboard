// Config-driven filter row used by employee and admin list-based pages.
import { DatePicker, Radio } from 'antd';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const renderFilterControl = (filter, values, onChange) => {
  if (filter.type === 'search') {
    return (
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <Input
          className="pl-10"
          placeholder={filter.label}
          value={values[filter.key] ?? ''}
          onChange={(event) => onChange(filter.key, event.target.value)}
        />
      </div>
    );
  }

  if (filter.type === 'select') {
    return (
      <Select value={values[filter.key] ?? 'all'} onValueChange={(value) => onChange(filter.key, value)}>
        <SelectTrigger>
          <SelectValue placeholder={filter.label} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All</SelectItem>
          {filter.options?.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    );
  }

  if (filter.type === 'daterange') {
    return <DatePicker.RangePicker className="h-11 w-full rounded-2xl" onChange={(value) => onChange(filter.key, value)} />;
  }

  if (filter.type === 'radio') {
    return (
      <Radio.Group value={values[filter.key]} onChange={(event) => onChange(filter.key, event.target.value)}>
        {filter.options?.map((option) => (
          <Radio.Button key={option.value} value={option.value}>
            {option.label}
          </Radio.Button>
        ))}
      </Radio.Group>
    );
  }

  return null;
};

const FilterBar = ({ filters, values, onChange }) => (
  <div className="panel grid gap-4 p-4 md:grid-cols-2 xl:grid-cols-4">
    {filters.map((filter) => (
      <div key={filter.key} className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{filter.label}</label>
        {renderFilterControl(filter, values, onChange)}
      </div>
    ))}
  </div>
);

export default FilterBar;
