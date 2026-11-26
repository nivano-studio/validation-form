const emailInput = document.querySelector("#email");
const emailRule = document.querySelector("#email-rule");

emailInput.addEventListener("input", () => {
  // @ capturando tudo digitado no input
  const value = emailInput.value;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // @ Condição que valida se o value está dentro do padrão do regex
  const emailIsValid = emailRegex.test(value); // true or false

  if (emailIsValid) {
    emailRule.textContent = "Email válido!";
    // @ Adicione class validaRule no Span
    emailRule.classList.add("validaRule");
    emailRule.classList.remove("invalideRule");
  } else {
    emailRule.textContent = "Insira um endereço de e-mail válido";
    emailRule.classList.add("invalideRule");
    emailRule.classList.remove("validaRule");
  }
});

const passwordInput = document.querySelector("#password");
const numberRule = document.querySelector("#lengthRule");
passwordInput.addEventListener("input", () => {
  const valuePass = passwordInput.value;
  console.log(valuePass);
  if (valuePass.length >= 8) {
    // @ Adicione class validaRule no Span
    numberRule.textContent = "Senha Valida";
    numberRule.classList.add("validaRule");
    numberRule.classList.remove("invalideRule");
    numberRule.querySelector(".icon").src = "assets/check.svg";
  } else {
    numberRule.textContent = "Pelo menos 8 caracteres";
    numberRule.classList.add("invalideRule");
    numberRule.classList.remove("validaRule");
    numberRule.querySelector(".icon").src = "assets/erro.svg";
  }
});

// @ Capando evento e mudando estado de #mensagem
// button.addEventListener("click", () => {
//   if (mensagem.style.display === "none") {
//     mensagem.style.display = "block";
//   } else {
//     mensagem.style.display = "none";
//   }
// });
