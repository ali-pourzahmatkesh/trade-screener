module.exports = {
    apps: [
      {
        name: "screener",
        script: "npm",
        args: "run dev",
        watch: false, // مهم 👈
        env: {
          NODE_ENV: "development"
        }
      }
    ]
  };