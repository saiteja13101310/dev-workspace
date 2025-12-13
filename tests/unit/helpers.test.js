const { paginate, pick, isValidEmail } = require('../../src/utils/helpers');

describe('paginate', () => {
  test('calculates correctly', () => {
    const r = paginate(100, 2, 10);
    expect(r.totalPages).toBe(10);
    expect(r.hasNext).toBe(true);
    expect(r.hasPrev).toBe(true);
  });
  test('first page has no prev', () => {
    expect(paginate(50, 1, 10).hasPrev).toBe(false);
  });
});

describe('pick', () => {
  test('picks keys', () => {
    expect(pick({ a: 1, b: 2, c: 3 }, ['a', 'c'])).toEqual({ a: 1, c: 3 });
  });
});

describe('isValidEmail', () => {
  test('valid email', () => expect(isValidEmail('user@example.com')).toBe(true));
  test('invalid email', () => expect(isValidEmail('bad')).toBe(false));
});
