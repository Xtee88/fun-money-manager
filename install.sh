#!/usr/bin/env bash
set -euo pipefail

echo ""
echo " =========================================="
echo "  fun-money-manager - Install Script"
echo " =========================================="
echo ""

# Check for Node.js
if ! command -v node &>/dev/null; then
    echo "[ERROR] Node.js is not installed or not in PATH."
    echo ""
    echo "Please install Node.js from https://nodejs.org/"
    echo "Or use nvm: https://github.com/nvm-sh/nvm#installing-and-updating"
    echo ""
    exit 1
fi

NODE_VERSION=$(node --version)
echo "[OK] Node.js found: $NODE_VERSION"

# Check for npm
if ! command -v npm &>/dev/null; then
    echo "[ERROR] npm is not installed or not in PATH."
    exit 1
fi

NPM_VERSION=$(npm --version)
echo "[OK] npm found: $NPM_VERSION"
echo ""

# Install dependencies
echo "Installing dependencies..."
echo ""
npm install

echo ""
echo " =========================================="
echo "  Installation complete!"
echo " =========================================="
echo ""
echo "To start the development server, run:"
echo ""
echo "  npm run dev"
echo ""
echo "The app will be available at http://localhost:8080"
echo ""
