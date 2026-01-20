const { paginate, pick, omit, isValidEmail, capitalize, truncate, chunk } =
  require('../../src/utils/helpers');

describe('paginate', () => {
  test('calculates correctly', () => {
    expect(paginate(100, 2, 10)).toMatchObject({ total: 100, page: 2, totalPages: 10 });
  });
  test('first page has no prev', () => expect(paginate(50, 1, 10).hasPrev).toBe(false));
  test('last page has no next', () => expect(paginate(50, 5, 10).hasNext).toBe(false));
});

describe('pick / omit', () => {
  test('pick selects keys', () => expect(pick({ a:1,b:2 }, ['a'])).toEqual({ a:1 }));
  test('omit removes keys', () => expect(omit({ a:1,b:2 }, ['b'])).toEqual({ a:1 }));
});

describe('isValidEmail', () => {
  test.each(['user@example.com', 'x+y@domain.co'])('valid: %s', e =>
    expect(isValidEmail(e)).toBe(true));
  test.each(['@domain', 'user@'])('invalid: %s', e =>
    expect(isValidEmail(e)).toBe(false));
});

describe('capitalize', () => {
  test('capitalizes first char', () => expect(capitalize('hello')).toBe('Hello'));
});

describe('truncate', () => {
  test('truncates long strings', () => expect(truncate('hello world', 5)).toBe('hello...'));
});

// Edge cases
describe('chunk', () => {
  test('splits array', () => expect(chunk([1,2,3,4,5], 2)).toEqual([[1,2],[3,4],[5]]));
});
