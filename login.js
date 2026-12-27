document.getElementById("loginForm")
  .addEventListener("submit", function(event) {

    event.preventDefault();

    sessionStorage.setItem("wayfinityLoggedIn", "true");

    window.location.href = "index.html";
  });
