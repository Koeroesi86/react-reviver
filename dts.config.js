/** @type import('dts-bundle-generator/config-schema').BundlerConfig */
module.exports = {
  entries: [
    {
      filePath: "./src/index.tsx",
      outFile: "./dist/index.d.ts",
      output: { exportReferencedTypes: true },
    }
  ]
};
