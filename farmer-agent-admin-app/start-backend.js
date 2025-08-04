import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class BackendManager {
  constructor() {
    this.backendProcess = null;
    this.backendPath = path.join(__dirname, '..', 'croprecommendation');
    this.isRunning = false;
  }

  async checkBackendStatus() {
    try {
      const response = await fetch('http://localhost:5000/api/model-status');
      return response.ok;
    } catch (error) {
      return false;
    }
  }

  async startBackend() {
    if (this.isRunning) {
      console.log('Backend is already running');
      return;
    }

    // Check if Python is available
    try {
      const pythonCheck = spawn('python', ['--version']);
      pythonCheck.on('error', () => {
        console.error('Python is not installed or not in PATH');
        process.exit(1);
      });
    } catch (error) {
      console.error('Python is not available');
      process.exit(1);
    }

    // Check if the backend directory exists
    if (!fs.existsSync(this.backendPath)) {
      console.error(`Backend directory not found: ${this.backendPath}`);
      process.exit(1);
    }

    // Check if app.py exists
    const appPath = path.join(this.backendPath, 'app.py');
    if (!fs.existsSync(appPath)) {
      console.error(`app.py not found: ${appPath}`);
      process.exit(1);
    }

    console.log('🌱 Starting Crop Recommendation Backend...');
    console.log(`📁 Backend path: ${this.backendPath}`);

    // Start the Python backend
    this.backendProcess = spawn('python', ['app.py'], {
      cwd: this.backendPath,
      stdio: 'pipe'
    });

    this.isRunning = true;

    // Handle backend output
    this.backendProcess.stdout.on('data', (data) => {
      const output = data.toString();
      console.log(`[Backend] ${output.trim()}`);
      
      // Check if backend is ready
      if (output.includes('Starting web application') || output.includes('Running on')) {
        console.log('✅ Backend started successfully!');
        console.log('🌐 Backend URL: http://localhost:5000');
      }
    });

    this.backendProcess.stderr.on('data', (data) => {
      const error = data.toString();
      console.error(`[Backend Error] ${error.trim()}`);
    });

    this.backendProcess.on('close', (code) => {
      console.log(`[Backend] Process exited with code ${code}`);
      this.isRunning = false;
    });

    this.backendProcess.on('error', (error) => {
      console.error(`[Backend] Failed to start: ${error.message}`);
      this.isRunning = false;
    });

    // Wait a bit for the backend to start
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Check if backend is responding
    const isBackendReady = await this.checkBackendStatus();
    if (isBackendReady) {
      console.log('✅ Backend is ready and responding!');
    } else {
      console.log('⚠️  Backend might still be starting up...');
    }
  }

  stopBackend() {
    if (this.backendProcess && this.isRunning) {
      console.log('🛑 Stopping backend...');
      this.backendProcess.kill('SIGTERM');
      this.isRunning = false;
    }
  }

  // Graceful shutdown
  setupGracefulShutdown() {
    process.on('SIGINT', () => {
      console.log('\n🛑 Received SIGINT, shutting down gracefully...');
      this.stopBackend();
      process.exit(0);
    });

    process.on('SIGTERM', () => {
      console.log('\n🛑 Received SIGTERM, shutting down gracefully...');
      this.stopBackend();
      process.exit(0);
    });
  }
}

// Main execution
async function main() {
  const backendManager = new BackendManager();
  
  // Setup graceful shutdown
  backendManager.setupGracefulShutdown();

  try {
    await backendManager.startBackend();
    
    // Keep the process alive
    console.log('🚀 Backend manager is running. Press Ctrl+C to stop.');
    
    // Check backend status periodically
    setInterval(async () => {
      const isReady = await backendManager.checkBackendStatus();
      if (!isReady && backendManager.isRunning) {
        console.log('⚠️  Backend appears to be down, attempting restart...');
        backendManager.stopBackend();
        await backendManager.startBackend();
      }
    }, 30000); // Check every 30 seconds
    
  } catch (error) {
    console.error('❌ Failed to start backend:', error);
    process.exit(1);
  }
}

// Run if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}

export default BackendManager; 