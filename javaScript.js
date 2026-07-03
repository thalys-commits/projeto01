function validarFormulario(){
    const nome= document.getElementById("nome").value;
    const email= document.getElementById("email").value;
    const mensagem= document.getElementById("mensagem").value;

    // Verifica se os campos estão preenchidos
    if (nome === "" || email === "" || mensagem === ""){
        alert("Por favor, preencha todos os campos!");
        return false;
    }
    // Nome precisa ter pelo menos 2 caracteres
    if (nome.length < 2){
        alert("O nome deve ter pelo menos 2 letras.");
        return false;
    }
    // Validação básica de e-mail com regex
    const regexEmail= /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)){
        alert("Por favor, insira um e-mail válido (ex: exemplo@dominio.com),");
        return false;
    }
    // Mensagem precisa ter pelo menos 5 caracteres
    if (mensagem.length < 5){
        alert("A mensagem deve ter pelo menos 5 caracteres.");
        return false;
    }
    alert("Formulário enviado com sucesso!");
    return true;
}