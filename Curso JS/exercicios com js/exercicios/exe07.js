function tabuada() {
    let numero = document.getElementById(num).value
    let res = document.getElementById(res).value

    res.innerHTML = ""

    for (let i = 1; i <= 10; i++) {
        res.inner += numero + "x" + i + "="(num * i)
    }
}

