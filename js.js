let elenco = []


function assumirCargo(){
let nomeComandante = document.getElementById('comandante').value;
if(nomeComandante ===""){
    alert("ERRO:Digite um nome!")
    return;
}
document.getElementById("msg").innerHTML="Treinador Oficial: "+nomeComandante;
document.querySelector(".div1").style.display = "none";
document.querySelector(".div2").style.display = "block";
document.querySelector(".div3").style.display = "block";
}
function convocar(){
    let nomeJogadores = document.getElementById('jogadores').value;
    if (nomeJogadores===""){
        alert("ERRO:Digite um nome!")
        return;
    }

    if(elenco.length>=26){
        alert("Elenco lotado! A seleção já tem 26 jogadores.")
        return;
    }
    
    let jaExiste = false;
   
    for (let i = 0; i<elenco.length; i++){
        if (elenco[i] === nomeJogadores){
            jaExiste = true;
        }
    }if (jaExiste){
        alert("Jogador já convocado!");
        return;
    }

    elenco.push(nomeJogadores);
    document.getElementById("jogadores").value = ""

    document.getElementById("jogadores").focus();

    atualizarLista()
}
function atualizarLista() {
    let htmlAcumulado = "";
    for(let i=0; i < elenco.length; i++){
        let posicao=i+1;
        htmlAcumulado+="<li>"+posicao+". "+elenco[i]+" <button onclick='cortarJogador("+ i +")' class='btn-remover'>X</button>"+"</li>"

    }
    document.getElementById('listaJogadores').innerHTML = htmlAcumulado;
}
function cortarJogador(i){
elenco.splice(i,1);
atualizarLista();


}
function SortearCapitao(){
    if(elenco.length>=1){
        let valorSorteio = Math.floor(Math.random()*elenco.length);
        let capitao = elenco[valorSorteio];

        document.getElementById('capitaoSorteado').innerHTML = "O Capitão é: "+capitao;
    }
   

    else{
        alert("É necessário pelo menos um jogador na lista")
    }

}
function classificacao(){
    let vitoria = Number(document.getElementById('vitorias').value);
    let derrota = Number(document.getElementById('derrotas').value);
    let empate = Number(document.getElementById('empates').value);
    


    let pontos = (vitoria*3)+ empate;

    if (pontos>=6) {
        document.getElementById('classificado').innerHTML = "Classificado!"+"<br>"+"Sua pontuação: "+pontos;
        document.getElementById('eliminado').innerHTML = "";
        return;
    }else if (pontos<0){
        alert("Erro:Número inválido!");
        return;

    }
    
    else{
        document.getElementById('eliminado').innerHTML = "Eliminado!"+"<br>"+"Sua pontuação: "+pontos;
        document.getElementById('classificado').innerHTML = "";
        return;
    }


}
function secreto(){
    document.querySelector(".div2").style.display = "none";
    document.querySelector(".div3").style.display = "none";
    document.querySelector(".div4").style.display = "block";

   let senha;

   do{
    senha = prompt("Digite a senha:");
   }while(senha !== "hexa2026");

   alert("Acesso liberado:Táticas desbloqueadas.");


}
function relatorio(){

    let totalGols = 0;

    for (let i = 1; i <= 3; i++) {
         let gols = Number(prompt("Quantos gols a seleção fez no jogo " + i + "?"));

       totalGols = totalGols + gols;
    }
    let media = totalGols /3;

    alert( "Total de Gols: " + totalGols +". Média de gols por jogo: " + media);
}