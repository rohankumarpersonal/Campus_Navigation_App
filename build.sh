#!/bin/bash

# Create the js directory if it doesn't exist
mkdir -p js

# Generate the api-keys.js file using environment variables provided by Netlify
cat <<EOF > js/api-keys.js
window.ENV = {
  FIREBASE_API_KEY: "$FIREBASE_API_KEY",
  FIREBASE_AUTH_DOMAIN: "$FIREBASE_AUTH_DOMAIN",
  FIREBASE_PROJECT_ID: "$FIREBASE_PROJECT_ID",
  FIREBASE_STORAGE_BUCKET: "$FIREBASE_STORAGE_BUCKET",
  FIREBASE_MESSAGING_SENDER_ID: "$FIREBASE_MESSAGING_SENDER_ID",
  FIREBASE_APP_ID: "$FIREBASE_APP_ID",
  FIREBASE_MEASUREMENT_ID: "$FIREBASE_MEASUREMENT_ID",
  MAPS_API_KEY: "$MAPS_API_KEY"
};
EOF

echo "api-keys.js generated successfully!"
