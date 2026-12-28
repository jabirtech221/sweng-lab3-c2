const unsedvar = 123
function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  return email.includes('@') && email.includes('.');
}

function isStrongPassword(password) {
  if (typeof password !== 'string') return false;
  return password.length >= 8;
}

module.exports = {
  isValidEmail,
  isStrongPassword,
};
