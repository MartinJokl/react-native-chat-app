
export function validateUsername(username: string): string | undefined {
  if (username.length < 3) {
    return "Username is too short.";
  }
  if (username.length > 30) {
    return "Username is too long."
  }
  
  for (const character of username) {
    if(!/^[a-z0-9_.]/i.test(character)) {
      return `Your username can not include '${character}'`
    }
  }
}

export function validateEmail(email: string): string | undefined {
  if (!email.includes("@")) { // TODO: improve
    return "Email is invalid.";
  }
}

export function validateDisplayname(displayname: string): string | undefined {
  if (displayname.length === 0) {
    return "Enter a display name.";
  }
}

export function validatePassword(password: string, confirmPassword: string): string | undefined {
  if (password !== confirmPassword) {
    return "Password and confirm password do not match."
  }
  if (password.length < 8) {
    return "Password is too short.";
  }
  if (password.length > 128) {
    return "Password is too long.";
  }
}

export function validateAll(username: string, email: string, displayname: string, password: string, confirmPassword: string): string | undefined {
  const usernameMsg = validateUsername(username);
  const emailMsg = validateEmail(email);
  const displaynameMsg = validateDisplayname(displayname);
  const passwordMsg = validatePassword(password, confirmPassword);

  if (usernameMsg) return usernameMsg;
  if (emailMsg) return emailMsg;
  if (displaynameMsg) return displaynameMsg;
  if (passwordMsg) return passwordMsg;
}