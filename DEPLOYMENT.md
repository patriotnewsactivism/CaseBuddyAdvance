# CaseBuddy React Deployment Guide

This document provides instructions for deploying the CaseBuddy React application to Netlify.

## Prerequisites

Before deploying, ensure you have the following:

1. A Netlify account (https://app.netlify.com/signup)
2. Node.js and npm installed locally
3. The Netlify CLI installed (`npm install -g netlify-cli`)
4. Git installed

## Deployment Methods

### Method 1: Automatic Deployment with GitHub

This is the recommended method for production deployments:

1. Push your code to a GitHub repository
2. Log in to Netlify (https://app.netlify.com)
3. Click "New site from Git"
4. Select GitHub as your Git provider
5. Authorize Netlify to access your GitHub account
6. Select the CaseBuddy repository
7. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `build`
8. Click "Deploy site"

Netlify will automatically build and deploy your site. It will also set up continuous deployment so that any future pushes to your repository will trigger a new build and deployment.

### Method 2: Manual Deployment using Netlify CLI

For one-time deployments or testing:

1. Make sure you're in the project root directory
2. Run the deployment script:
   ```
   ./deploy.sh
   ```

   Or manually execute these steps:
   ```
   # Install dependencies
   npm install

   # Build the application
   npm run build

   # Deploy to Netlify
   npx netlify deploy --prod
   ```

3. Follow the CLI prompts to complete the deployment

### Method 3: Drag and Drop Deployment

For quick testing without CLI:

1. Run `npm run build` locally
2. Go to https://app.netlify.com
3. Drag and drop the entire `build` folder onto the Netlify dashboard

## Environment Variables

If your application uses environment variables, you need to configure them in Netlify:

1. Go to your site settings in Netlify
2. Navigate to "Build & deploy" > "Environment"
3. Add the required environment variables:
   - `REACT_APP_API_URL`: Your API endpoint
   - `REACT_APP_AUTH_DOMAIN`: Authentication domain (if using auth services)
   - Add any other required environment variables

## Custom Domain Setup

To use a custom domain with your deployed application:

1. Go to your site settings in Netlify
2. Navigate to "Domain management" > "Domains"
3. Click "Add custom domain"
4. Follow the instructions to configure your DNS settings

## Troubleshooting

### Build Failures

If your build fails, check the build logs in Netlify for specific errors. Common issues include:

- Missing dependencies
- Failed tests
- Environment variable issues
- Build script errors

### Routing Issues

For a React application using React Router, you need to ensure proper redirect rules. Netlify's `netlify.toml` file (already included in this project) handles this by redirecting all routes to `index.html`.

### Performance Issues

If your application is loading slowly:

1. Check your bundle size using `npm run build -- --stats`
2. Consider code splitting and lazy loading components
3. Optimize images and other assets
4. Enable Netlify's asset optimization in site settings

## Monitoring and Logs

After deployment, you can monitor your site's performance and view logs:

1. Go to your site dashboard in Netlify
2. Navigate to "Deploys" to see deployment history
3. Click on a specific deployment to view build logs
4. Use "Analytics" to view site traffic and performance metrics

## Rollbacks

If you need to roll back to a previous version:

1. Go to your site dashboard in Netlify
2. Navigate to "Deploys"
3. Find the previous working deployment
4. Click "Publish deploy" to revert to that version

## Additional Resources

- [Netlify Documentation](https://docs.netlify.com/)
- [React Deployment Guide](https://create-react-app.dev/docs/deployment/)
- [Netlify CLI Documentation](https://cli.netlify.com/)