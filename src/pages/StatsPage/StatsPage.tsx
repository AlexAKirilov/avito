import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Paper,
  ToggleButton,
  ToggleButtonGroup,
  CircularProgress,
} from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { getStats, getActivityChart, getDecisionsChart, getCategoriesChart } from '../../utils/avito-api';
import './StatsPage.css';

export default function StatsPage() {
  const [period, setPeriod] = useState('today');

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['stats', period],
    queryFn: () => getStats(period),
  });

  const { data: activity, isLoading: activityLoading } = useQuery({
    queryKey: ['activity', period],
    queryFn: () => getActivityChart(period),
  });

  const { data: decisions, isLoading: decisionsLoading } = useQuery({
    queryKey: ['decisions', period],
    queryFn: () => getDecisionsChart(period),
  });

  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ['categories', period],
    queryFn: () => getCategoriesChart(period),
  });

  if (statsLoading || activityLoading || decisionsLoading || categoriesLoading) {
    return <CircularProgress />;
  }

  const activityData = activity?.map((item: any) => ({
    date: item.date,
    count: (item.approved || 0) + (item.rejected || 0) + (item.requestChanges || 0),
  })) || [];

  const pieData = decisions ? [
    { name: 'Одобрено', value: decisions.approved || 0 },
    { name: 'Отклонено', value: decisions.rejected || 0 },
    { name: 'Доработка', value: decisions.requestChanges || 0 },
  ] : [];

  const categoriesData = categories ? Object.entries(categories).map(([name, value]) => ({
    category: name,
    count: value,
  })) : [];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Аналитика</Typography>

      <Paper className="periodSelector">
        <ToggleButtonGroup value={period} exclusive onChange={(_, v) => v && setPeriod(v)}>
          <ToggleButton value="today">Сегодня</ToggleButton>
          <ToggleButton value="week">7д</ToggleButton>
          <ToggleButton value="month">30д</ToggleButton>
        </ToggleButtonGroup>
      </Paper>

      <Box className="metricsContainer">
        <Card className="metricCard">
          <CardContent>
            <Typography color="text.secondary">Проверено</Typography>
            <Typography variant="h4">{stats?.totalReviewed || 0}</Typography>
          </CardContent>
        </Card>
        <Card className="metricCard">
          <CardContent>
            <Typography color="text.secondary">Одобрено</Typography>
            <Typography variant="h4" color="success.main">
              {stats?.approvedPercentage ? Math.round(stats.approvedPercentage) : 0}%
            </Typography>
          </CardContent>
        </Card>
        <Card className="metricCard">
          <CardContent>
            <Typography color="text.secondary">Отклонено</Typography>
            <Typography variant="h4" color="error.main">
              {stats?.rejectedPercentage ? Math.round(stats.rejectedPercentage) : 0}%
            </Typography>
          </CardContent>
        </Card>
        <Card className="metricCard">
          <CardContent>
            <Typography color="text.secondary">Ср. время</Typography>
            <Typography variant="h4">
              {stats?.averageReviewTime ? Math.round(stats.averageReviewTime / 60) : 0} мин
            </Typography>
          </CardContent>
        </Card>
      </Box>

      <Box className="chartsContainer">
        <Paper className="activityChart">
          <Typography variant="h6" gutterBottom>График активности</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#4caf50" />
            </BarChart>
          </ResponsiveContainer>
        </Paper>

        <Paper className="decisionsChart">
          <Typography variant="h6" gutterBottom>Решения</Typography>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius={80} label>
                {pieData.map((_, i) => (
                  <Cell key={i} fill={['#4caf50', '#f44336', '#ff9800'][i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Paper>
      </Box>

      <Paper className="categoriesChart">
        <Typography variant="h6" gutterBottom>По категориям</Typography>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={categoriesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#2196f3" />
          </BarChart>
        </ResponsiveContainer>
      </Paper>
    </Box>
  );
}


