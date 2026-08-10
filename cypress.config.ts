import { defineConfig } from "cypress";
import { exec } from "child_process";

export default defineConfig({
  e2e: {
    setupNodeEvents(on) {
      on("task", {
        prepareDatabase() {
          return new Promise((resolve, reject) => {
            exec(
              "npm run prepare:test-db",
              {
                cwd: "./server",
              },
              (error, stdout, stderr) => {
                if (error) {
                  console.error(stderr);
                  reject(error);
                  return;
                }

                console.log(stdout);
                resolve(null);
              },
            );
          });
        },
      });
    },

    baseUrl: "http://localhost:5173",
  },
});
