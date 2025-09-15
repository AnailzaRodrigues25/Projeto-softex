    const numeroSecreto = Math.floor(Math.random()* 100) +1;
let tentativas = 10;
let chutes =[]; //Array para salvar os palpites

    function verificarChute(){
        let chute =
    parseInt(document.getElementById("chuteInput").value);
    const resultadoDiv= document.getElementById("resultado");
    const tentativasDiv= document.getElementById("tentativasRestantes");
    const chutesDiv= document.getElementById("chutesAnteriores");

        if (isNaN(chute) || chute < 1 || chute > 100){
            resultadoDiv.innerText = "Digite um número válido entre 1 e 100!";
            return;
        }
        chutes.push(chute);
        chutesDiv.innerText = "Chutes anteriores:" + chutes.join(",");
        tentativas--;
        tentativasDiv.innerText = "Tentativas restantes:"+ tentativas;

        if(chute === numeroSecreto){
            resultadoDiv.innerText = "Parabéns! Você acertou! O número era" +numeroSecreto;
            document.getElementById("chuteInput").disabled = true;
            return;
        }
        if (chute > numeroSecreto){
            resultadoDiv.innerText = "Se chute é maior que o número secreto.";
            
        } else {
            resultadoDiv.innerText = "Seu chute é menor que o número secreto.";
        }
        if (tentativas === 0) {
            resultadoDiv.innerText = "Fim de jogo! O número secreto era" +numeroSecreto;
            document.getElementById("chuteInput").disabled = true;

            }
        }



    





    