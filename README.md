# Companies Directory

A modern React-based frontend application for browsing and filtering company data with a clean, responsive UI.

## Features

- **Company Listing**: Display companies in a responsive card layout
- **Advanced Filtering**: Filter by name, industry, size, and location
- **Search Functionality**: Real-time search across company names and descriptions
- **Sorting Options**: Sort by name, founded year, industry, or size
- **Pagination**: Navigate through results with pagination controls
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Loading States**: Proper loading and error handling
- **Modern UI**: Built with Material-UI for a professional look

## Tech Stack

- **React 18** - Frontend framework
- **Material-UI (MUI)** - UI component library
- **React Context API** - State management
- **Axios** - HTTP client for API calls
- **JSON Server** - Mock API server

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd companies-directory
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the mock API server**
   ```bash
   npm run json-server
   ```
   This will start the JSON server on `http://localhost:3001`

4. **Start the React development server**
   ```bash
   npm start
   ```
   This will start the React app on `http://localhost:3000`

5. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

### Available Scripts

- `npm start` - Start the React development server
- `npm run build` - Build the app for production
- `npm test` - Run tests
- `npm run json-server` - Start the mock API server
- `npm run eject` - Eject from Create React App (not recommended)

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.js       # Application header
│   ├── FilterBar.js    # Filter controls
│   ├── CompanyList.js  # Company listing with pagination
│   └── CompanyCard.js  # Individual company card
├── context/            # React Context for state management
│   └── CompaniesContext.js
├── App.js             # Main application component
├── App.css            # Application styles
├── index.js           # Application entry point
└── index.css          # Global styles
```

## API Endpoints

The application uses Netlify Functions for serverless API endpoints:

### Production (Netlify Functions)
- `GET /.netlify/functions/companies` - Fetch all companies with filtering support
- `GET /.netlify/functions/company/:id` - Fetch a specific company

### Development (JSON Server)
- `GET /companies` - Fetch all companies
- `GET /companies/:id` - Fetch a specific company

### Query Parameters for Companies Endpoint
- `search` - Search by company name or description
- `industry` - Filter by industry
- `size` - Filter by company size
- `location` - Filter by location
- `sortBy` - Sort by field (name, founded, industry, size)
- `sortOrder` - Sort order (asc, desc)

## Features in Detail

### Filtering
- **Search**: Real-time search across company names and descriptions
- **Industry Filter**: Filter by company industry
- **Size Filter**: Filter by company size (Small, Medium, Large)
- **Location Filter**: Filter by company location
- **Active Filters**: Visual chips showing active filters with easy removal

### Sorting
- Sort by company name (A-Z, Z-A)
- Sort by founded year (Oldest, Newest)
- Sort by industry (A-Z, Z-A)
- Sort by size (Small to Large, Large to Small)

### Pagination
- 6 companies per page
- Navigation controls with first/last page buttons
- Page information display

### Responsive Design
- Mobile-first approach
- Responsive grid layout
- Touch-friendly interface
- Optimized for all screen sizes

## Deployment

### Netlify Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Connect your GitHub repository to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `build`
   - Deploy!

### Environment Variables

For production deployment, you may need to update the API base URL in the context file.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
# Company-Directory
