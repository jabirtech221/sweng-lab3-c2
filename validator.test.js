const { isValidEmail, isStrongPassword } = require('./validator');

describe('validator', () => {
  test('isValidEmail validates basic email strings', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
    expect(isValidEmail('invalid-email')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });

  test('isStrongPassword checks minimum length', () => {
    expect(isStrongPassword('secret123')).toBe(true);
    expect(isStrongPassword('short')).toBe(false);
  });
});
