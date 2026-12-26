
// ========================================
// SKYLAND STORE - CARRINHO E CHECKOUT
// ========================================

let carrinho = [];

const formatarPreco = (valor) => {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
};

// ABRIR CARRINHO
function abrirCarrinho() {
  document.getElementById('overlay').style.display = 'block';
  document.getElementById('cartPanel').classList.add('aberto');
  atualizarCarrinho();
}

// FECHAR CARRINHO
function fecharCarrinho() {
  document.getElementById('overlay').style.display = 'none';
  document.getElementById('cartPanel').classList.remove('aberto');
}

// ADICIONAR PRODUTO
function adicionarAoCarrinho(nome, preco) {
  const produto = carrinho.find(item => item.nome === nome);

  if (produto) {
    produto.quantidade++;
  } else {
    carrinho.push({
      nome: nome,
      preco: preco,
      quantidade: 1
    });
  }

  atualizarCarrinho();
  abrirCarrinho();
}

// REMOVER PRODUTO
function removerDoCarrinho(nome) {
  carrinho = carrinho.filter(item => item.nome !== nome);
  atualizarCarrinho();
}

// ALTERAR QUANTIDADE
function alterarQuantidade(nome, alteracao) {
  const produto = carrinho.find(item => item.nome === nome);

  if (!produto) return;

  produto.quantidade += alteracao;

  if (produto.quantidade <= 0) {
    removerDoCarrinho(nome);
    return;
  }

  atualizarCarrinho();
}

// CALCULAR TOTAL
function calcularTotal() {
  return carrinho.reduce((total, item) => {
    return total + item.preco * item.quantidade;
  }, 0);
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  const valorTotal = document.getElementById('valorTotal');
  const cartFooter = document.getElementById('cartFooter');

  if (carrinho.length === 0) {
    cartItems.innerHTML = '<p>Seu carrinho está vazio 🛒</p>';
    cartTotal.style.display = 'none';
    cartFooter.style.display = 'none';
    return;
  }

  cartFooter.style.display = 'block';
  cartTotal.style.display = 'flex';

  cartItems.innerHTML = carrinho.map(item => `
    <div class="cart-item">
      <div class="cart-item-top">
        <strong>${item.nome}</strong>
        <strong>${formatarPreco(item.preco * item.quantidade)}</strong>
      </div>

      <div class="cart-item-bottom">
        <div class="cart-quantity">
          <button onclick="alterarQuantidade('${item.nome}', -1)">−</button>
          <span>${item.quantidade}</span>
          <button onclick="alterarQuantidade('${item.nome}', 1)">+</button>
        </div>

        <button class="remove-item"
          onclick="removerDoCarrinho('${item.nome}')">
          Remover
        </button>
      </div>
    </div>
  `).join('');

  valorTotal.textContent = formatarPreco(calcularTotal());
}

// MOSTRAR CHECKOUT
function mostrarCheckout() {
  if (carrinho.length === 0) {
    alert('Seu carrinho está vazio!');
    return;
  }

  document.getElementById('cartItems').style.display = 'none';
  document.getElementById('cartTotal').style.display = 'none';
  document.getElementById('cartFooter').style.display = 'none';
  document.getElementById('checkoutForm').style.display = 'block';
  document.getElementById('pixArea').style.display = 'none';
}

// VOLTAR PARA CARRINHO
function voltarParaCarrinho() {
  document.getElementById('cartItems').style.display = 'flex';
  document.getElementById('cartTotal').style.display =
    carrinho.length > 0 ? 'flex' : 'none';

  document.getElementById('checkoutForm').style.display = 'none';
  document.getElementById('pixArea').style.display = 'none';
  document.getElementById('cartFooter').style.display =
    carrinho.length > 0 ? 'block' : 'none';

  atualizarCarrinho();
}

// MOSTRAR PIX
function mostrarPix() {
  const nome = document.getElementById('nomeComprador').value.trim();
  const discord = document.getElementById('discordComprador').value.trim();
  const aceitouTermos = document.getElementById('aceitaTermos').checked;

  if (!nome || !discord) {
    alert('Preencha seu nome e seu Discord antes de continuar.');
    return;
  }

  if (!aceitouTermos) {
    alert('Você precisa aceitar os termos de compra.');
    return;
  }

  if (carrinho.length === 0) {
    alert('Seu carrinho está vazio!');
    voltarParaCarrinho();
    return;
  }

  document.getElementById('checkoutForm').style.display = 'none';
  document.getElementById('pixArea').style.display = 'block';

  document.getElementById('valorPix').textContent =
    formatarPreco(calcularTotal());
}

// COPIAR CÓDIGO PIX
async function copiarCodigoPix() {
  const campo = document.getElementById('codigoPix');
  const codigo = campo.value.trim();

  if (!codigo) {
    alert('Código PIX não encontrado!');
    return;
  }

  try {
    await navigator.clipboard.writeText(codigo);
    alert('Código PIX copiado com sucesso!');
  } catch (erro) {
    campo.focus();
    campo.select();

    const copiou = document.execCommand('copy');

    if (copiou) {
      alert('Código PIX copiado com sucesso!');
    } else {
      alert('Não foi possível copiar automaticamente. Selecione e copie o código.');
    }
  }
}

// BOTÃO JÁ PAGUEI
function confirmarPagamento() {
  if (carrinho.length === 0) {
    alert('Seu carrinho está vazio!');
    return;
  }

  alert(
    'Pedido registrado para atendimento!\n\n' +
    'Envie o comprovante PIX para a loja no Discord.\n' +
    'A entrega será realizada após a confirmação do pagamento.'
  );
}
