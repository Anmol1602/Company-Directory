import React from 'react';
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  Container, 
  Box, 
  Chip,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { 
  Business as BusinessIcon,
  FilterList as FilterIcon
} from '@mui/icons-material';
import { useCompanies } from '../context/CompaniesContext';

const Header = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { companies, filteredCompanies } = useCompanies();

  return (
    <AppBar position="static" elevation={3} sx={{ 
      background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
      py: 1
    }}>
      <Container maxWidth="lg">
        <Toolbar sx={{ flexDirection: isMobile ? 'column' : 'row', alignItems: 'center' }}>
          {/* Main Title Section */}
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <BusinessIcon sx={{ mr: 2, fontSize: 32 }} />
            <Box>
              <Typography variant="h5" component="h1" sx={{ 
                fontWeight: 'bold',
                lineHeight: 1.2
              }}>
                Companies Directory
              </Typography>
              <Typography variant="body2" sx={{ 
                opacity: 0.9,
                mt: 0.5,
                display: isMobile ? 'none' : 'block'
              }}>
                Discover and explore companies across industries
              </Typography>
            </Box>
          </Box>

          {/* Stats Section */}
          <Box sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 2,
            mt: isMobile ? 1 : 0,
            flexWrap: 'wrap',
            justifyContent: isMobile ? 'center' : 'flex-end'
          }}>

            {/* Filtered Results */}
            {filteredCompanies.length !== companies.length && (
              <Chip
                icon={<FilterIcon />}
                label={`${filteredCompanies.length} filtered`}
                size="small"
                sx={{ 
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  '& .MuiChip-icon': { color: 'white' }
                }}
              />
            )}

          </Box>
        </Toolbar>

        {/* Subtitle for Mobile */}
        {isMobile && (
          <Box sx={{ pb: 1, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Discover and explore companies across industries
            </Typography>
          </Box>
        )}
      </Container>
    </AppBar>
  );
};

export default Header;
