let mostrarAgendar = document.getElementById("cta-agendar");
mostrarAgendar.addEventListener("click", function(){
    document.getElementById("agendamento").scrollIntoView({
        behavior: "smooth"
    });
});

let agendar = document.getElementById("agendar");
agendar.addEventListener("click", function(event){
    event.preventDefault();

    const nomePet = document.getElementById("name-pet").value;
    const nomeTutor = document.getElementById("name-tutor").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;
    const tipoPet = document.getElementById("tipo-pet").value;
    const servico = document.getElementById("servico").value;
    const dataValor = document.getElementById("date").value;
    const horaValor = document.getElementById("time").value;

    const regexNome = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;
    const regexTelefone = /^[0-9]{8,11}$/;

    if(!nomePet || !nomeTutor || !email || !telefone || !tipoPet || !servico || !dataValor || !horaValor){
        alert ("Todos os campos precisam ser preenchidos.");
        return;
    }

    if(!regexNome.test(nomePet)){
        alert ("O nome do pet não pode conter números ou símbolos.");
    return;
}

    if(!regexNome.test(nomeTutor)){
        alert ("O nome do tutor não pode conter números ou símbolos.");
    return;
}

if(!regexTelefone.test(telefone)){
    alert ("Número de deve conter apenas números e ter entre 8 e 11 dígitos");
    return;
}

        alert  ("Agendamento realizado com sucesso!");
    });