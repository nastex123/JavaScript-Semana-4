const users = [
  { username: "admin", password: "1234", role: "admin" },
  { username: "user", password: "1234", role: "user" }
];

let currentUser = JSON.parse(localStorage.getItem("user")) || null;

function login(username, password) {
  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) return false;

  currentUser = user;
  localStorage.setItem("user", JSON.stringify(user));
  return true;
}

function logout() {
  currentUser = null;
  localStorage.removeItem("user");
  location.hash = "#/login";
}

function getUser() {
  return currentUser;
}