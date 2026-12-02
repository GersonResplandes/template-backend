type Env = typeof import('../src/env').env;

describe('env', () => {
  const originalEnv = process.env;

  function loadEnv(vars: Record<string, string | undefined>): Env {
    process.env = { ...vars };
    let loaded: Env | undefined;
    jest.isolateModules(() => {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      loaded = require('../src/env').env;
    });
    return loaded as Env;
  }

  beforeEach(() => {
    // Impede que um .env local interfira nos testes.
    jest.doMock('dotenv', () => ({ config: jest.fn() }));
  });

  afterEach(() => {
    process.env = originalEnv;
    jest.dontMock('dotenv');
    jest.restoreAllMocks();
  });

  it('aplica os valores padrão quando nada é definido', () => {
    const env = loadEnv({});

    expect(env).toEqual({ NODE_ENV: 'development', PORT: 3000, LOG_LEVEL: 'info' });
  });

  it('converte PORT para número', () => {
    const env = loadEnv({ NODE_ENV: 'production', PORT: '8080', LOG_LEVEL: 'warn' });

    expect(env.PORT).toBe(8080);
    expect(env.NODE_ENV).toBe('production');
    expect(env.LOG_LEVEL).toBe('warn');
  });

  it('encerra o processo quando uma variável é inválida', () => {
    const exitSpy = jest.spyOn(process, 'exit').mockImplementation((() => {
      throw new Error('process.exit');
    }) as never);
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);

    expect(() => loadEnv({ NODE_ENV: 'staging' })).toThrow('process.exit');
    expect(exitSpy).toHaveBeenCalledWith(1);
    expect(consoleSpy).toHaveBeenCalled();
  });
});
