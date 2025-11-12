#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Flattens a nested JSON object into dot notation keys
 * @param {Object} obj - The object to flatten
 * @param {string} prefix - The prefix for keys
 * @returns {Object} Flattened object
 */
function flattenObject(obj, prefix = '') {
  const flattened = {};

  for (const [key, value] of Object.entries(obj)) {
    const newKey = prefix ? `${prefix}_${key}` : key;

    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(flattened, flattenObject(value, newKey));
    } else {
      flattened[newKey] = value;
    }
  }

  return flattened;
}

/**
 * Converts a JSON object to .env format
 * @param {Object} jsonObj - The JSON object to convert
 * @returns {string} The .env formatted string
 */
function jsonToEnv(jsonObj) {
  const flattened = flattenObject(jsonObj);
  const envLines = [];

  for (const [key, value] of Object.entries(flattened)) {
    // Convert key to uppercase and replace dots/spaces with underscores
    const envKey = key.toUpperCase().replace(/[.\s-]/g, '_');

    // Wrap value in single quotes and escape any single quotes in the value
    let envValue = String(value).replace(/'/g, "\\'");

    envLines.push(`${envKey}='${envValue}'`);
  }

  return envLines.join('\n');
}

/**
 * Main function
 */
function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.error('Usage: node json-to-env.js <input.json> [output.env]');
    console.error('Example: node json-to-env.js config.json .env');
    process.exit(1);
  }

  const inputFile = args[0];
  const outputFile = args[1] || '.env';

  // Check if input file exists
  if (!fs.existsSync(inputFile)) {
    console.error(`Error: Input file '${inputFile}' not found`);
    process.exit(1);
  }

  try {
    // Read and parse JSON file
    const jsonContent = fs.readFileSync(inputFile, 'utf8');
    const jsonObj = JSON.parse(jsonContent);

    // Convert to .env format
    const envContent = jsonToEnv(jsonObj);

    // Write to output file
    fs.writeFileSync(outputFile, envContent);

    console.log(`✓ Successfully converted ${inputFile} to ${outputFile}`);
    console.log(`✓ Generated ${envContent.split('\n').length} environment variables`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

// Export functions for use as a module
module.exports = { jsonToEnv, flattenObject };
