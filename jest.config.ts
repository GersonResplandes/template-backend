import type { Config } from 'jest';

const config: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  // Mede a cobertura de todo o src, não só dos arquivos importados pelos testes.
  // server.ts é só o bootstrap (listen + sinais) e fica fora da medição.
  collectCoverageFrom: ['src/**/*.ts', '!src/server.ts'],
  // Enforcing 90% coverage as per PROJECT_STANDARDS.md
  coverageThreshold: {
    global: {
      branches: 90,
      functions: 90,
      lines: 90,
      statements: 90,
    },
  },
};

export default config;
