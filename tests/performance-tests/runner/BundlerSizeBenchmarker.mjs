import esbuild from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import webpack from "webpack";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APPLICATIONS_DIR = path.join(__dirname, "..", "applications");
const DIST_DIR = path.join(__dirname, "..", "dist-perf");

/** Output directory holding every file one bundler emitted for one application. */
export function bundleDir(bundler, application) {
  const dir = path.resolve(DIST_DIR, `${bundler}-${application}`);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

/** Total bytes of all emitted chunks, since a bundler may split code even when asked not to. */
function directoryBytes(dir) {
  return fs
    .readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile())
    .reduce((sum, e) => sum + fs.statSync(path.join(e.parentPath, e.name)).size, 0);
}

export class BundlerSizeBenchmarker {
  constructor({ application }) {
    this.application = application;
  }

  async webpack() {
    const outdir = bundleDir("webpack", this.application);
    return new Promise((resolve, reject) => {
      webpack(
        {
          mode: "production",
          entry: path.resolve(APPLICATIONS_DIR, this.application),
          target: "web",
          output: { path: outdir, filename: "index.js", library: "dist" },
          optimization: {
            minimize: true,
            splitChunks: false,
            runtimeChunk: false,
            sideEffects: true,
            usedExports: true,
          },
          stats: "none",
        },
        (err, stats) => {
          if (err) return reject(err);
          if (stats?.hasErrors()) return reject(new Error(stats.toString("errors-only")));
          resolve({ bundler: "webpack", bytes: directoryBytes(outdir) });
        }
      );
    });
  }

  async rollup() {
    const outdir = bundleDir("rollup", this.application);
    await build({
      logLevel: "silent",
      resolve: {
        conditions: ["browser", "module", "import"],
      },
      build: {
        outDir: outdir,
        lib: {
          entry: path.resolve(APPLICATIONS_DIR, this.application),
          name: "dist",
          fileName: () => "index.js",
          formats: ["es"],
        },
        minify: true,
        emptyOutDir: false,
        rollupOptions: { external: [], output: { codeSplitting: false } },
      },
    });
    return { bundler: "rollup", bytes: directoryBytes(outdir) };
  }

  async esbuild() {
    const outdir = bundleDir("esbuild", this.application);
    await esbuild.build({
      entryPoints: [path.resolve(APPLICATIONS_DIR, this.application)],
      platform: "browser",
      bundle: true,
      minify: true,
      mainFields: ["browser", "module", "main"],
      outfile: path.join(outdir, "index.js"),
      format: "esm",
      target: "es2022",
    });
    return { bundler: "esbuild", bytes: directoryBytes(outdir) };
  }

  async all() {
    return Promise.all([this.rollup(), this.webpack(), this.esbuild()]);
  }
}
