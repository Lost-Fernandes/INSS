document.addEventListener('DOMContentLoaded', () => {
    // Adiciona evento de clique a todos os botões de benefício
    document.querySelectorAll('.btn-secondary').forEach(button => {
        button.addEventListener('click', (event) => {
            const beneficio = event.target.getAttribute('data-beneficio');
            simularBeneficio(beneficio);
        });
    });
});

function avancarParaEscolha() {
    document.getElementById('triagem').style.display = 'none';
    document.getElementById('escolhaBeneficio').style.display = 'block';
    // Limpa resultados anteriores
    document.getElementById('resultado').style.display = 'none';
}

function reiniciarSimulacao() {
    document.getElementById('triagem').style.display = 'block';
    document.getElementById('escolhaBeneficio').style.display = 'none';
    document.getElementById('resultado').style.display = 'none';
    
    document.getElementById('resultadoStatus').innerHTML = '';
    document.getElementById('fundamentacao').innerHTML = '';
    
    // Opcional: Resetar valores dos inputs
    document.getElementById('idade').value = 45;
    document.getElementById('tempoContribuicao').value = 10;
    document.getElementById('categoriaSegurado').value = 'urbano';
    document.getElementById('condicaoSaude').value = 'saudavel';
    document.getElementById('rendaFamiliarPerCapita').value = 1500;
}

function simularBeneficio(beneficio) {
    // 1. Coleta dos dados do cidadão
    const idade = parseInt(document.getElementById('idade').value);
    const tempo = parseInt(document.getElementById('tempoContribuicao').value);
    const categoria = document.getElementById('categoriaSegurado').value;
    const condicaoSaude = document.getElementById('condicaoSaude').value;
    const rendaPerCapita = parseFloat(document.getElementById('rendaFamiliarPerCapita').value);
    
    let status = 'NEGADO';
    let fundamentacao = 'Análise de elegibilidade:';

    // 2. LÓGICA DE ELEGIBILIDADE (Exemplos simplificados para fins didáticos)
    
    switch (beneficio) {
        case 'aposentadoriaIdade':
            // Idade Urbana: 65H/62M (Regra Transição). Rural: 60H/55M
            if (categoria === 'rural' && idade >= 60) {
                status = 'APROVADO';
                fundamentacao += '\n- Requisito Básico Atendido: Idade mínima para Segurado Especial (Homem).';
                fundamentacao += '\n- Fundamento Legal: Art. 48 da Lei 8.213/91.';
            } else if (idade >= 65 && categoria === 'urbano') {
                 status = 'APROVADO';
                fundamentacao += '\n- Requisito Básico Atendido: Idade mínima (65 anos) e 15 anos de carência (presumido).';
                fundamentacao += '\n- Fundamento Legal: Art. 18 da EC 103/2019 (Regra de Transição).';
            } else {
                status = 'NEGADO';
                fundamentacao += '\n- Falha no Requisito: Idade Insuficiente. Necessário 65 anos (H) / 62 anos (M) e carência.';
            }
            break;

        case 'bpcLoas':
            // Renda per capita até 1/4 do salário mínimo (aproximadamente R$ 353,00 em 2024, usando um valor de corte didático)
            if ((condicaoSaude === 'rendaBaixa' || condicaoSaude === 'deficiencia') && rendaPerCapita < 350) {
                status = 'POSSÍVEL ELEGIBILIDADE';
                fundamentacao += '\n- Requisito Básico Atendido: Indício de Renda Familiar per capita inferior a 1/4 do salário mínimo e enquadramento em deficiência ou idoso (acima de 65 anos, se for o caso).';
                fundamentacao += '\n- Fundamento Legal: Art. 20 da Lei 8.742/93 (LOAS).';
            } else {
                status = 'NEGADO';
                fundamentacao += '\n- Falha no Requisito: A Renda Familiar per capita informada pode ser superior ao limite legal.';
            }
            break;

        case 'auxilioDoenca':
            if (condicaoSaude === 'doencaTemporaria' && tempo >= 12) {
                status = 'APROVADO';
                fundamentacao += '\n- Requisitos Atendidos: Incapacidade temporária para o trabalho e Carência Mínima (12 contribuições).';
                fundamentacao += '\n- Fundamento Legal: Art. 59 da Lei 8.213/91 (Reforma alterou o nome para Auxílio por Incapacidade Temporária).';
            } else {
                status = 'NEGADO';
                fundamentacao += '\n- Falha no Requisito: Não há indício de incapacidade ou o segurado pode não ter a carência mínima.';
            }
            break;
            
        // Adicionar lógica para outros casos: aposentadoriaEspecial, pensaoMorte, etc.
        default:
            fundamentacao += '\n- **ATENÇÃO:** Lógica de elegibilidade para este benefício não implementada neste simulador (Modo Curso).';
            status = 'PENDENTE';
    }

    // 3. Exibe o resultado na tela
    const resultadoStatus = document.getElementById('resultadoStatus');
    const fundamentacaoDiv = document.getElementById('fundamentacao');

    resultadoStatus.textContent = status;
    fundamentacaoDiv.textContent = fundamentacao;

    // Configura o estilo da caixa de status
    resultadoStatus.className = 'status-box';
    if (status === 'APROVADO' || status === 'POSSÍVEL ELEGIBILIDADE') {
        resultadoStatus.classList.add('aprovado');
    } else if (status === 'NEGADO') {
        resultadoStatus.classList.add('negado');
    }

    document.getElementById('escolhaBeneficio').style.display = 'none';
    document.getElementById('resultado').style.display = 'block';
}