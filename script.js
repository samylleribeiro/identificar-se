function identificar() {
// 1. pegar os valorea que o usúario digitou
    let nome = document.getElementById('nome').value;
    let endereço = document.getElementById('endereço').value;
    let idade = parseFloat(document.getElementById('idade').value);
    let resultado = document.getElementById('resultado');
// 2. Verificar se os campos não estão vazios
    if ( nome === ""  || endereço === ""  || isNaN(idade)) {
        resultado.innerText = "Por favor, digite todas as informações para uma identificação completa! ❌"
        resultado.style.color = "red";
        document.querySelector('.container-resultado').style.display = "block"; // mostra caixinha branca
        document.getElementById('btn-limpar').style.display = "inline-block";  // mostra o botão de limpar
        return;
    }
// 3. Identificando-se 
   resultado.innerText = `Olá eu sou ${nome}, sou natural de ${endereço}, e tenho ${idade} anos de idade`;
   document.querySelector('.container-resultado').style.display = "block"; // mostra caixinha branca
   document.getElementById('btn-limpar').style.display = "inline-block";   // mostra o botão de limpar
}
// limpar campos
function limpar() {
  document.getElementById('nome').value = "";
  document.getElementById('endereço').value = "";
  document.getElementById('idade').value = "";
  document.getElementById('resultado').innerHTML = "";
  document.getElementById('nome').focus();
  document.getElementById('btn-limpar').style.display = "none";          // esconde o botão de limpar
  document.querySelector('.container-resultado').style.display = "none"; // esconde caixinha branca
}
// função de modo noturno
function toggleDarkMode() {
    // Adiciona a transição apenas quando o botão é clicado!
    document.body.classList.add("com-transicao");
    // 1. liga e desliga o botão noturno
    document.body.classList.toggle("dark-mode");
    
    // 2. Pega o botão e o resultado lá no HTML
    let botao = document.getElementById("btn-noturno");   

    // 3. Verifica se o body ESTÁ com o modo noturno ativado
    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; // o botão vira Sol      
    } else {
        botao.innerText = "🌙"; // o botão vira Lua     
    }
}


