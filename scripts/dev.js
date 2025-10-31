// i stole this code from stack overflow, i'm not a fan of javascript but it works so i'm using it lol sorry not sorry

const { spawn } = require('child_process');
const net = require('net');

function getRandomPort(min = 3000, max = 9999) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function isPortAvailable(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.listen(port, () => {
      server.once('close', () => resolve(true));
      server.close();
    });
    server.on('error', () => resolve(false));
  });
}

async function findAvailablePort() {
  let attempts = 0;
  const maxAttempts = 100;
  
  while (attempts < maxAttempts) {
    const port = getRandomPort();
    const available = await isPortAvailable(port);
    
    if (available) {
      return port;
    }
    
    attempts++;
  }
  
  // Fallback: try ports sequentially starting from 3000
  for (let port = 3000; port <= 9999; port++) {
    const available = await isPortAvailable(port);
    if (available) {
      return port;
    }
  }
  
  throw new Error('Could not find an available port');
}

async function startDevServer() {
  try {
    const port = await findAvailablePort();
    console.log(`🚀 Starting Next.js dev server on port ${port}...\n`);
    
    // Try to find the next binary in node_modules, fall back to npx
    const path = require('path');
    const fs = require('fs');
    const nextBin = path.join(process.cwd(), 'node_modules', '.bin', 'next');
    
    let command, args;
    if (fs.existsSync(nextBin)) {
      command = process.platform === 'win32' ? nextBin + '.cmd' : nextBin;
      args = ['dev', '-p', port.toString()];
    } else {
      command = 'npx';
      args = ['next', 'dev', '-p', port.toString()];
    }
    
    const nextDev = spawn(command, args, {
      stdio: 'inherit',
      shell: true,
      cwd: process.cwd(),
    });
    
    nextDev.on('error', (error) => {
      console.error('Error starting dev server:', error);
      process.exit(1);
    });
    
    process.on('SIGINT', () => {
      nextDev.kill();
      process.exit();
    });
    
    process.on('SIGTERM', () => {
      nextDev.kill();
      process.exit();
    });
  } catch (error) {
    console.error('Failed to start dev server:', error);
    process.exit(1);
  }
}

startDevServer();

