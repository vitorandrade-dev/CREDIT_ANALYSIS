const readline = require("readline");
const entrada = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
console.log("==== SISTEMA DE AVALIAÇÃO DE CRÉDITO===")
    entrada.question("Insira sua idade:",(age)=>{
        let idade=Number(age);

    entrada.question("Insira sua renda mensal:",(ren)=>{
        let renda=Number(ren);

    entrada.question("Digite o valor do emprestimo desejado::",(emp)=>{
        let emprestimo=Number(emp);

    entrada.question("Insira a quantidades de parcelas(6,12,24,36):",(mes)=>{
         let meses=Number(mes);

     entrada.question("Selecione o Score de Credito(1,2,3):",(score)=>{
        let credito=Number(score);
   //Regras//
let parcelas=emprestimo/meses
let comprometimento;
//1ºRegra//
     if(idade<18||idade>70){
         console.log("FINANCIAMENTO NEGAGO: Idade não permitida")
    }
    else{
        
        switch(credito){
            case 1:
                 comprometimento= renda*0.45
            break;
            case 2:
                comprometimento=renda*0.35
            break;
            case 3:
                comprometimento= renda*0.20
            break;
            default:
                console.log("Score Invalido")
        }  
    }
    //2º Regra//
    if(parcelas>=comprometimento){
        console.log(`Parcelas de R$${parcelas} Excede o valor do seu score =${credito}`)
    }
    else if(parcelas<=comprometimento && idade+(meses/12)>65){
        console.log("Financiamento Aprovado com restrição")
        console.log('Motivo: Parcela de R$${parcelas}cabe no orçamento,más o contrato encerra após 65 anos')
    
    }
    else{
        
        console.log("FINANCIAMENTO APROVADO!")
        console.log(`Parcela mensal de R$${parcelas.toFixed(2)} | Limite autorizado:${comprometimento.toFixed(2)}`)
        console.log("===ANALISE DE CRÉDITO REALIZADA COM SUCESSO!===")
    }
        });
        });
        });
        });
        });