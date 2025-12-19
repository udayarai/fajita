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
  if (!password.split("").some(char => "!@#$%^&*()_+".includes(char))) {
    return false
  }
  // regex for password containing at least one uppercase
  if (!password.match(/[A-Z]/)) {
    return false;
  }
  // regex for password containing at least one lowercase
  if (!password.match(/[a-z]/)) {
    return false;
  }
  return true;
}

module.exports = isValid;