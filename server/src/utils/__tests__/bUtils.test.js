const { isValidUser, isAdminUser, getQuestionTitle, getQuestionDetailLink, getQuestionCommentDetailLink } = require('../bUtils');

describe('isValidUser', () => {
  it('should return false for null/undefined user', () => {
    expect(isValidUser(null)).toBe(false);
    expect(isValidUser(undefined)).toBe(false);
  });

  it('should return false for user without _id', () => {
    expect(isValidUser({})).toBe(false);
    expect(isValidUser({ name: 'test' })).toBe(false);
  });

  it('should return false for deleted user', () => {
    expect(isValidUser({ _id: '123', isDelete: true })).toBe(false);
  });

  it('should return false for banned user', () => {
    expect(isValidUser({ _id: '123', authority: 'ban' })).toBe(false);
  });

  it('should return false for deleted and banned user', () => {
    expect(isValidUser({ _id: '123', isDelete: true, authority: 'ban' })).toBe(false);
  });

  it('should return true for valid user', () => {
    expect(isValidUser({ _id: '123', isDelete: false, authority: 'user' })).toBe(true);
  });

  it('should return true for valid admin user', () => {
    expect(isValidUser({ _id: '123', isDelete: false, authority: 'admin' })).toBe(true);
  });
});

describe('isAdminUser', () => {
  it('should return false for null/undefined user', () => {
    expect(isAdminUser(null)).toBe(false);
    expect(isAdminUser(undefined)).toBe(false);
  });

  it('should return false for user without _id', () => {
    expect(isAdminUser({ authority: 'admin' })).toBe(false);
  });

  it('should return false for user without authority', () => {
    expect(isAdminUser({ _id: '123' })).toBe(false);
  });

  it('should return false for non-admin user', () => {
    expect(isAdminUser({ _id: '123', authority: 'user' })).toBe(false);
  });

  it('should return true for admin user', () => {
    expect(isAdminUser({ _id: '123', authority: 'admin' })).toBe(true);
  });

  it('should return true for authority containing admin', () => {
    expect(isAdminUser({ _id: '123', authority: 'superadmin' })).toBe(true);
  });
});

describe('getQuestionTitle', () => {
  it('should return empty string for null/undefined question', () => {
    expect(getQuestionTitle(null)).toBe('');
    expect(getQuestionTitle(undefined)).toBe('');
  });

  it('should return sanitized name if name exists', () => {
    const question = { name: 'What is JavaScript?' };
    expect(getQuestionTitle(question)).toBe('What is JavaScript?');
  });

  it('should sanitize XSS in name', () => {
    const question = { name: '<script>alert("xss")</script>Hello' };
    const result = getQuestionTitle(question);
    expect(result).not.toContain('<script>');
    expect(result).toContain('Hello');
  });

  it('should extract text from HTML detail when no name', () => {
    const question = { name: '', detail: '<p>This is a question</p>' };
    const result = getQuestionTitle(question);
    expect(result).toBe('This is a question');
  });

  it('should trim whitespace from detail text', () => {
    const question = { name: '', detail: '<p>  question text  </p>' };
    const result = getQuestionTitle(question);
    expect(result).toBe('question text');
  });
});

describe('getQuestionDetailLink', () => {
  it('should return empty string for null/undefined question', () => {
    expect(getQuestionDetailLink(null)).toBe('');
    expect(getQuestionDetailLink(undefined)).toBe('');
  });

  it('should return relative link by default', () => {
    const question = { _id: 'q123' };
    expect(getQuestionDetailLink(question)).toBe('/qd/q123');
  });

  it('should return relative link when full=false', () => {
    const question = { _id: 'q123' };
    expect(getQuestionDetailLink(question, false)).toBe('/qd/q123');
  });

  it('should return full link when full=true', () => {
    const question = { _id: 'q123' };
    const result = getQuestionDetailLink(question, true);
    expect(result).toBe('https://www.mianshiya.com/qd/q123');
  });
});

describe('getQuestionCommentDetailLink', () => {
  it('should return empty string when questionId is missing', () => {
    expect(getQuestionCommentDetailLink(null, 'c1')).toBe('');
    expect(getQuestionCommentDetailLink(undefined, 'c1')).toBe('');
    expect(getQuestionCommentDetailLink('', 'c1')).toBe('');
  });

  it('should return empty string when commentId is missing', () => {
    expect(getQuestionCommentDetailLink('q1', null)).toBe('');
    expect(getQuestionCommentDetailLink('q1', undefined)).toBe('');
    expect(getQuestionCommentDetailLink('q1', '')).toBe('');
  });

  it('should return relative link by default', () => {
    expect(getQuestionCommentDetailLink('q1', 'c1')).toBe('/qd/q1/c/c1');
  });

  it('should return relative link when full=false', () => {
    expect(getQuestionCommentDetailLink('q1', 'c1', false)).toBe('/qd/q1/c/c1');
  });

  it('should return full link when full=true', () => {
    const result = getQuestionCommentDetailLink('q1', 'c1', true);
    expect(result).toBe('https://www.mianshiya.com/qd/q1/c/c1');
  });
});
