#!/bin/bash
cd "$(dirname "$0")"
echo "Starting Swarve dev server..."
npx kill-port 3000 2>/dev/null
npm run dev
