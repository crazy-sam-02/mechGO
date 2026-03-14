export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

export const validateEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
};

export const validatePassword = (password: string) => {
  return PASSWORD_REGEX.test(password);
};

export const passwordRulesMessage =
  'Password must be at least 8 characters and include uppercase, lowercase, number, and special character.';
