import React from 'react';
import {
  Container,
  Paper,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Typography,
  Chip
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { useCompanies } from '../context/CompaniesContext';

const FilterBar = () => {
  const { filters, updateFilter, getFilterOptions } = useCompanies();
  const { industries, sizes, locations } = getFilterOptions();

  return (
    <Container maxWidth="lg" sx={{ mt: 3, mb: 3 }}>
      <Paper elevation={2} sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Filter Companies
        </Typography>
        <Grid container spacing={3} alignItems="center">
          {/* Search Input */}
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              label="Search companies"
              value={filters.search}
              onChange={(e) => updateFilter('search', e.target.value)}
              InputProps={{
                startAdornment: <SearchIcon sx={{ mr: 1, color: 'action.active' }} />
              }}
              placeholder="Search by name or description..."
            />
          </Grid>

          {/* Industry Filter */}
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth>
              <InputLabel>Industry</InputLabel>
              <Select
                value={filters.industry}
                label="Industry"
                onChange={(e) => updateFilter('industry', e.target.value)}
              >
                <MenuItem value="">All Industries</MenuItem>
                {industries.map((industry) => (
                  <MenuItem key={industry} value={industry}>
                    {industry}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Size Filter */}
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth>
              <InputLabel>Size</InputLabel>
              <Select
                value={filters.size}
                label="Size"
                onChange={(e) => updateFilter('size', e.target.value)}
              >
                <MenuItem value="">All Sizes</MenuItem>
                {sizes.map((size) => (
                  <MenuItem key={size} value={size}>
                    {size}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Location Filter */}
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth>
              <InputLabel>Location</InputLabel>
              <Select
                value={filters.location}
                label="Location"
                onChange={(e) => updateFilter('location', e.target.value)}
              >
                <MenuItem value="">All Locations</MenuItem>
                {locations.map((location) => (
                  <MenuItem key={location} value={location}>
                    {location}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Sort Options */}
          <Grid item xs={12} sm={6} md={2}>
            <FormControl fullWidth>
              <InputLabel>Sort By</InputLabel>
              <Select
                value={filters.sortBy}
                label="Sort By"
                onChange={(e) => updateFilter('sortBy', e.target.value)}
              >
                <MenuItem value="name">Name</MenuItem>
                <MenuItem value="founded">Founded</MenuItem>
                <MenuItem value="industry">Industry</MenuItem>
                <MenuItem value="size">Size</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        {/* Active Filters Display */}
        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Active Filters:
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {filters.search && (
              <Chip
                label={`Search: ${filters.search}`}
                onDelete={() => updateFilter('search', '')}
                size="small"
              />
            )}
            {filters.industry && (
              <Chip
                label={`Industry: ${filters.industry}`}
                onDelete={() => updateFilter('industry', '')}
                size="small"
              />
            )}
            {filters.size && (
              <Chip
                label={`Size: ${filters.size}`}
                onDelete={() => updateFilter('size', '')}
                size="small"
              />
            )}
            {filters.location && (
              <Chip
                label={`Location: ${filters.location}`}
                onDelete={() => updateFilter('location', '')}
                size="small"
              />
            )}
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default FilterBar;
