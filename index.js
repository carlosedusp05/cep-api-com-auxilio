'use strict'
async function pesquisarCep(cep) {
    let url = `https://viacep.com.br/ws/${cep}/json/`

    let response = await fetch(url)
    let data = await response.json()

    return data
}

async function preencherCampo({target}) {
   
    let infoCep = await pesquisarCep(target.value)
    document.getElementById('endereco').value = infoCep.logradouro
    document.getElementById('bairro').value = infoCep.bairro
    document.getElementById('cidade').value = infoCep.localidade
    document.getElementById('estado').value = infoCep.estado

console.log(infoCep)
}

document.getElementById('cep').addEventListener('focusout', preencherCampo)
