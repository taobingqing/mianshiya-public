const MyError = require('../index');
const {
  REQUEST_PARAMS_ERROR_CODE,
  NO_AUTH_ERROR_CODE,
  FORBIDDEN_ERROR_CODE,
  SYSTEM_ERROR_CODE,
} = require('../errorCode');

describe('MyError', () => {
  it('should create an error with code and message', () => {
    const error = new MyError(400, 'Bad Request');
    expect(error.code).toBe(400);
    expect(error.message).toBe('Bad Request');
    expect(error.name).toBe('MyError');
  });

  it('should be an instance of Error', () => {
    const error = new MyError(500, 'Server Error');
    expect(error).toBeInstanceOf(Error);
    expect(error).toBeInstanceOf(MyError);
  });

  it('should work with REQUEST_PARAMS_ERROR_CODE', () => {
    const error = new MyError(REQUEST_PARAMS_ERROR_CODE, '请求参数错误');
    expect(error.code).toBe(400);
    expect(error.message).toBe('请求参数错误');
  });

  it('should work with NO_AUTH_ERROR_CODE', () => {
    const error = new MyError(NO_AUTH_ERROR_CODE, '未登录');
    expect(error.code).toBe(401);
    expect(error.message).toBe('未登录');
  });

  it('should work with FORBIDDEN_ERROR_CODE', () => {
    const error = new MyError(FORBIDDEN_ERROR_CODE, '禁止访问');
    expect(error.code).toBe(403);
    expect(error.message).toBe('禁止访问');
  });

  it('should work with SYSTEM_ERROR_CODE', () => {
    const error = new MyError(SYSTEM_ERROR_CODE, '系统错误');
    expect(error.code).toBe(500);
    expect(error.message).toBe('系统错误');
  });

  it('should have a stack trace', () => {
    const error = new MyError(500, 'test error');
    expect(error.stack).toBeDefined();
    expect(error.stack).toContain('test error');
  });
});

describe('Error Codes', () => {
  it('should have correct values for all error codes', () => {
    expect(REQUEST_PARAMS_ERROR_CODE).toBe(400);
    expect(NO_AUTH_ERROR_CODE).toBe(401);
    expect(FORBIDDEN_ERROR_CODE).toBe(403);
    expect(SYSTEM_ERROR_CODE).toBe(500);
  });
});
