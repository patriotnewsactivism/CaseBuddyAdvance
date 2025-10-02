#!/bin/bash

# CaseBuddy React Deployment Script for Netlify
# This script builds and deploys the CaseBuddy React application to Netlify

echo "Starting CaseBuddy React deployment process..."

# Step 1: Install dependencies
echo "Installing dependencies..."
npm install

# Step 2: Run tests
echo "Running tests..."
npm test -- --watchAll=false

# Check if tests passed
if [ $? -ne 0 ]; then
  echo "Tests failed. Aborting deployment."
  exit 1
fi

# Step 3: Build the application
echo "Building the application..."
npm run build

# Check if build was successful
if [ $? -ne 0 ]; then
  echo "Build failed. Aborting deployment."
  exit 1
fi

# Step 4: Deploy to Netlify
echo "Deploying to Netlify..."
npx netlify deploy --prod

echo "Deployment process completed!"