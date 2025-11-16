import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import FiltersPanel from './FiltersPanel';

const meta: Meta<typeof FiltersPanel> = {
  title: 'Components/FiltersPanel',
  component: FiltersPanel,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof FiltersPanel>;

const FiltersPanelWrapper = () => {
  const [filters, setFilters] = useState({
    search: '',
    status: [] as string[],
    categoryId: '',
    minPrice: '',
    maxPrice: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  const updateFilter = (key: keyof typeof filters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const toggleStatus = (status: string) => {
    setFilters(prev => {
      const statuses = prev.status.includes(status)
        ? prev.status.filter(s => s !== status)
        : [...prev.status, status];
      return { ...prev, status: statuses };
    });
  };

  const handleReset = () => {
    setFilters({
      search: '',
      status: [],
      categoryId: '',
      minPrice: '',
      maxPrice: '',
      sortBy: 'createdAt',
      sortOrder: 'desc',
    });
  };

  const handleApply = (newFilters: typeof filters) => {
    setFilters(newFilters);
    console.log('Applied filters:', newFilters);
  };

  return (
    <FiltersPanel
      filters={filters}
      updateFilter={updateFilter}
      toggleStatus={toggleStatus}
      onReset={handleReset}
      onApply={handleApply}
    />
  );
};

export const Default: Story = {
  render: () => <FiltersPanelWrapper />,
};

export const WithFilters: Story = {
  render: () => {
    const [filters, setFilters] = useState({
      search: 'iPhone',
      status: ['pending', 'approved'],
      categoryId: '1',
      minPrice: '10000',
      maxPrice: '100000',
      sortBy: 'price',
      sortOrder: 'asc',
    });

    const updateFilter = (key: keyof typeof filters, value: any) => {
      setFilters(prev => ({ ...prev, [key]: value }));
    };

    const toggleStatus = (status: string) => {
      setFilters(prev => {
        const statuses = prev.status.includes(status)
          ? prev.status.filter(s => s !== status)
          : [...prev.status, status];
        return { ...prev, status: statuses };
      });
    };

    const handleReset = () => {
      setFilters({
        search: '',
        status: [],
        categoryId: '',
        minPrice: '',
        maxPrice: '',
        sortBy: 'createdAt',
        sortOrder: 'desc',
      });
    };

    const handleApply = (newFilters: typeof filters) => {
      setFilters(newFilters);
      console.log('Applied filters:', newFilters);
    };

    return (
      <FiltersPanel
        filters={filters}
        updateFilter={updateFilter}
        toggleStatus={toggleStatus}
        onReset={handleReset}
        onApply={handleApply}
      />
    );
  },
};

