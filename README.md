# JSON to ENV Converter

A simple Node.js utility that converts JSON configuration files into .env format. Supports nested objects and automatically flattens them using underscore notation.

## Features

- Converts JSON objects to .env format
- Flattens nested JSON structures with underscore notation
- Converts keys to uppercase
- Properly escapes single quotes in values
- Can be used as a CLI tool or imported as a module
- Zero dependencies

## Prerequisites

- Node.js >= 12.0.0
  - Check your version: `node --version`
  - Download from [nodejs.org](https://nodejs.org/)

## Installation

No installation required. Simply clone or download the script:

```bash
git clone https://github.com/adonamarkkevin/json2env.git
cd json2env
```

Or make it executable globally:

```bash
chmod +x json2env.js
# Optionally link it globally
npm link
```

## Usage

### Command Line

Basic usage:

```bash
node json2env.js <input.json> [output.env]
```

If no output file is specified, it defaults to `.env`:

```bash
node json2env.js config.json
# Creates .env file
```

Specify a custom output file:

```bash
node json2env.js config.json my-variables.env
```

### As a Module

You can also import and use the functions in your own Node.js code:

```javascript
const { jsonToEnv, flattenObject } = require('./json2env.js');

const config = {
  database: {
    host: 'localhost',
    port: 5432
  },
  api: {
    key: 'secret-key'
  }
};

const envString = jsonToEnv(config);
console.log(envString);
// Output:
// DATABASE_HOST='localhost'
// DATABASE_PORT='5432'
// API_KEY='secret-key'
```

## How It Works

### Nested Object Flattening

The script flattens nested JSON objects using underscores. See the included `sample.json` and `sample.env` files for a complete example.

**Input JSON (sample.json):**
```json
{
  "database": {
    "host": "localhost",
    "port": "5432",
    "username": "admin",
    "password": "secret123"
  },
  "api": {
    "key": "your-api-key-here",
    "url": "https://api.example.com"
  },
  "app": {
    "name": "MyApp",
    "environment": "development",
    "debug": "true"
  }
}
```

**Output .env (sample.env):**
```env
DATABASE_HOST='localhost'
DATABASE_PORT='5432'
DATABASE_USERNAME='admin'
DATABASE_PASSWORD='secret123'
API_KEY='your-api-key-here'
API_URL='https://api.example.com'
APP_NAME='MyApp'
APP_ENVIRONMENT='development'
APP_DEBUG='true'
```

### Key Transformations

- Converted to uppercase
- Dots, spaces, and hyphens are replaced with underscores
- Nested objects are joined with underscores

### Value Handling

- All values are wrapped in single quotes
- Single quotes within values are escaped
- Arrays are converted to strings

## Example

Try it with the included sample files:

```bash
node json2env.js sample.json output.env
```

This will convert `sample.json` to `output.env` with all the configuration variables properly formatted.

## API Reference

### `jsonToEnv(jsonObj)`

Converts a JSON object to .env format string.

- **Parameters:**
  - `jsonObj` (Object): The JSON object to convert
- **Returns:** String in .env format

### `flattenObject(obj, prefix)`

Flattens a nested object into dot notation keys.

- **Parameters:**
  - `obj` (Object): The object to flatten
  - `prefix` (String): Optional prefix for keys
- **Returns:** Flattened object

## Security Note

**Never commit actual secrets or credentials to version control.** Best practices:

- Always add `.env` files to your `.gitignore`
- Use sample files with dummy values for documentation (like the included `sample.json`)
- Store real credentials using proper secrets management tools
- Consider using tools like `git-secrets` to prevent accidental commits of sensitive data

## Contributing

Feel free to submit issues and pull requests.
