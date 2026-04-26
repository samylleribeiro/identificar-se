function identificar() {
// 1. pegar os valorea que o usúario digitou
    let nome = document.getElementById('nome').value;
    let endereço = document.getElementById('endereço').value;
    let idade = parseFloat(document.getElementById('idade').value);
    let resultado = document.getElementById('resultado');
// 2. Verificar se os campos não estão vazios
    if ( nome === ""  || endereço === ""  || isNaN(idade)) {
        resultado.innerText = "Por favor, digite todas as informações para uma identificação completa! ❌";
        resultado.style.color = "red";
        return;
    }
// 3. Identificando-se 
   resultado.innerText = `Olá eu sou ${nome}, sou natural de ${endereço}, e tenho ${idade} anos de idade`;
   resultado.style.color = "green";
}
// limpar campos
function limpar() {
  document.getElementById('nome').value = "";
  document.getElementById('endereço').value = "";
  document.getElementById('idade').value = "";
  document.getElementById('resultado').innerHTML = "";
}  

