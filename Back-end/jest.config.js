export default {
  testEnvironment: "node",

  // Prépare la base avant les tests
  setupFilesAfterEnv: ["<rootDir>/tests/setup.js"],

  // Les tests partagent la même base
  maxWorkers: 1,
};