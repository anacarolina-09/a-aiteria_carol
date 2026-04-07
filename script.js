// troca a imagem do produto
function trocarImagem(url) {
    document.getElementById("imagemProduto").src = url;
}

const tamanho = document.getElementById("tamanho");
const checkboxes = document.querySelectorAll(".adicionais input[type=checkbox]");
const totalSpan = document.getElementById("total");

// cálculo do total
function calcularTotal() {
    let total = 0;

    // soma o tamanho
    total += parseFloat(tamanho.value);

    // soma adicionais, coberturas e extras
    checkboxes.forEach(item => {
        if (item.checked) {
            let valor = parseFloat(item.value);
            if (!isNaN(valor)) {
                total += valor;
            }
        }
    });

    // atualiza na tela
    totalSpan.textContent = total.toFixed(2);
}

// recalcula sempre que mudar algo
tamanho.addEventListener("change", calcularTotal);
checkboxes.forEach(item => {
    item.addEventListener("change", calcularTotal);
});

// função para enviar pedido via WhatsApp
function finalizarPedido() {
    let total = totalSpan.textContent;
    let mensagem = `Pedido de Açaí:%0A`;

    // tamanho
    let tamanhoTexto = tamanho.options[tamanho.selectedIndex].text;
    mensagem += `Tamanho: ${tamanhoTexto}%0A`;

    // adicionais/coberturas/extras
    checkboxes.forEach(item => {
        if (item.checked) {
            let texto = item.parentElement.textContent.trim();
            mensagem += `+ ${texto}%0A`;
        }
    });

    mensagem += `Total: R$${total}`;

    let numero = "5562983254050"; // coloque seu número aqui
    let url = `https://wa.me/${numero}?text=${mensagem}`;
    window.open(url, "_blank");
}

// inicializa o cálculo
calcularTotal();