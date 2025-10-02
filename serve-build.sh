#!/bin/bash

# CaseBuddy React Serve Build Script
# This script helps users preview the production build locally

echo "Starting CaseBuddy React production build preview..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js before continuing."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "npm is not installed. Please install npm before continuing."
    exit 1
fi

# Check if build directory exists
if [ ! -d "build" ]; then
    echo "Build directory not found. Running build process first..."
    npm run build
    
    # Check if build was successful
    if [ $? -ne 0 ]; then
        echo "Build failed. Please fix the errors and try again."
        exit 1
    fi
fi

# Install serve if not already installed
if ! command -v npx serve &> /dev/null; then
    echo "Installing serve package..."
    npm install -g serve
fi

# Serve the production build
echo "Starting local server for production build preview..."
echo "The application will be available at http://localhost:5000"
npx serve -s build

exit 0