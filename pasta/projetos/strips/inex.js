const formulario =  document.getElementById('meuformulario;');
 
formulario.addEventListener('submit', function(event){
event.preventDefault();
const nome = document.getElementById('nome').value;
const email = document.getElementById('email').value;
const dados = {
    nome,
    email
}
console.log(dados)
alert("Dados: "+ dados.nome + ' e ' + dados.email);
})
function alertar(){
    alert("Enviado!");
}
document.getElementById("meuBotao").addEventListener("click", alertar);