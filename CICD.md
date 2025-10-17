# CI/CD Pipeline Documentation

## 🚀 **Automatic Deployment Setup**

### **Netlify CI/CD (Primary)**
- **Trigger**: Every push to `main` branch
- **Build Command**: `npm run build`
- **Publish Directory**: `build`
- **Functions**: Automatically deployed from `netlify/functions`
- **Environment**: Production with `REACT_APP_API_URL=/.netlify/functions`

### **GitHub Actions CI/CD (Secondary)**
- **Trigger**: Push to `main` or `develop` branches, Pull Requests
- **Features**: Testing, Linting, Security Audits, Build Verification
- **Artifacts**: Build files stored for 7 days

## 📋 **CI/CD Workflow**

### **1. Code Push**
```bash
git add .
git commit -m "Your changes"
git push origin main
```

### **2. Automatic Triggers**
- ✅ **Netlify**: Deploys to production
- ✅ **GitHub Actions**: Runs tests and security checks
- ✅ **Build Verification**: Ensures code quality

### **3. Deployment Process**
1. **Clone Repository**
2. **Install Dependencies** (`npm ci`)
3. **Run Linting** (`npm run lint`)
4. **Run Tests** (`npm test`)
5. **Build Application** (`npm run build`)
6. **Deploy Functions** (Netlify Functions)
7. **Deploy to CDN** (Global distribution)

## 🔧 **Available Commands**

### **Development**
```bash
npm start              # Start development server
npm run json-server    # Start mock API server
npm run lint           # Run ESLint
npm run lint:fix       # Fix ESLint issues
```

### **Production**
```bash
npm run build          # Build for production
npm run preview        # Preview production build locally
npm run analyze        # Analyze bundle size
```

### **Testing**
```bash
npm test               # Run tests
npm test -- --coverage # Run tests with coverage
```

## 🚨 **Build Status Monitoring**

### **Netlify Dashboard**
- **URL**: Your Netlify site dashboard
- **Features**: Build logs, deploy history, function logs
- **Notifications**: Email alerts for build failures

### **GitHub Actions**
- **URL**: Repository → Actions tab
- **Features**: Test results, security scans, build artifacts
- **Status**: Green checkmark for successful builds

## 🔍 **Troubleshooting**

### **Build Failures**
1. **Check Netlify Build Logs**
2. **Verify Environment Variables**
3. **Check GitHub Actions for test failures**
4. **Review ESLint warnings**

### **Common Issues**
- **ESLint Errors**: Fix with `npm run lint:fix`
- **Test Failures**: Check test coverage and fix failing tests
- **Build Errors**: Verify all dependencies are installed

## 📊 **Performance Monitoring**

### **Build Optimization**
- **Bundle Analysis**: `npm run analyze`
- **Minification**: Enabled for CSS and JS
- **Tree Shaking**: Automatic dead code elimination
- **CDN Distribution**: Global edge locations

### **Function Performance**
- **Cold Start**: ~100ms for Netlify Functions
- **Warm Start**: ~10ms for subsequent requests
- **Caching**: Automatic response caching

## 🎯 **Best Practices**

### **Before Pushing**
1. **Run Tests**: `npm test`
2. **Check Linting**: `npm run lint`
3. **Build Locally**: `npm run build`
4. **Test Functions**: Verify API endpoints

### **Branch Strategy**
- **main**: Production deployments
- **develop**: Staging deployments
- **feature/***: Feature development

### **Environment Variables**
- **Development**: Uses local JSON server
- **Production**: Uses Netlify Functions
- **Staging**: Can use different API endpoints

## 📈 **Monitoring & Analytics**

### **Netlify Analytics**
- **Page Views**: Track user engagement
- **Build Times**: Monitor deployment performance
- **Function Usage**: Track API calls

### **GitHub Insights**
- **Code Quality**: Track linting and test coverage
- **Security**: Monitor vulnerabilities
- **Performance**: Build time trends

## 🚀 **Deployment URLs**

### **Production**
- **Main Site**: `https://your-site-name.netlify.app`
- **Functions**: `https://your-site-name.netlify.app/.netlify/functions/companies`

### **Preview Deployments**
- **Pull Requests**: Automatic preview URLs
- **Branch Deploys**: Available for `develop` branch

## 🔧 **Advanced Configuration**

### **Custom Build Commands**
```toml
[build]
  command = "npm run build"
  publish = "build"
```

### **Environment Variables**
```toml
[build.environment]
  NODE_VERSION = "18"
  CI = "false"
```

### **Function Configuration**
```toml
[functions]
  directory = "netlify/functions"
```

## 📞 **Support**

### **Netlify Support**
- **Documentation**: [docs.netlify.com](https://docs.netlify.com)
- **Community**: [community.netlify.com](https://community.netlify.com)

### **GitHub Actions**
- **Documentation**: [docs.github.com/actions](https://docs.github.com/actions)
- **Marketplace**: [github.com/marketplace](https://github.com/marketplace)

---

**Last Updated**: $(date)
**Version**: 1.0.0
