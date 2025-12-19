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
  // if password does not contain an upper case latter
  if (!password.includes(/[A-Z]/)) {
    return false;
  }
  // if password does not contain a lower case latter
  if (!password.includes(/[a-z]/)) {
    return false;
  }
  return true;
}

module.exports = isValid;