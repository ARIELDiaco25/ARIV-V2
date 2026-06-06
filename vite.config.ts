import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig(({ mode }) => {
  // Cargar variables del .env correspondiente (development / production)
  const env = loadEnv(mode, process.cwd()); // por defecto prefijo VITE_
  const isProd = mode === "production";
  //const appName = env.VITE_APP || "app";

  return {
    define: {
      __APP_NAME__: JSON.stringify(env.VITE_APP), // ← ahora sí toma el valor del .env
    },
    plugins: [
      react(),
      federation({
        name: "02-sinprus02",
        remotes: {
          libADMAUTO01: "http://192.168.135.31:5001/assets/LIBADMAUTO01.js",
        },
        shared: ["react", "react-dom"],
      }),
    ],
    optimizeDeps: {
      exclude: ["pdfjs-dist", "libADMAUTO01/lib-admauto01"],
    },

    resolve: {
      dedupe: ["react", "react-dom"],
    },

    server: {
      proxy: {
        MSDiaconiaProxy: "http://localhost:5096",
      },
    },
    /* build: { sourcemap: true }, */
    base: isProd ? "/WebDiaconiaCore/Scripts/18.OfficeBanking/01.ProcesosUsuales/01.OFBPRUS01/" : "/",

    build: {
      chunkSizeWarningLimit: 16000,
      //modulePreload: false,
      target: "esnext",
      minify: false,
      cssCodeSplit: false,
    },
    /*     build: {
      rollupOptions: {
        output: {
          entryFileNames: `${appName}.js`,
          chunkFileNames: `${appName}.js`,
          assetFileNames: (assetInfo) => {
            if (assetInfo.name?.endsWith(".css")) {
              return `${appName}.css`;
            }
            return `${appName}[extname]`;
          },
        },
      },
    }, */
  };
});
