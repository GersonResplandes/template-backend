import { AppError } from '../src/utils/AppError';

describe('AppError', () => {
  it('usa status 400 por padrão', () => {
    const error = new AppError('Requisição inválida');

    expect(error).toBeInstanceOf(Error);
    expect(error.message).toBe('Requisição inválida');
    expect(error.statusCode).toBe(400);
    expect(error.name).toBe('AppError');
  });

  it('aceita um status customizado', () => {
    const error = new AppError('Não encontrado', 404);

    expect(error.statusCode).toBe(404);
  });
});
