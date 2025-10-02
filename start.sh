#!/bin/bash

# CaseBuddy React Start Script
# This script helps users get started with the CaseBuddy React application

echo "Starting CaseBuddy React setup..."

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

# Install dependencies
echo "Installing dependencies..."
npm install

# Start the development server
echo "Starting the development server..."
echo "The application will be available at http://localhost:3000"
npm start