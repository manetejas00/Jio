module.exports = {
  apps: [
    {
      name: "jiomarketing",
      script: "server.js",
      cwd: "/var/www/jiomarketing/current",
      instances: "max",
      exec_mode: "cluster",
      autorestart: true,
      watch: false,
      max_memory_restart: "800M",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        HOSTNAME: "127.0.0.1",
      },
      error_file: "/var/www/jiomarketing/logs/err.log",
      out_file: "/var/www/jiomarketing/logs/out.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss Z",
      kill_timeout: 5000,
      listen_timeout: 10000,
    },
  ],
};
