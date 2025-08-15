async function converter() {
    const valor = parseFloat(document.getElementById('valor').value);
    const moedaOrigem = document.getElementById('moedaOrigem').value;
    const moedaDestino = document.getElementById('moedaDestino').value;
    const resultado = document.getElementById('resultado');

    if (isNaN(valor)) {
        resultado.innerText = "Por favor, insira um valor válido.";
        return;
    }

    if (moedaOrigem === moedaDestino) {
        resultado.innerText = "Escolha moedas diferentes para converter.";
        return;
    }

    try {
        // Faz a requisição à API
        const response = await fetch(`https://api.exchangerate.host/convert?from=${moedaOrigem}&to=${moedaDestino}&amount=${valor}`);
        const data = await response.json();

        if (data.result) {
            resultado.innerText = `${valor.toFixed(2)} ${moedaOrigem} = ${data.result.toFixed(2)} ${moedaDestino}`;
        } else {
            resultado.innerText = "Erro ao obter a cotação. Tente novamente.";
        }
    } catch (error) {
        resultado.innerText = "Não foi possível conectar à API.";
        console.error(error);
    }
}
