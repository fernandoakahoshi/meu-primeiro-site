function calcularIMC() {
    var peso=Number(document.getElementById("peso").value);
    var idade=Number(document.getElementById("idade").value);
    var alturaCm=Number(document.getElementById("altura").value);
    var atividade=document.getElementById("atividade").value;
    if (peso<=0||idade<=0||alturaCm<= 0) {
        alert("Preencha peso, idade e altura com valores maiores que zero.");
        return;
    }
    var altura=alturaCm/100;
    var imc=pes/(altura*altura);

    document.getElementById("resultado-imc").innerHTML = "Seu IMC é " + imc.toFixed(1).replace(".", ",");

    var info="";
    if (idade<18) {
        info="Para menores de 18 anos, a interpretação do IMC usa tabelas próprias para a idade. Converse com um profissional de saúde.";
    } else {
        if (im <18.5){
            inf ="Valor abaixo de 18,5.";
        } else if (imc<25) {
            info="Valor entre 18,5 e 24,9.";
        } else if(imc<30){
            info="Valor entre 25 e 29,9.";
        } else{
            info="Valor a partir de 30.";
        }
    }
    info=info+" Nível de atividade física informado: " + atividade + ".";
    document.getElementById("resultado-info").innerHTML = info;
}
function criarConta() {
    var nome=document.getElementById("nome").value;
    var email=document.getElementById("email").value;
    var senha=document.getElementById("senha").value;
    var confirmar=document.getElementById("confirmar").value;
    var concordo=document.getElementById("concordo").checked;

    if (nome=="" || email== "" || senha== "" || confirmar== "") {
        alert("Preencha todos os campos.");
    } else if (senha != confirmar) {
        alert("As senhas não são iguais.");
    } else if (concordo == 0) {
        alert("Você precisa concordar com o uso dos dados.");
    } else {
        alert("Conta criada com sucesso! Bem-vindo(a), " + nome + "!");
    }
}
