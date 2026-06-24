import { getLevel, isAdminUser, getQuestionDetailLink } from '../businessUtils';
import { LEVEL_LIST } from '@/constant/level';

describe('getLevel', () => {
  it('should return first level for undefined/null/zero score', () => {
    expect(getLevel(undefined)).toEqual(LEVEL_LIST[0]);
    expect(getLevel(0)).toEqual(LEVEL_LIST[0]);
  });

  it('should return V1 for score below 30', () => {
    const level = getLevel(10);
    expect(level.name).toBe('V1');
    expect(level.score).toBe(0);
  });

  it('should return V2 for score 30-99', () => {
    expect(getLevel(30).name).toBe('V2');
    expect(getLevel(50).name).toBe('V2');
    expect(getLevel(99).name).toBe('V2');
  });

  it('should return V3 for score 100-199', () => {
    expect(getLevel(100).name).toBe('V3');
    expect(getLevel(199).name).toBe('V3');
  });

  it('should return V4 for score 200-499', () => {
    expect(getLevel(200).name).toBe('V4');
    expect(getLevel(499).name).toBe('V4');
  });

  it('should return V5 for score 500-999', () => {
    expect(getLevel(500).name).toBe('V5');
    expect(getLevel(999).name).toBe('V5');
  });

  it('should return V6 for score 1000-1999', () => {
    expect(getLevel(1000).name).toBe('V6');
    expect(getLevel(1999).name).toBe('V6');
  });

  it('should return V7 for score 2000-4999', () => {
    expect(getLevel(2000).name).toBe('V7');
    expect(getLevel(4999).name).toBe('V7');
  });

  it('should return V8 for score 5000-9999', () => {
    expect(getLevel(5000).name).toBe('V8');
    expect(getLevel(9999).name).toBe('V8');
  });

  it('should return V9 for score 10000-29999', () => {
    expect(getLevel(10000).name).toBe('V9');
    expect(getLevel(29999).name).toBe('V9');
  });

  it('should return V10 (highest level) for score >= 30000', () => {
    expect(getLevel(30000).name).toBe('V10');
    expect(getLevel(100000).name).toBe('V10');
  });
});

describe('isAdminUser', () => {
  it('should return false for null/undefined user', () => {
    expect(isAdminUser(null as any)).toBe(false);
    expect(isAdminUser(undefined as any)).toBe(false);
  });

  it('should return false for user without _id', () => {
    expect(isAdminUser({ authority: 'admin' } as any)).toBe(false);
  });

  it('should return false for user without authority', () => {
    expect(isAdminUser({ _id: '123' } as any)).toBe(false);
  });

  it('should return false for non-admin user', () => {
    expect(isAdminUser({ _id: '123', authority: 'user' } as any)).toBe(false);
  });

  it('should return true for admin user', () => {
    expect(isAdminUser({ _id: '123', authority: 'admin' } as any)).toBe(true);
  });

  it('should return true for authority containing admin', () => {
    expect(isAdminUser({ _id: '123', authority: 'superadmin' } as any)).toBe(true);
  });
});

describe('getQuestionDetailLink', () => {
  it('should return empty string for falsy question', () => {
    expect(getQuestionDetailLink(null as any)).toBe('');
    expect(getQuestionDetailLink(undefined as any)).toBe('');
  });

  it('should return correct link for valid question', () => {
    const question = { _id: 'abc123' } as any;
    expect(getQuestionDetailLink(question)).toBe('/qd/abc123');
  });

  it('should handle numeric-like _id', () => {
    const question = { _id: '12345' } as any;
    expect(getQuestionDetailLink(question)).toBe('/qd/12345');
  });
});
