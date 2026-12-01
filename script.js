"use strict";

const abrirMenu = document.querySelector("#abrirMenu");

function lerNumero(mensagem, permitirZero = false) {
  let entrada;

  do {
    entrada = prompt(mensagem);

    if (entrada === null) {
      return null;
    }

    entrada = entrada.replace(",", ".").trim();
  } while (
    entrada === "" ||
    Number.isNaN(Number(entrada)) ||
    Number(entrada) < 0 ||
    (!permitirZero && Number(entrada) <= 0)
  );

  return Number(entrada);
}

function calcularDesconto() {
  const preco = lerNumero("Digite o valor do produto:");
  if (preco === null) return;

  const percentual = lerNumero("Digite o percentual de desconto:");
  if (percentual === null) return;

  if (percentual > 100) {
    alert("O percentual de desconto não pode ser maior que 100.");
    return;
  }

  const valorDesconto = preco * percentual / 100;
  const precoFinal = preco - valorDesconto;

  alert(
    "Valor da economia: R$ " + valorDesconto.toFixed(2) +
    "\nPreço final: R$ " + precoFinal.toFixed(2)
  );
}

function calcularParcelas() {
  const valor = lerNumero("Digite o valor total da compra:");
  if (valor === null) return;

  const quantidade = lerNumero("Digite a quantidade de parcelas:");
  if (quantidade === null) return;

  if (!Number.isInteger(quantidade)) {
    alert("A quantidade de parcelas deve ser um número inteiro.");
    return;
  }

  const valorParcela = valor / quantidade;
  alert(
    "Compra: R$ " + valor.toFixed(2) +
    "\nParcelas: " + quantidade +
    "\nValor de cada parcela: R$ " + valorParcela.toFixed(2)
  );
}

function calcularInvestimento() {
  const inicial = lerNumero("Digite o investimento inicial:");
  if (inicial === null) return;

  const aporte = lerNumero("Digite o aporte mensal:", true);
  if (aporte === null) return;

  const meses = lerNumero("Digite a quantidade de meses:");
  if (meses === null) return;

  if (!Number.isInteger(meses)) {
    alert("A quantidade de meses deve ser um número inteiro.");
    return;
  }

  const taxaPercentual = lerNumero("Digite a taxa mensal (%):", true);
  if (taxaPercentual === null) return;

  if (taxaPercentual < 0) {
    alert("A taxa mensal não pode ser negativa.");
    return;
  }

  let saldo = inicial;
  const taxa = taxaPercentual / 100;

  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo * (1 + taxa) + aporte;
  }

  const totalInvestido = inicial + aporte * meses;
  const rendimento = saldo - totalInvestido;

  alert(
    "Saldo final: R$ " + saldo.toFixed(2) +
    "\nTotal investido: R$ " + totalInvestido.toFixed(2) +
    "\nRendimento: R$ " + rendimento.toFixed(2)
  );
}

function dividirDespesas() {
  let total = 0;
  let continuar;

  do {
    const valor = lerNumero("Digite o valor da despesa (0 para finalizar):", true);

    if (valor === null) {
      alert("Entrada cancelada. Nenhuma despesa foi registrada.");
      return;
    }

    if (valor === 0) {
      break;
    }

    total += valor;
    continuar = prompt("Deseja adicionar outra despesa? (s/n)");

    if (continuar === null) {
      return;
    }

    continuar = continuar.trim().toLowerCase();
  } while (continuar === "s" || continuar === "sim");

  if (total === 0) {
    alert("Nenhuma despesa foi registrada.");
    return;
  }

  const participantes = lerNumero("Digite a quantidade de participantes:");
  if (participantes === null) return;

  if (!Number.isInteger(participantes)) {
    alert("A quantidade de participantes deve ser um número inteiro.");
    return;
  }

  const valorPorPessoa = total / participantes;

  alert(
    "Total das despesas: R$ " + total.toFixed(2) +
    "\nParticipantes: " + participantes +
    "\nValor por pessoa: R$ " + valorPorPessoa.toFixed(2)
  );
}

function executarFerramenta(opcao) {
  switch (opcao) {
    case "1":
      calcularDesconto();
      break;
    case "2":
      calcularParcelas();
      break;
    case "3":
      calcularInvestimento();
      break;
    case "4":
      dividirDespesas();
      break;
    default:
      alert("Opção inválida. Escolha uma opção de 1 a 4.");
  }
}

function abrirMenuDeFerramentas() {
  let repetir = true;

  do {
    const opcao = prompt(
      "CENTRAL DE UTILIDADES\n\n" +
      "1 - Calcular desconto\n" +
      "2 - Calcular parcelas\n" +
      "3 - Simular investimento\n" +
      "4 - Dividir despesas\n" +
      "0 - Sair"
    );

    if (opcao === null) {
      return;
    }

    const opcaoSelecionada = opcao.trim();
    if (opcaoSelecionada === "0") {
      repetir = false;
    } else {
      executarFerramenta(opcaoSelecionada);
    }
  } while (repetir);
}

abrirMenu.addEventListener("click", abrirMenuDeFerramentas);

document.querySelectorAll(".tool-card").forEach((cartao) => {
  cartao.addEventListener("click", () => {
    executarFerramenta(cartao.dataset.ferramenta);
  });

  cartao.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault();
      cartao.click();
    }
  });
});
