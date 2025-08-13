const loginBox = document.querySelector(".login");

loginBox.addEventListener('click', () => {
    loginBox.classList.add('circle');
    document.querySelector(".logbtn").textContent = "";
  });