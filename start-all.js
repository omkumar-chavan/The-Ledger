const { spawn } = require('child_process');
const path = require('path');

console.log('⚡ Starting Synthetic Dimension Multi-Server Environment...');

// Start the Node.js Express Backend
console.log('🚀 Spawning Node.js Express Backend on port 3001...');
const backend = spawn('node', ['server.js'], { 
  stdio: 'inherit', 
  shell: true,
  cwd: __dirname
});

// Start the Next.js Frontend Dev Server
console.log('💻 Spawning Next.js Frontend Dev Server on port 3000...');
const frontend = spawn('npm', ['run', 'dev', '--prefix', 'app-code'], { 
  stdio: 'inherit', 
  shell: true,
  cwd: __dirname
});

// Handle termination of processes gracefully
const cleanup = (code) => {
  console.log('\nStopping servers...');
  backend.kill();
  frontend.kill();
  process.exit(code || 0);
};

process.on('SIGINT', () => cleanup(0));
process.on('SIGTERM', () => cleanup(0));

backend.on('close', (code) => {
  console.log(`Backend server closed with code ${code}`);
  cleanup(code);
});

frontend.on('close', (code) => {
  console.log(`Frontend server closed with code ${code}`);
  cleanup(code);
});
