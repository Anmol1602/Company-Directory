import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import axios from 'axios';

const CompaniesContext = createContext();

const initialState = {
  companies: [],
  filteredCompanies: [],
  loading: false,
  error: null,
  filters: {
    search: '',
    industry: '',
    size: '',
    location: '',
    sortBy: 'name',
    sortOrder: 'asc'
  },
  pagination: {
    currentPage: 1,
    itemsPerPage: 6,
    totalPages: 0
  }
};

const companiesReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    
    case 'SET_COMPANIES':
      return { 
        ...state, 
        companies: action.payload, 
        filteredCompanies: action.payload,
        loading: false,
        error: null,
        pagination: {
          ...state.pagination,
          totalPages: Math.ceil(action.payload.length / state.pagination.itemsPerPage)
        }
      };
    
    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
        pagination: { ...state.pagination, currentPage: 1 }
      };
    
    case 'SET_FILTERED_COMPANIES':
      return {
        ...state,
        filteredCompanies: action.payload,
        pagination: {
          ...state.pagination,
          totalPages: Math.ceil(action.payload.length / state.pagination.itemsPerPage)
        }
      };
    
    case 'SET_PAGE':
      return {
        ...state,
        pagination: { ...state.pagination, currentPage: action.payload }
      };
    
    case 'SET_SORT':
      return {
        ...state,
        filters: { ...state.filters, sortBy: action.payload.sortBy, sortOrder: action.payload.sortOrder }
      };
    
    default:
      return state;
  }
};

export const CompaniesProvider = ({ children }) => {
  const [state, dispatch] = useReducer(companiesReducer, initialState);

  // Fetch companies from API
  const fetchCompanies = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      // Use Netlify functions in production, localhost in development
      const isProduction = process.env.NODE_ENV === 'production';
      const API_BASE_URL = isProduction 
        ? '/.netlify/functions' 
        : (process.env.REACT_APP_API_URL || 'http://localhost:3001');
      
      const response = await axios.get(`${API_BASE_URL}/companies`);
      dispatch({ type: 'SET_COMPANIES', payload: response.data });
    } catch (error) {
      console.error('Error fetching companies:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to fetch companies' });
    }
  };

  // Filter and sort companies
  const filterCompanies = useCallback(() => {
    let filtered = [...state.companies];

    // Apply search filter
    if (state.filters.search) {
      filtered = filtered.filter(company =>
        company.name.toLowerCase().includes(state.filters.search.toLowerCase()) ||
        company.description.toLowerCase().includes(state.filters.search.toLowerCase())
      );
    }

    // Apply industry filter
    if (state.filters.industry) {
      filtered = filtered.filter(company => company.industry === state.filters.industry);
    }

    // Apply size filter
    if (state.filters.size) {
      filtered = filtered.filter(company => company.size === state.filters.size);
    }

    // Apply location filter
    if (state.filters.location) {
      filtered = filtered.filter(company => 
        company.location.toLowerCase().includes(state.filters.location.toLowerCase())
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue = a[state.filters.sortBy];
      let bValue = b[state.filters.sortBy];
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (state.filters.sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    dispatch({ type: 'SET_FILTERED_COMPANIES', payload: filtered });
  }, [state.companies, state.filters]);

  // Update filter
  const updateFilter = (filterType, value) => {
    dispatch({ type: 'SET_FILTER', payload: { [filterType]: value } });
  };

  // Update sort
  const updateSort = (sortBy, sortOrder) => {
    dispatch({ type: 'SET_SORT', payload: { sortBy, sortOrder } });
  };

  // Set current page
  const setCurrentPage = (page) => {
    dispatch({ type: 'SET_PAGE', payload: page });
  };

  // Get paginated companies
  const getPaginatedCompanies = () => {
    const startIndex = (state.pagination.currentPage - 1) * state.pagination.itemsPerPage;
    const endIndex = startIndex + state.pagination.itemsPerPage;
    return state.filteredCompanies.slice(startIndex, endIndex);
  };

  // Get unique values for filter options
  const getFilterOptions = () => {
    const industries = [...new Set(state.companies.map(company => company.industry))];
    const sizes = [...new Set(state.companies.map(company => company.size))];
    const locations = [...new Set(state.companies.map(company => company.location))];
    
    return { industries, sizes, locations };
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  useEffect(() => {
    filterCompanies();
  }, [state.filters, state.companies, filterCompanies]);

  const value = {
    ...state,
    updateFilter,
    updateSort,
    setCurrentPage,
    getPaginatedCompanies,
    getFilterOptions,
    fetchCompanies
  };

  return (
    <CompaniesContext.Provider value={value}>
      {children}
    </CompaniesContext.Provider>
  );
};

export const useCompanies = () => {
  const context = useContext(CompaniesContext);
  if (!context) {
    throw new Error('useCompanies must be used within a CompaniesProvider');
  }
  return context;
};
