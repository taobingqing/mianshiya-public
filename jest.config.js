module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^umi$': '<rootDir>/src/__mocks__/umi.ts',
    '^braft-editor$': '<rootDir>/src/__mocks__/braft-editor.ts',
    '^copy-to-clipboard$': '<rootDir>/src/__mocks__/copy-to-clipboard.ts',
    '^antd$': '<rootDir>/src/__mocks__/antd.ts',
  },
  testMatch: ['**/__tests__/**/*.test.ts'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {
      tsconfig: {
        jsx: 'react-jsx',
        module: 'esnext',
        target: 'esnext',
        moduleResolution: 'node',
        esModuleInterop: true,
        allowSyntheticDefaultImports: true,
        strict: false,
        noUnusedLocals: false,
        noImplicitAny: false,
        skipLibCheck: true,
        baseUrl: '.',
        paths: {
          '@/*': ['./src/*'],
          'umi': ['./src/__mocks__/umi.ts'],
          'braft-editor': ['./src/__mocks__/braft-editor.ts'],
        },
      },
      diagnostics: {
        ignoreCodes: [2724, 2307, 7016],
      },
    }],
  },
};
