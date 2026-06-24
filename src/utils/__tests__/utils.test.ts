import { isUrl, wrapPageQuery, beautifyDetail, formatDateStr, formatPartDateTimeStr, formatDateTimeStr, getCompanyImg } from '../utils';

describe('isUrl', () => {
  it('should return true for valid http URLs', () => {
    expect(isUrl('http://www.example.com')).toBe(true);
    expect(isUrl('https://www.example.com')).toBe(true);
    expect(isUrl('https://example.com/path?query=1')).toBe(true);
    expect(isUrl('http://example.com:8080/path')).toBe(true);
  });

  it('should return true for www URLs', () => {
    expect(isUrl('www.example.com')).toBe(true);
  });

  it('should return false for non-URL strings', () => {
    expect(isUrl('')).toBe(false);
    expect(isUrl('not a url')).toBe(false);
    expect(isUrl('just-text')).toBe(false);
  });
});

describe('wrapPageQuery', () => {
  it('should return the query unchanged when no pageSize is given', () => {
    const mockQuery = { limit: jest.fn().mockReturnThis(), skip: jest.fn().mockReturnThis() };
    const result = wrapPageQuery(mockQuery);
    expect(result).toBe(mockQuery);
    expect(mockQuery.limit).not.toHaveBeenCalled();
    expect(mockQuery.skip).not.toHaveBeenCalled();
  });

  it('should apply limit when pageSize is given', () => {
    const mockQuery = { limit: jest.fn().mockReturnThis(), skip: jest.fn().mockReturnThis() };
    wrapPageQuery(mockQuery, 10);
    expect(mockQuery.limit).toHaveBeenCalledWith(10);
    expect(mockQuery.skip).not.toHaveBeenCalled();
  });

  it('should apply limit and skip when both pageSize and pageNum are given', () => {
    const mockQuery = { limit: jest.fn().mockReturnThis(), skip: jest.fn().mockReturnThis() };
    wrapPageQuery(mockQuery, 10, 3);
    expect(mockQuery.limit).toHaveBeenCalledWith(10);
    expect(mockQuery.skip).toHaveBeenCalledWith(20); // 10 * (3-1) = 20
  });
});

describe('beautifyDetail', () => {
  it('should replace newlines with <br/>', () => {
    expect(beautifyDetail('line1\nline2')).toBe('line1<br/>line2');
  });

  it('should wrap URLs with anchor tags', () => {
    const input = '请访问 https://example.com/path 获取更多';
    const result = beautifyDetail(input);
    expect(result).toContain("<a href='https://example.com/path' target='_blank'>https://example.com/path</a>");
  });

  it('should handle text without URLs', () => {
    expect(beautifyDetail('plain text')).toBe('plain text');
  });

  it('should handle empty string', () => {
    expect(beautifyDetail('')).toBe('');
  });
});

describe('formatDateStr', () => {
  it('should return empty string for falsy input', () => {
    expect(formatDateStr(null)).toBe('');
    expect(formatDateStr(undefined)).toBe('');
    expect(formatDateStr('')).toBe('');
  });

  it('should format date correctly', () => {
    const date = new Date('2023-06-15T10:30:00Z');
    const result = formatDateStr(date);
    expect(result).toMatch(/2023-06-15/);
  });
});

describe('formatPartDateTimeStr', () => {
  it('should return empty string for falsy input', () => {
    expect(formatPartDateTimeStr(null)).toBe('');
    expect(formatPartDateTimeStr(undefined)).toBe('');
  });

  it('should format date with default format (YYYY-MM-DD HH:mm)', () => {
    const date = new Date('2023-06-15T10:30:00Z');
    const result = formatPartDateTimeStr(date);
    expect(result).toMatch(/2023-06-15/);
    expect(result).toMatch(/\d{2}:\d{2}$/);
  });

  it('should format date with custom format', () => {
    const date = new Date('2023-06-15T10:30:00Z');
    const result = formatPartDateTimeStr(date, 'YYYY/MM/DD');
    expect(result).toBe('2023/06/15');
  });
});

describe('formatDateTimeStr', () => {
  it('should return empty string for falsy input', () => {
    expect(formatDateTimeStr(null)).toBe('');
    expect(formatDateTimeStr(undefined)).toBe('');
  });

  it('should format date with default format (YYYY-MM-DD HH:mm:ss)', () => {
    const date = new Date('2023-06-15T10:30:45Z');
    const result = formatDateTimeStr(date);
    expect(result).toMatch(/2023-06-15/);
    expect(result).toMatch(/\d{2}:\d{2}:\d{2}$/);
  });

  it('should format date with custom format', () => {
    const date = new Date('2023-06-15T10:30:45Z');
    const result = formatDateTimeStr(date, 'MM-DD HH:mm');
    expect(result).toBe('06-15 10:30');
  });
});

describe('getCompanyImg', () => {
  const STORAGE_HOST = 'https://xxx.mianshiya.com';
  const DEFAULT_AVATAR = `${STORAGE_HOST}/logo.png`;

  it('should return default avatar for null/undefined paper', () => {
    expect(getCompanyImg(null as any)).toBe(DEFAULT_AVATAR);
    expect(getCompanyImg(undefined as any)).toBe(DEFAULT_AVATAR);
  });

  it('should return default avatar for paper without name', () => {
    expect(getCompanyImg({ name: '' } as any)).toBe(DEFAULT_AVATAR);
  });

  it('should return company image when paper name includes company key', () => {
    const paper = { name: '腾讯前端面试题' } as any;
    const result = getCompanyImg(paper);
    expect(result).toContain('tencent');
  });

  it('should return company image for 百度', () => {
    const paper = { name: '百度校招面试' } as any;
    const result = getCompanyImg(paper);
    expect(result).toContain('baidu');
  });

  it('should return default avatar if no company matches', () => {
    const paper = { name: '未知公司面试题' } as any;
    const result = getCompanyImg(paper);
    expect(result).toBe(DEFAULT_AVATAR);
  });
});
