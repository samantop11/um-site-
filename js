
let carrinho = [];
let percentualDesconto = 0;

const botoesComprar = document.querySelectorAll('.btn-comprar');
const cardsProdutos = document.querySelectorAll('.produto-card');
const campoBusca = document.querySelector('#campo-busca');
const filtroCategoria = document.querySelector('#filtro-categoria');
const mensagemVazia = document.querySelector('#mensagem-vazia');

const modalCarrinho = document.querySelector('#modal-carrinho');
const btnAbrirCarrinho = document.querySelector('#btn-abrir-carrinho');
const btnFecharCarrinho = document.querySelector('#btn-fechar-carrinho');
const listaCarrinho = document.querySelector('#lista-carrinho');
const contadorCarrinho = document.querySelector('#contador-carrinho');
const subtotalElemento = document.querySelector('#subtotal-carrinho');
const descontoElemento = document.querySelector('#desconto-carrinho');
const totalElemento = document.querySelector('#total-carrinho');

const inputCupom = document.querySelector('#input-cupom');
const btnAplicarCupom = document.querySelector('#btn-aplicar-cupom');
const feedbackCupom = document.querySelector('#feedback-cupom');
const btnFinalizar = document.querySelector('#btn-finalizar');

function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

botoesComprar.forEach((botao) => {
    botao.addEventListener('click', () => {
        const nome = botao.getAttribute('data-nome');
        const preco = parseFloat(botao.getAttribute('data-preco'));

        adicionarAoCarrinho(nome, preco);
        abrirCarrinho();
    });
});

function adicionarAoCarrinho(nome, preco) {
    const itemExistente = carrinho.find((item) => item.nome === nome);

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({ nome, preco, quantidade: 1 });
    }

    atualizarCarrinho();
}

function removerDoCarrinho(index) {
    if (carrinho[index].quantidade > 1) {
        carrinho[index].quantidade -= 1;
    } else {
        carrinho.splice(index, 1);
    }

    atualizarCarrinho();
}

function atualizarCarrinho() {
    listaCarrinho.innerHTML = '';
    let subtotal = 0;
    let totalItens = 0;

    carrinho.forEach((item, index) => {
        subtotal += item.preco * item.quantidade;
        totalItens += item.quantidade;

        const li = document.createElement('li');
        li.classList.add('item-carrinho');
        li.innerHTML = `
            <div>
                <strong>${item.nome}</strong><br>
                <small>${item.quantidade}x ${formatarMoeda(item.preco)}</small>
            </div>
            <button class="btn-remover" onclick="removerDoCarrinho(${index})" aria-label="Remover ${item.nome}">Remover</button>
        `;
        listaCarrinho.appendChild(li);
    });

    const valorDesconto = subtotal * (percentualDesconto / 100);
    const totalFinal = subtotal - valorDesconto;

    contadorCarrinho.textContent = totalItens;
    subtotalElemento.textContent = formatarMoeda(subtotal);
    descontoElemento.textContent = `- ${formatarMoeda(valorDesconto)}`;
    totalElemento.textContent = formatarMoeda(totalFinal);
}
function filtrarProdutos() {
    const termo = campoBusca.value.toLowerCase().trim();
    const categoriaSelecionada = filtroCategoria.value;
    let visiveis = 0;

    cardsProdutos.forEach((card) => {
        const titulo = card.querySelector('.produto-titulo').textContent.toLowerCase();
        const categoriaCard = card.getAttribute('data-categoria');

        const correspondeNome = titulo.includes(termo);
        const correspondeCategoria = (categoriaSelecionada === 'todas' || categoriaCard === categoriaSelecionada);

        if (correspondeNome && correspondeCategoria) {
            card.style.display = 'flex';
            visiveis++;
        } else if (!correspondeNome && correspondeCategoria) {
            card.style.display = 'none';
        } else {
            card.style.display = 'none';
        }
    });

    if (visiveis === 0) {
        mensagemVazia.hidden = false;
    } else {
        mensagemVazia.hidden = true;
    }
}

campoBusca.addEventListener('input', filtrarProdutos);
filtroCategoria.addEventListener('change', filtrarProdutos);

btnAplicarCupom.addEventListener('click', () => {
    const codigo = inputCupom.value.toUpperCase().trim();

    switch (codigo) {
        case 'NOCTURNA10':
            percentualDesconto = 10;
            feedbackCupom.textContent = 'Cupom aplicado: 10% de desconto!';
            feedbackCupom.style.color = '#4caf50';
            break;
        case 'GOTICO20':
            percentualDesconto = 20;
            feedbackCupom.textContent = 'Cupom VIP aplicado: 20% de desconto!';
            feedbackCupom.style.color = '#4caf50';
            break;
        case '':
            percentualDesconto = 0;
            feedbackCupom.textContent = 'Digite um código de cupom.';
            feedbackCupom.style.color = '#ff9800';
            break;
        default:
            percentualDesconto = 0;
            feedbackCupom.textContent = 'Cupom inválido ou expirado.';
            feedbackCupom.style.color = '#f44336';
            break;
    }

    atualizarCarrinho();
});

function abrirCarrinho() {
    modalCarrinho.classList.add('aberto');
    modalCarrinho.setAttribute('aria-hidden', 'false');
}

function fecharCarrinho() {
    modalCarrinho.classList.remove('aberto');
    modalCarrinho.setAttribute('aria-hidden', 'true');
}

btnAbrirCarrinho.addEventListener('click', abrirCarrinho);
btnFecharCarrinho.addEventListener('click', fecharCarrinho);

btnFinalizar.addEventListener('click', () => {
    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio!');
    } else {
        alert('Pedido finalizado com sucesso! Obrigado por comprar na Nocturna Apparel.');
        carrinho = [];
        percentualDesconto = 0;
        inputCupom.value = '';
        feedbackCupom.textContent = '';
        atualizarCarrinho();
        fecharCarrinho();
    }
});
