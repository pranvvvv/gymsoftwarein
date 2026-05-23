#!/usr/bin/env node

/**
 * FitBoat Modern - Setup and Development Script
 * This script helps set up and manage the FitBoat Modern project
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  red: '\x1b[31m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function banner() {
  console.clear();
  log('╔════════════════════════════════════════╗', 'blue');
  log('║     🏋️ FitBoat Modern Setup    ║', 'blue');
  log('║  Modern Gym Management System           ║', 'blue');
  log('╚════════════════════════════════════════╝', 'blue');
  console.log('');
}

function checkDependencies() {
  log('📋 Checking dependencies...', 'yellow');
  
  try {
    execSync('node --version', { stdio: 'ignore' });
    log('✓ Node.js installed', 'green');
  } catch {
    log('✗ Node.js not installed', 'red');
    process.exit(1);
  }

  try {
    execSync('npm --version', { stdio: 'ignore' });
    log('✓ npm installed', 'green');
  } catch {
    log('✗ npm not installed', 'red');
    process.exit(1);
  }

  console.log('');
}

function installDependencies() {
  log('📦 Installing dependencies...', 'yellow');
  try {
    execSync('npm install', { stdio: 'inherit' });
    log('✓ Dependencies installed', 'green');
  } catch {
    log('✗ Failed to install dependencies', 'red');
    process.exit(1);
  }
  console.log('');
}

function setupEnvironment() {
  log('⚙️ Setting up environment...', 'yellow');

  const envFile = '.env.local';
  if (!fs.existsSync(envFile)) {
    fs.writeFileSync(envFile, `# FitBoat Modern Environment Variables
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=FitBoat Modern
NEXT_PUBLIC_APP_VERSION=1.0.0
`);
    log('✓ .env.local created', 'green');
  } else {
    log('✓ .env.local already exists', 'green');
  }

  console.log('');
}

function showMenu() {
  log('\n📌 Available Commands:', 'bright');
  log('  1. npm run dev        - Start development server', 'blue');
  log('  2. npm run build      - Build for production', 'blue');
  log('  3. npm start          - Start production server', 'blue');
  log('  4. npm run lint       - Run ESLint', 'blue');
  log('  5. npm run type-check - Run TypeScript check', 'blue');
  console.log('');
  log('📱 Access the app at:', 'bright');
  log('  http://localhost:3000', 'green');
  console.log('');
  log('🔐 Default Credentials:', 'bright');
  log('  Username: 6304308774', 'yellow');
  log('  Password: pranav123', 'yellow');
  console.log('');
}

function main() {
  banner();
  checkDependencies();
  
  const args = process.argv.slice(2);
  
  if (args[0] === '--install-only') {
    installDependencies();
    log('✓ Setup complete! Run "npm run dev" to start.', 'green');
    return;
  }

  if (fs.existsSync('node_modules')) {
    log('✓ Dependencies already installed', 'green');
    console.log('');
  } else {
    installDependencies();
  }

  setupEnvironment();

  log('✓ Setup complete!', 'green');
  showMenu();

  log('Next steps:', 'bright');
  log('  $ npm run dev', 'yellow');
  console.log('');
}

main();
