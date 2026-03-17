function parImpar(){
    let numero = Number(document.getElementById('num').value)

    if (numero % 2 == 0){
        document.getElementById('res').innerHTML = 'O numero é par'
    }else
        document.getElementById('res').innerHTML = 'O numero é impar'

}