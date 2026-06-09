document.getElementById('calcForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita o recarregamento da página

    // Captura dos elementos do DOM
    const animalCount = parseInt(document.getElementById('animalCount').value);
    const avgWeight = parseFloat(document.getElementById('avgWeight').value);
    const consumptionRate = parseFloat(document.getElementById('consumptionRate').value);
    
    const resultBox = document.getElementById('result');
    const resultText = document.getElementById('resultText');
    const errorBox = document.getElementById('errorMessage');

    // Limpa estados anteriores
    resultBox.classList.add('hidden');
    errorBox.classList.add('hidden');

    // Técnicas de Depuração / Validação ética dos dados
    if (isNaN(animalCount) || animalCount <= 0 || 
        isNaN(avgWeight) || avgWeight <= 0 || 
        isNaN(consumptionRate) || consumptionRate <= 0) {
        
        console.warn("Tentativa de cálculo com dados inválidos."); // Log de depuração
        errorBox.textContent = "Por favor, insira valores válidos e maiores que zero em todos os campos.";
        errorBox.classList.remove('hidden');
        return;
    }

    // Processamento da informação (Regra de Negócio Pecuária)
    const consumoPorAnimal = (avgWeight * consumptionRate) / 100;
    const consumoTotalDiario = animalCount * consumoPorAnimal;

    // Exibição acessível do resultado
    resultText.innerHTML = `
        Cada animal consome em média <strong>${consumoPorAnimal.toFixed(2)} kg</strong> por dia.<br>
        O consumo total do seu rebanho é de <strong>${consumoTotalDiario.toFixed(2)} kg</strong> de ração por dia.
    `;
    
    resultBox.classList.remove('hidden');
});