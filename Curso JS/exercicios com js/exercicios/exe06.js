function mostrarPares(){
    let numero = document.getElementById('numero').value
    let res = ' '

    for(let i = 0; i <= numero; i++){
        if (i % 2 == 0){
            res += i + " "
        
        }
    }
    document.getElementById("res").innerHTML = res
} 