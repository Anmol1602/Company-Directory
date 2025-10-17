const companiesData = require('../../db.json');

exports.handler = async (event, context) => {
  // Set CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  };

  // Handle preflight requests
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: '',
    };
  }

  try {
    // Only allow GET requests
    if (event.httpMethod !== 'GET') {
      return {
        statusCode: 405,
        headers,
        body: JSON.stringify({ error: 'Method not allowed' }),
      };
    }

    // Parse query parameters for filtering
    const { search, industry, size, location, sortBy, sortOrder } = event.queryStringParameters || {};
    
    let filteredCompanies = [...companiesData.companies];

    // Apply search filter
    if (search) {
      const searchLower = search.toLowerCase();
      filteredCompanies = filteredCompanies.filter(company =>
        company.name.toLowerCase().includes(searchLower) ||
        company.description.toLowerCase().includes(searchLower)
      );
    }

    // Apply industry filter
    if (industry) {
      filteredCompanies = filteredCompanies.filter(company => 
        company.industry === industry
      );
    }

    // Apply size filter
    if (size) {
      filteredCompanies = filteredCompanies.filter(company => 
        company.size === size
      );
    }

    // Apply location filter
    if (location) {
      filteredCompanies = filteredCompanies.filter(company => 
        company.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    // Apply sorting
    if (sortBy) {
      filteredCompanies.sort((a, b) => {
        let aValue = a[sortBy];
        let bValue = b[sortBy];
        
        if (typeof aValue === 'string') {
          aValue = aValue.toLowerCase();
          bValue = bValue.toLowerCase();
        }
        
        if (sortOrder === 'desc') {
          return aValue < bValue ? 1 : -1;
        } else {
          return aValue > bValue ? 1 : -1;
        }
      });
    }

    // Return the filtered companies
    return {
      statusCode: 200,
      headers: {
        ...headers,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filteredCompanies),
    };

  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error' }),
    };
  }
};
