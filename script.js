
// pegar elementos
const nameInput = document.querySelector("#nameUser");
const dateInput = document.querySelector("#dateUser");
const cpfInput = document.querySelector("#cpfUser");
const genderInput = document.querySelector("#genderUser");
const emailInput = document.querySelector("#emailUser");
const phoneInput = document.querySelector("#phoneUser");
const termsInput = document.querySelector("#inpuTerms");

// pegar menssagens
const nameRule = document.querySelector("#name-rule");
const dateRule = document.querySelector("#date-rule");
const cpfRule = document.querySelector("#cpf-rule");
const genderRule = document.querySelector("#gender-rule");
const emailRule = document.querySelector("#email-rule");
const phoneRule = document.querySelector("#phone-rule");

// ppegar butoes
const buttonSubmit = document.querySelector(".btn-submit");
const buttonCancel = document.querySelector(".btn-cancel");

// limpar mensagens
nameRule.textContent = "";
dateRule.textContent = "";
cpfRule.textContent = "";
genderRule.textContent = "";
emailRule.textContent = "";
phoneRule.textContent = "";

// sexo sem  selecao inicial
genderInput.selectedIndex = -1;

// mostrar as mensagens
function showMessage(element, message, valid) {
  element.textContent = message;

  if (valid) {
    element.style.color = "var(--cor-sucesso)";
  } else {
    element.style.color = "var(--cor-erro)";
  }
}

// nome
function validateName() {
  const name = nameInput.value.trim();

  if (name.includes(" ") && name.length >= 5) {
    showMessage(nameRule, "Nome válido!", true);
    return true;
  } else {
    showMessage(nameRule, "Digite seu nome completo", false);
    return false;
  }
}

// data
function validateDate() {
  const date = dateInput.value;
  const today = new Date().toISOString().split("T")[0];

  if (date !== "" && date <= today) {
    showMessage(dateRule, "Data válida!", true);
    return true;
  } else {
    showMessage(dateRule, "Informe uma data válida", false);
    return false;
  }
}

// cpf
function validateCPF() {
  const cpf = cpfInput.value.replace(/\D/g, "");

  if (cpf.length === 11) {
    showMessage(cpfRule, "CPF preenchido!", true);
    return true;
  } else {
    showMessage(cpfRule, "Digite os 11 números do CPF", false);
    return false;
  }
}

// sexo
function validateGender() {
  if (genderInput.selectedIndex !== -1) {
    showMessage(genderRule, "Opção selecionada!", true);
    return true;
  } else {
    showMessage(genderRule, "Selecione uma opção", false);
    return false;
  }
}

// gmail
function validateEmail() {
  const email = emailInput.value;

  if (email.includes("@") && email.includes(".")) {
    showMessage(emailRule, "E-mail válido!", true);
    return true;
  } else {
    showMessage(emailRule, "E-mail inválido!", false);
    return false;
  }
}

// telefone
function validatePhone() {
  const phone = phoneInput.value.replace(/\D/g, "");

  if (phone.length === 10 || phone.length === 11) {
    showMessage(phoneRule, "Telefone válido!", true);
    return true;
  } else {
    showMessage(phoneRule, "Telefone inválido!", false);
    return false;
  }
}

// mensagens dos campos
nameInput.addEventListener("input", validateName);
dateInput.addEventListener("change", validateDate);
cpfInput.addEventListener("input", validateCPF);
genderInput.addEventListener("change", validateGender);
emailInput.addEventListener("input", validateEmail);
phoneInput.addEventListener("input", validatePhone);

// botao dde inscricao
buttonSubmit.addEventListener("click", (event) => {

event.preventDefault();

    const nameValid = validateName();
    const dateValid = validateDate();
    const cpfValid = validateCPF();
    const genderValid = validateGender();
    const emailValid = validateEmail();
    const phoneValid = validatePhone();

    if (
        nameValid &&
        dateValid &&
        cpfValid &&
        genderValid &&
        emailValid &&
        phoneValid &&
        termsInput.checked
    ) {
    messageRule.textContent = "Inscrição realizada com sucesso!";
    messageRule.style.color = "green";
} else {
messageRule.textContent = "Verifique os campos e aceite os termos!";
messageRule.style.color = "red";
}
});

// botao cancelar
buttonCancel.addEventListener("click", () => {

  nameInput.value = "";
  dateInput.value = "";
  cpfInput.value = "";
  genderInput.selectedIndex = -1;
  emailInput.value = "";
  phoneInput.value = "";
  termsInput.checked = false;

  nameRule.textContent = "";
  dateRule.textContent = "";
  cpfRule.textContent = "";
  genderRule.textContent = "";
  emailRule.textContent = "";
  phoneRule.textContent = "";

});
