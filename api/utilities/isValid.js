function isValid(password) {
  if (typeof password !== "string") {
    return false;
  }
  if (password.length < 8) {
    return false;
  }
  if (!password.split("").some(char => "0123456789".includes(char))) {
    return false
  }
  if (!password.split("").some(char => "@£$%^&*#!?".includes(char))) {
    return false
  }
  return true;
}

module.exports = isValid;