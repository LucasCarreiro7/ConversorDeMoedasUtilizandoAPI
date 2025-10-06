async function carregarMoedas() {
    const moedaOrigem = document.getElementById("moedaOriginal");
    const moedaDestino = document.getElementById("moedaConvertida");

    try {
        const resposta = await fetch("https://v6.exchangerate-api.com/v6/ae611ab7c826f9777b444fd6/codes");
        const dados = await resposta.json();

        dados.supported_codes.forEach(([codigo, nome]) => {
            const option1 = document.createElement("option");
            option1.value = codigo;
            option1.textContent = `${codigo} - ${nome}`;
            moedaOrigem.appendChild(option1);

            const option2 = document.createElement("option");
            option2.value = codigo;
            option2.textContent = `${codigo} - ${nome}`;
            moedaDestino.appendChild(option2);
        });

        moedaOrigem.value = "USD";
        moedaDestino.value = "BRL";
    } catch (erro) {
        console.error("Erro ao carregar moedas:", erro);
        alert("Não foi possível carregar as moedas. Verifique sua conexão.");
    }
}

async function converterValor() {
    const valor = document.getElementById("valor").value;
    const moedaOriginal = document.getElementById("moedaOriginal").value;
    const moedaConvertida = document.getElementById("moedaConvertida").value;
    const resultado = document.getElementById("resultado");

    if (!valor || valor <= 0) {
        alert("Digite um valor válido!");
        return;
    }

    try {
        const resposta = await fetch(`https://v6.exchangerate-api.com/v6/ae611ab7c826f9777b444fd6/pair/${moedaOriginal}/${moedaConvertida}/${valor}`);
        const dados = await resposta.json();

        resultado.textContent = `💱 ${valor} ${moedaOriginal} = ${dados.conversion_result.toFixed(2)} ${moedaConvertida}`;
    } catch (erro) {
        console.error("Erro na conversão:", erro);
        resultado.textContent = "⚠️ Erro ao converter moeda.";
    }
}

carregarMoedas();