// ========== CARRINHO DE COMPRAS ==========
let carrinho = [];

// ABRIR E FECHAR CARRINHO
function abrirCarrinho() {
  document.getElementById('overlay').style.display = 'block';
  document.getElementById('cartPanel').classList.add('aberto');
  atualizarCarrinho();
}

function fecharCarrinho() {
  document.getElementById('overlay').style.display = 'none';
  document.getElementById('cartPanel').classList.remove('aberto');
}

// ADICIONAR AO CARRINHO
function adicionarAoCarrinho(nome, preco) {
  const itemExistente = carrinho.find(item => item.nome === nome);
  
  if (itemExistente) {
    itemExistente.quantidade++;
  } else {
    carrinho.push({
      nome: nome,
      preco: preco,
      quantidade: 1
    });
  }
  
  abrirCarrinho();
  atualizarCarrinho();
}

// REMOVER ITEM DO CARRINHO
function removerDoCarrinho(nome) {
  carrinho = carrinho.filter(item => item.nome !== nome);
  atualizarCarrinho();
}

// ALTERAR QUANTIDADE
function alterarQuantidade(nome, acao) {
  const item = carrinho.find(item => item.nome === nome);
  if (item) {
    if (acao === 'aumentar') {
      item.quantidade++;
    } else if (acao === 'diminuir' && item.quantidade > 1) {
      item.quantidade--;
    }
  }
  atualizarCarrinho();
}

// ATUALIZAR VISUAL DO CARRINHO
function atualizarCarrinho() {
  const carrinhoItens = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  
  if (carrinho.length === 0) {
    carrinhoItens.innerHTML = '<p>Seu carrinho está vazio 🛒</p>';
    cartTotal.style.display = 'none';
    document.getElementById('checkoutForm').style.display = 'none';
    document.getElementById('pixArea').style.display = 'none';
    return;
  }
  
  cartTotal.style.display = 'flex';
  let total = 0;
  
  carrinhoItens.innerHTML = carrinho.map(item => {
    const subtotal = item.preco * item.quantidade;
    total += subtotal;
    return `
      <div style="padding: 10px 0; border-bottom: 1px solid rgba(139,92,246,.2);">
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
          <div>
            <strong>${item.nome}</strong>
            <p style="color: #38bdf8; margin-top: 4px;">R$ ${item.preco.toFixed(2).replace('.', ',')}</p>
          </div>
          <button onclick="removerDoCarrinho('${item.nome}')" style="background: none; border: none; color: #e74c3c; font-size: 18px; padding: 0 6px;">✕</button>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <button onclick="alterarQuantidade('${item.nome}', 'diminuir')" style="width: 28px; height: 28px; border-radius: 50%; border: none; background: #25304b; color: #fff; display: flex; align-items: center; justify-content: center;">−</button>
            <span>${item.quantidade}</span>
            <button onclick="alterarQuantidade('${item.nome}', 'aumentar')" style="width: 28px; height: 28px; border-radius: 50%; border: none; background: #8b5cf6; color: #fff; display: flex; align-items: center; justify-content: center;">+</button>
          </div>
          <strong>R$ ${subtotal.toFixed(2).replace('.', ',')}</strong>
        </div>
      </div>
    `;
  }).join('');
  
  document.getElementById('valorTotal').textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

// ========== CHECKOUT E PIX ==========
function mostrarCheckout() {
  if (carrinho.length === 0) return;
  
  document.getElementById('checkoutForm').style.display = 'block';
  document.getElementById('pixArea').style.display = 'none';
}

function voltarParaCarrinho() {
  document.getElementById('checkoutForm').style.display = 'none';
  document.getElementById('pixArea').style.display = 'none';
}

function mostrarPix() {
  const nome = document.getElementById('nomeComprador').value;
  const discord = document.getElementById('discordComprador').value;
  const termosAceitos = document.getElementById('aceitaTermos').checked;
  
  if (!nome || !discord) {
    alert('Preencha seu nome e Discord!');
    return;
  }
  
  if (!termosAceitos) {
    alert('Você precisa aceitar os termos de compra e reembolso!');
    return;
  }
  
  document.getElementById('checkoutForm').style.display = 'none';
  document.getElementById('pixArea').style.display = 'block';
  
  // Atualiza valor no PIX
  const totalTexto = document.getElementById('valorTotal').textContent;
  document.querySelector('.pix-box p strong').textContent = totalTexto;
}

function copiarCodigoPix() {
  const codigoPix = document.getElementById('codigoPix').value;
  navigator.clipboard.writeText(codigoPix).then(() => {
    alert('✅ Código PIX copiado! Cole no app do seu banco e finalize o pagamento.');
  }).catch(() => {
    // Fallback para celular
    const textArea = document.createElement('textarea');
    textArea.value = codigoPix;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    alert('✅ Código PIX copiado!');
  });
}

function confirmarPagamento() {
  alert('✅ Pedido enviado! Aguarde, enviaremos seu produto em breve no Discord. Obrigado pela compra! 💜');
  fecharCarrinho();
  carrinho = [];
  atualizarCarrinho();
  
  // Limpa formulário
  document.getElementById('nomeComprador').value = '';
  document.getElementById('discordComprador').value = '';
  document.getElementById('aceitaTermos').checked = false;
}

// ========== INICIALIZAÇÃO ==========
window.onclick = function(event) {
  const overlay = document.getElementById('overlay');
  const cartPanel = document.getElementById('cartPanel');
  if (event.target === overlay) {
    fecharCarrinho();
  }
};
    
