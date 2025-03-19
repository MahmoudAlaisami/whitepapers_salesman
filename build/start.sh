#!/bin/bash

PORT=5001
echo "Starting deployment process..."

# Install dependencies
echo "Installing dependencies..."
npm install

# Kill any process using the port
echo "Killing any process using port ${PORT}..."
if lsof -t -i:${PORT} > /dev/null 2>&1; then
  kill -9 $(lsof -t -i:${PORT})
  echo "Killed process using port ${PORT}"
else
  echo "No process was using port ${PORT}"
fi

# Start the server
echo "Starting server..."
nohup ./node_modules/vite/bin/vite.js preview --port ${PORT} --host > /dev/null 2>&1 &

echo "Server started successfully!" 