const companiesData = require('../../db.json');

exports.handler = async (event, context) => {
  // Set CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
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

    // Extract company ID from path
    const pathParts = event.path.split('/');
    const companyId = parseInt(pathParts[pathParts.length - 1]);

    if (isNaN(companyId)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Invalid company ID' }),
      };
    }

    // Find the company
    const company = companiesData.companies.find(c => c.id === companyId);

    if (!company) {
      return {
        statusCode: 404,
        headers,
        body: JSON.stringify({ error: 'Company not found' }),
      };
    }

    return {
      statusCode: 200,
      headers: {
        ...headers,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(company),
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
