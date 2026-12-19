module.exports = {
  apps: [{
    name: 'agridetect-backend',
    script: 'server.js',
    cwd: 'D:\\AgriDetect\\backend',
    
    // Runtime configuration
    interpreter: 'node',
    node_args: '',
    
    // Process management
    instances: 1,
    exec_mode: 'fork',
    
    // Auto-restart configuration
    autorestart: true,
    watch: false,
    max_memory_restart: '500M',
    
    // Restart behavior
    min_uptime: '10s',
    max_restarts: 10,
    restart_delay: 4000,
    
    // Environment variables
    env: {
      NODE_ENV: 'production',
      PORT: 5000
    },
    
    // Logging
    error_file: 'D:\\AgriDetect\\backend\\logs\\pm2-error.log',
    out_file: 'D:\\AgriDetect\\backend\\logs\\pm2-out.log',
    log_file: 'D:\\AgriDetect\\backend\\logs\\pm2-combined.log',
    time: true,
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    
    // Other options
    merge_logs: true,
    kill_timeout: 5000,
    wait_ready: true,
    listen_timeout: 10000
  }]
};
