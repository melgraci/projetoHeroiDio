let heroi = "Mateus"
let qtdXpHeroi = 500
let nivel = " "

if(qtdXpHeroi <= 1000){
   nivel = "Ferro"
}

else if(qtdXpHeroi >= 1001 && qtdXpHeroi <= 2000){
    nivel = "Bronze"
} 

else if(qtdXpHeroi >= 2001 && qtdXpHeroi <= 5000){
    nivel = "Prata"
} 

else if(qtdXpHeroi >= 5001 && qtdXpHeroi <= 7000){
    nivel = "Ouro"
} 

else if(qtdXpHeroi >= 7001 && qtdXpHeroi <= 8000){
    nivel = "Platina"
} 

else if(qtdXpHeroi >= 8001 && qtdXpHeroi <= 9000){
    nivel = "Ascendente"
} 

else if(qtdXpHeroi >= 9001 && qtdXpHeroi <= 10000){
    nivel = "Imortal"
} 

else{
    nivel = "Radiante"
}

console.log(" O heroi de nome:  " +  heroi  + " , está no nível de " + nivel)

