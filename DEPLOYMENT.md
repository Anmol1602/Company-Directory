# Deployment Guide

## Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the mock API server**
   ```bash
   npm run json-server
   ```

3. **Start the React development server**
   ```bash
   npm start
   ```

## Netlify Deployment

### Option 1: Deploy from Git Repository

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub repository
   - Set build settings:
     - Build command: `npm run build`
     - Publish directory: `build`
   - Deploy!

### Option 2: Manual Deploy

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy the build folder**
   - Drag and drop the `build` folder to Netlify
   - Or use Netlify CLI: `netlify deploy --prod --dir=build`

### Environment Variables

For production deployment, you may need to set environment variables in Netlify:

1. Go to Site settings > Environment variables
2. Add: `REACT_APP_API_URL` with your production API URL

## Production API Setup

Since this app uses a mock API, for production you'll need to:

1. **Deploy the JSON server** to a service like:
   - Heroku
   - Railway
   - Render
   - Vercel (with serverless functions)

2. **Update the API URL** in your environment variables

### Example: Deploy JSON Server to Heroku

1. Create a `server.js` file:
   ```javascript
   const jsonServer = require('json-server');
   const server = jsonServer.create();
   const router = jsonServer.router('db.json');
   const middlewares = jsonServer.defaults();

   server.use(middlewares);
   server.use(router);
   server.listen(process.env.PORT || 3001);
   ```

2. Update `package.json`:
   ```json
   {
     "scripts": {
       "start": "node server.js"
     }
   }
   ```

3. Deploy to Heroku with the JSON server files

## Build Optimization

The application is already optimized for production with:
- Code splitting
- Tree shaking
- Minification
- Gzip compression (handled by Netlify)

## Performance Tips

1. **Enable Netlify's CDN** for faster global delivery
2. **Use Netlify's form handling** if you add contact forms
3. **Enable Netlify's image optimization** for any images
4. **Set up proper caching headers** for static assets
