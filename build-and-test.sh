#!/bin/bash

# CaseBuddy React Build and Test Script
# This script helps users test and build the CaseBuddy React application

echo "Starting CaseBuddy React build and test process..."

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

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

# Run tests
echo "Running tests..."
npm test -- --watchAll=false

# Check if tests passed
if [ $? -ne 0 ]; then
    echo "Tests failed. Would you like to continue with the build? (y/n)"
    read -r continue_build
    if [ "$continue_build" != "y" ]; then
        echo "Build process aborted."
        exit 1
    fi
fi

# Build the application
echo "Building the application..."
npm run build

# Check if build was successful
if [ $? -ne 0 ]; then
    echo "Build failed."
    exit 1
fi

echo "Build completed successfully!"
echo "The build artifacts are located in the 'build' directory."
echo ""
echo "To deploy to Netlify, you can run:"
echo "npx netlify deploy"
echo ""
echo "To test the production build locally, you can run:"
echo "npx serve -s build"

exit 0