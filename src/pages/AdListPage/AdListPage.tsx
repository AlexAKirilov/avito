import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Pagination,
  CircularProgress,
} from '@mui/material';
import { getAds } from '../../utils/avito-api';
import { AdsResponse } from '../../types';
import AdCard from '../../components/AdCard/AdCard';
import FiltersPanel from '../../components/FiltersPanel/FiltersPanel';
import './AdListPage.css';

const AdListPage: React.FC = () => {
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    search: '',
    status: [] as string[],
    categoryId: '',
    minPrice: '',
    maxPrice: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  // TODO: добавить валидацию фильтров перед отправкой
  const updateFilter = (key: keyof typeof filters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const toggleStatus = (status: string) => {
    setFilters(prev => {
      let updatedStatuses: string[];
      if (prev.status.includes(status)) {
        updatedStatuses = prev.status.filter(s => s !== status);
      } else {
        updatedStatuses = [...prev.status, status];
      }
      return { ...prev, status: updatedStatuses };
    });
    setPage(1);
  };

  const resetFilters = () => {
    setFilters({
      search: '',
      status: [],
      categoryId: '',
      minPrice: '',
      maxPrice: '',
      sortBy: 'createdAt',
      sortOrder: 'desc',
    });
    setPage(1);
  };

  const applyFilters = (newFilters: typeof filters) => {
    setFilters(newFilters);
    setPage(1);
  };

  // const buildParamsOld = () => {
  //   return {
  //
  //     page,
  //     limit: 10
  //   };
  // };

  const buildParams = () => {
    const result: any = {
      page,
      limit: 10,
      sortBy: filters.sortBy,
      sortOrder: filters.sortOrder,
    };

    if (filters.search) {
      result.search = filters.search;
    }
    if (filters.status.length > 0) {
      result.status = filters.status;
    }
    if (filters.categoryId) {
      result.categoryId = Number(filters.categoryId);
    }
    if (filters.minPrice) {
      result.minPrice = Number(filters.minPrice);
    }
    if (filters.maxPrice) {
      result.maxPrice = Number(filters.maxPrice);
    }

    return result;
  };

  const adsQuery = useQuery<AdsResponse, Error>({
    queryKey: ['ads', filters, page],
    queryFn: () => getAds(buildParams()),
  });
  const adsResponse = adsQuery.data;
  const isLoading = adsQuery.isLoading;
  const error = adsQuery.error;

  if (isLoading) return <CircularProgress />;
  if (error) return <Typography color="error">Ошибка: {String(error)}</Typography>;


  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Список объявлений
      </Typography>

      <FiltersPanel
        filters={filters}
        updateFilter={updateFilter}
        toggleStatus={toggleStatus}
        onReset={resetFilters}
        onApply={applyFilters}
      />

      <Box className="cardsContainer">
        {adsResponse?.ads.map(ad => (
          <AdCard
            key={ad.id}
            ad={ad}
            onClick={() => navigate(`/item/${ad.id}`)}
          />
        ))}
        {!adsResponse?.ads.length && !isLoading && (
          <Typography>Объявления не найдены</Typography>
        )}
      </Box>

      {adsResponse?.pagination && (
        <Box className="paginationContainer">
          <Typography>Всего: {adsResponse.pagination.totalItems}</Typography>
          <Pagination
            count={adsResponse.pagination.totalPages}
            page={page}
            onChange={(_, p) => setPage(p)}
          />
        </Box>
      )}
    </Box>
  );
};

export default AdListPage;
