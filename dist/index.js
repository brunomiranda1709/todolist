"use strict";
const Form = document.getElementById('create-todo-form');
function validarUsuario(email, senha) {
    const usuarioValido = "usuario@teste.com";
    const senhaValida = "123456";
    return email === usuarioValido && senha === senhaValida;
}
Form.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailInput = document.querySelector('input[name="email"]').value;
    const senhaInput = document.querySelector('input[name="password"]').value;
    if (validarUsuario(emailInput, senhaInput)) {
        alert("Login bem-sucedido!");
        window.location.href = "page2.html";
    }
    else {
        alert("Usuário ou senha incorretos!");
    }
});
