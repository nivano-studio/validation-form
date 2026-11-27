
// elementos html
const nameInput = document.querySelector("#nameUser");
const dateInput = document.querySelector("#dateUser");
const cpfInput = document.querySelector("#cpfUser");
const genderInput = document.querySelector("#genderUser");
const emailInput = document.querySelector("#emailUser");
const phoneInput = document.querySelector("#phoneUser");
const termsInput = document.querySelector("#inpuTerms");

// imagens
const nameRule = document.querySelector("#name-rule");
const dateRule = document.querySelector("#date-rule");
const cpfRule = document.querySelector("#cpf-rule");
const genderRule = document.querySelector("#gender-rule");
const emailRule = document.querySelector("#email-rule");
const phoneRule = document.querySelector("#phone-rule");

// validacao ddo nome
nameInput.addEventListener("input", () => {
  const name = nameInput.value;

  if (name.trim().includes(" ")) {
    nameRule.textContent = "Nome válido!";
    nameRule.classList.add("validaRule");
    nameRule.classList.remove("invalideRule");
  } else {
    nameRule.textContent = "Digite seu nome completo";
    nameRule.classList.add("invalideRule");
    nameRule.classList.remove("validaRule");
  }
});

// validacao da data
dateInput.addEventListener("change", () => {
  const date = dateInput.value;

  if (date !== "" && date <= new Date().toISOString().split("T")[0]) {
    dateRule.textContent = "Data válida!";
    dateRule.classList.add("validaRule");
    dateRule.classList.remove("invalideRule");
  } else {
    dateRule.textContent = "Informe uma data válida";
    dateRule.classList.add("invalideRule");
    dateRule.classList.remove("validaRule");
  }
});

// validacao do cpf
cpfInput.addEventListener("input", () => {
  const cpf = cpfInput.value.replace(/\D/g, "");

  if (cpf.length === 11) {
    cpfRule.textContent = "CPF preenchido!";
    cpfRule.classList.add("validaRule");
    cpfRule.classList.remove("invalideRule");
  } else {
    cpfRule.textContent = "Digite os 11 números do CPF";
    cpfRule.classList.add("invalideRule");
    cpfRule.classList.remove("validaRule");
  }
});

// validacao do sexo
genderInput.addEventListener("change", () => {
  if (genderInput.value !== "genderOption") {
    genderRule.textContent = "Opção selecionada!";
    genderRule.classList.add("validaRule");
    genderRule.classList.remove("invalideRule");
  } else {
    genderRule.textContent = "Selecione uma opção";
    genderRule.classList.add("invalideRule");
    genderRule.classList.remove("validaRule");
  }
});

// validacao do gmail
emailInput.addEventListener("input", () => {
  const email = emailInput.value;

  if (email.includes("@") && email.includes(".")) {
    emailRule.textContent = "E-mail válido!";
    emailRule.classList.add("validaRule");
    emailRule.classList.remove("invalideRule");
  } else {
    emailRule.textContent = "Insira um endereço de e-mail válido";
    emailRule.classList.add("invalideRule");
    emailRule.classList.remove("validaRule");
  }
});

// validacao ddo telefono
phoneInput.addEventListener("input", () => {
  const phone = phoneInput.value.replace(/\D/g, "");

  if (phone.length === 10 || phone.length === 11) {
    phoneRule.textContent = "Telefone válido!";
    phoneRule.classList.add("validaRule");
    phoneRule.classList.remove("invalideRule");
  } else {
    phoneRule.textContent = "Telefone inválido";
    phoneRule.classList.add("invalideRule");
    phoneRule.classList.remove("validaRule");
  }
});

// botao de inscricao
const buttonSubmit = document.querySelector(".btn-submit");

buttonSubmit.addEventListener("click", (event) => {
  event.preventDefault();

  if (
    nameInput.value.trim().includes(" ") &&
    dateInput.value !== "" &&
    dateInput.value <= new Date().toISOString().split("T")[0] &&
    cpfInput.value.replace(/\D/g, "").length === 11 &&
    genderInput.value !== "genderOption" &&
    emailInput.value.includes("@") &&
    emailInput.value.includes(".") &&
    (phoneInput.value.replace(/\D/g, "").length === 10 ||
      phoneInput.value.replace(/\D/g, "").length === 11) &&
    termsInput.checked
  ) {
    alert("Inscrição realizada com sucesso!");
  } else {
    alert("Verifique os campos e aceite os termos!");
  }
});

// bbotao de canceelar
const buttonCancel = document.querySelector(".btn-cancel");

buttonCancel.addEventListener("click", () => {
  document.querySelectorAll("span").forEach((span) => {
    span.textContent = "invalido";
    span.classList.remove("validaRule");
    span.classList.remove("invalideRule");
  });
});
