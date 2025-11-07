/** @type {Partial<import("typedoc").TypeDocOptions>} */
const config = {
  name: "My API",
  entryPoints: ["../src/index.ts"],
  out: "../out/api",
  hideGenerator: true,
  disableSources: true,
  githubPages: false,
  excludeExternals: true,
  excludeInternal: true,
  excludePrivate: true,
  readme: "none",
  plugin: ["./plugin/dist/index.js"],
  theme: "custom"
};

export default config;
