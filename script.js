window.onload = function () {
  let menu = document.getElementById("menu");
  let logged = localStorage.getItem("loggedIn");
  let name = localStorage.getItem("username");

  // Common style for links
  const linkStyle = "color:white; text-decoration:none; padding:5px 10px; border:1px solid black; border-radius:5px; margin-right:5px; background-color:#ff66b3;";

  if (logged === "true") {
    menu.innerHTML = `
      <a href="index.html" style="${linkStyle}">Home</a>
      <a href="guidance.html" style="${linkStyle}">Guidance</a>
      <a href="about.html" style="${linkStyle}">About</a>
      <a href="contact.html" style="${linkStyle}">Contact</a>
      <span style="margin-left:auto; color:white; font-weight:bold;">Welcome, ${name}</span>
      <a href="#" onclick="logout()" style="${linkStyle}">Logout</a>
    `;
  } else {
    menu.innerHTML = `
      <a href="index.html" style="${linkStyle}">Home</a>
      <a href="guidance.html" style="${linkStyle}">Guidance</a>
      <a href="about.html" style="${linkStyle}">About</a>
      <a href="contact.html" style="${linkStyle}">Contact</a>
      <a href="login.html" style="${linkStyle}">Login</a>
    `;
  }

  // Apply pink theme to body
  document.body.style.backgroundColor = "#ffe6f0"; // Light pink background
};

function logout() {
  localStorage.setItem("loggedIn", "false");
  localStorage.removeItem("username");
  location.reload(); // Refresh page after logout
}