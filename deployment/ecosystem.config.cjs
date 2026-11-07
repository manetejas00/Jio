module.exports = {
  apps: [
    {
      name: "thenaturalbites",
      script: "server.js",
      cwd: "/var/www/thenaturalbites/current",
      instances: "max",
      exec_mode: "cluster",
      autorestart: true,
      watch: false,
      max_memory_restart: "800M",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        HOSTNAME: "0.0.0.0",
      },
      error_file: "/var/www/thenaturalbites/logs/err.log",
      out_file: "/var/www/thenaturalbites/logs/out.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss Z",
      kill_timeout: 5000,
      wait_ready: true,
      listen_timeout: 10000,
    },
  ],
};
