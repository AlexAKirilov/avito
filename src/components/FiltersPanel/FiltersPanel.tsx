import React, { useState, useEffect } from "react";
import {
    Box,
    TextField,
    Checkbox,
    FormControlLabel,
    Select,
    MenuItem,
    Typography,
    Paper,
    Button
} from "@mui/material";
import "./FiltersPanel.css";

const statusOptions = ["pending", "approved", "rejected"];

const sortOptions = [
    { value: "createdAt", label: "По дате" },
    { value: "price", label: "По цене" },
    { value: "priority", label: "По приоритету" },
];

interface Filters {
    search: string;
    status: string[];
    categoryId: string;
    minPrice: string;
    maxPrice: string;
    sortBy: string;
    sortOrder: string;
}

interface FiltersPanelProps {
    filters: Filters;
    updateFilter: (key: keyof Filters, value: any) => void;
    toggleStatus: (status: string) => void;
    onReset?: () => void;
    onApply?: (filters: Filters) => void;
}

const FiltersPanel: React.FC<FiltersPanelProps> = ({
    filters,
    updateFilter,
    toggleStatus,
    onReset,
    onApply,
}) => {
    const [localFilters, setLocalFilters] = useState<Filters>(filters);

    useEffect(() => {
        setLocalFilters(filters);
    }, [filters]);

    // TODO: обновление фильтров
    const updateLocalFilter = (key: keyof Filters, value: any) => {
        setLocalFilters(prev => ({ ...prev, [key]: value }));
    };

    const toggleStatusLocal = (status: string) => {
        setLocalFilters(prev => {
            if (prev.status.includes(status)) {
                return { ...prev, status: prev.status.filter(s => s !== status) };
            }
            return { ...prev, status: [...prev.status, status] };
        });
    };

    const handleApply = () => {
        if (onApply) {
            onApply(localFilters);
        } else {
     
            // Object.keys(localFilters).forEach(key => {
            //   updateFilter(key, localFilters[key]);
            // });
            Object.entries(localFilters).forEach(([key, value]) => {
                if (key !== 'status') {
                    updateFilter(key as keyof Filters, value);
                }
            });
            localFilters.status.forEach(status => {
                if (!filters.status.includes(status)) {
                    toggleStatus(status);
                }
            });
            filters.status.forEach(status => {
                if (!localFilters.status.includes(status)) {
                    toggleStatus(status);
                }
            });
        }
    };

    const handleReset = () => {
        const defaultFilters: Filters = {
            search: '',
            status: [],
            categoryId: '',
            minPrice: '',
            maxPrice: '',
            sortBy: 'createdAt',
            sortOrder: 'desc',
        };
        setLocalFilters(defaultFilters);
        if (onReset) {
            onReset();
        }
        if (onApply) {
            onApply(defaultFilters);
        }
    };

    return (
        <Paper className="filters">
            <Box className="filtersContent">
                <TextField
                    label="Поиск"
                    value={localFilters.search}
                    onChange={(e) => updateLocalFilter("search", e.target.value)}
                    size="small"
                />

                <Box>
                
                    <Typography variant="subtitle2">Статус:</Typography>
                    {statusOptions.map((statusOption) => (
                        <FormControlLabel
                            key={statusOption}
                            control={
                                <Checkbox
                                    checked={localFilters.status.includes(statusOption)}
                                    onChange={() => toggleStatusLocal(statusOption)}
                                />
                            }
                            label={statusOption}
                        />
                    ))}
                </Box>


                <Box className="filtersRow">
                    <TextField
                        label="Мин цена"
                        type="number"
                        value={localFilters.minPrice}
                        onChange={(e) => updateLocalFilter("minPrice", e.target.value)}
                        size="small"
                        className="priceInput"
                    />

                    <TextField
                        label="Макс цена"
                        type="number"
                        value={localFilters.maxPrice}
                        onChange={(e) => updateLocalFilter("maxPrice", e.target.value)}
                        size="small"
                        className="priceInput"
                    />

                    <Select
                        value={localFilters.sortBy}
                        onChange={(e) => updateLocalFilter("sortBy", e.target.value)}
                        size="small"
                        className="sortSelect"
                    >
                        {sortOptions.map((opt) => (
                            <MenuItem key={opt.value} value={opt.value}>
                                {opt.label}
                            </MenuItem>
                        ))}
                    </Select>

                    <Select
                        value={localFilters.sortOrder}
                        onChange={(e) => updateLocalFilter("sortOrder", e.target.value)}
                        size="small"
                        className="orderSelect"
                    >
                        <MenuItem value="asc">По возрастанию</MenuItem>
                        <MenuItem value="desc">По убыванию</MenuItem>
                    </Select>
                </Box>

                <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
                    {onApply && (
                        <Button variant="contained" onClick={handleApply} size="small">
                            Применить
                        </Button>
                    )}
                    {(onReset || onApply) && (
                        <Button variant="outlined" onClick={handleReset} size="small">
                            Сбросить фильтры
                        </Button>
                    )}
                </Box>
            </Box>
        </Paper>
    );
};

export default FiltersPanel;