// ==================== DADOS INICIAIS ====================
let produtos = [];
let promocoes = [];
let destaquesId = [];
let configuracoes = {};
let pedidos = [];
let carrinho = [];

// Inicialização dos dados
function inicializarDados() {
    const produtosPadrao = [
        {id:1, nome:"Bolo comum", descricao:"Massa fofinha tradicional", preco:20.00, imagem:"https://placehold.co/400x300?text=Bolo+Comum"},
        {id:2, nome:"Bolo com goiabada em pedaços", descricao:"Goiabada derretida", preco:24.00, imagem:"https://placehold.co/400x300?text=Bolo+Goiabada"},
        {id:3, nome:"Bolo com erva doce", descricao:"Aroma especial", preco:20.00, imagem:"https://placehold.co/400x300?text=Erva+Doce"},
        {id:4, nome:"Bolo de fubá com cobertura de goiabada", descricao:"Tradicional", preco:30.00, imagem:"https://placehold.co/400x300?text=Fuba+Goiabada"},
        {id:5, nome:"Bolo de cenoura comum", descricao:"Clássico", preco:20.00, imagem:"https://placehold.co/400x300?text=Cenoura"},
        {id:6, nome:"Bolo de cenoura com ganache", descricao:"Cobertura de chocolate", preco:30.00, imagem:"https://placehold.co/400x300?text=Cenoura+Ganache"},
        {id:7, nome:"Bolo mesclado", descricao:"Chocolate e baunilha", preco:20.00, imagem:"https://placehold.co/400x300?text=Mesclado"},
        {id:8, nome:"Bolo de laranja", descricao:"Massa suculenta", preco:20.00, imagem:"https://placehold.co/400x300?text=Laranja"},
        {id:9, nome:"Bolo de coco", descricao:"Coco ralado", preco:20.00, imagem:"https://placehold.co/400x300?text=Coco"},
        {id:10, nome:"Bolo de milho comum", preco:23.00, descricao:"Milho verde", imagem:"https://placehold.co/400x300?text=Milho"},
        {id:11, nome:"Bolo de milho com cobertura", preco:35.00, descricao:"Cobertura especial", imagem:"https://placehold.co/400x300?text=Milho+Coberto"},
        {id:12, nome:"Bolo de nozes", preco:28.00, descricao:"Nozes selecionadas", imagem:"https://placehold.co/400x300?text=Nozes"},
        {id:13, nome:"Bolo de amendoim", preco:25.00, descricao:"Amendoim crocante", imagem:"https://placehold.co/400x300?text=Amendoim"},
        {id:14, nome:"Bolo de amendoim com cobertura de paçoca", preco:35.00, descricao:"Irresistível", imagem:"https://placehold.co/400x300?text=Paçoca"},
        {id:15, nome:"Bolo de ninho comum", preco:23.00, descricao:"Leite Ninho", imagem:"https://placehold.co/400x300?text=Ninho"},
        {id:16, nome:"Bolo de ninho com cobertura de ninho", preco:35.00, descricao:"Duplo ninho", imagem:"https://placehold.co/400x300?text=Ninho+Coberto"},
        {id:17, nome:"Bolo de maracujá com cobertura de maracujá", preco:35.00, descricao:"Maracujá intenso", imagem:"https://placehold.co/400x300?text=Maracuja"},
        {id:18, nome:"Bolo de limão com cobertura de limão", preco:30.00, descricao:"Cítrico", imagem:"https://placehold.co/400x300?text=Limao"},
        {id:19, nome:"Bolo de flocão de milho com coco e parmesão", preco:27.00, descricao:"Salgado suave", imagem:"https://placehold.co/400x300?text=Flocão"},
        {id:20, nome:"Bolo chocolatudo com ganache", preco:36.00, descricao:"Chocolate intenso", imagem:"https://placehold.co/400x300?text=Chocolatudo"},
        {id:21, nome:"Bolo de churros com cobertura de doce de leite", preco:38.00, descricao:"Doce de leite", imagem:"https://placehold.co/400x300?text=Churros"},
        {id:22, nome:"Bolo de mandioca com requeijão", preco:27.00, descricao:"Macia", imagem:"https://placehold.co/400x300?text=Mandioca"},
        {id:23, nome:"Bolo vulcão", preco:59.99, descricao:"Massa chocolate, ganache preta e branca", imagem:"https://placehold.co/400x300?text=Vulcão"},
        {id:24, nome:"Empadão de frango e requeijão de 30cm", preco:65.00, descricao:"Salgado gigante", imagem:"https://placehold.co/400x300?text=Empadão"},
        {id:25, nome:"Tortinha de frango com requeijão bandeja 220ml", preco:11.00, descricao:"Porção individual", imagem:"https://placehold.co/400x300?text=Tortinha"},
        {id:26, nome:"Bolo decorado para aniversários", preco:0, descricao:"Preço sob consulta", imagem:"https://placehold.co/400x300?text=Bolo+Decorado"}
    ];
    
    const configPadrao = {
        pixKey: "chavepix@solelua.com",
        whatsapp: "5532991198222",
        instagram: "https://instagram.com/soleluaboloscaseiros",
        endereco: "Rua Toscano Bosco Budini, 30, Juiz de Fora - MG"
    };
    
    if(!localStorage.getItem("produtos_sol")) localStorage.setItem("produtos_sol", JSON.stringify(produtosPadrao));
    if(!localStorage.getItem("promocoes_sol")) localStorage.setItem("promocoes_sol", JSON.stringify([]));
    if(!localStorage.getItem("destaques_sol")) localStorage.setItem("destaques_sol", JSON.stringify([1,5,10]));
    if(!localStorage.getItem("configuracoes_sol")) localStorage.setItem("configuracoes_sol", JSON.stringify(configPadrao));
    if(!localStorage.getItem("pedidos_sol")) localStorage.setItem("pedidos_sol", JSON.stringify([]));
    if(!localStorage.getItem("galeria_sol")) localStorage.setItem("galeria_sol", JSON.stringify([
        "https://placehold.co/600x400?text=Bolo+Chocolate",
        "https://placehold.co/600x400?text=Bolo+Cenoura",
        "https://placehold.co/600x400?text=Bolo+Morango"
    ]));
    
    produtos = JSON.parse(localStorage.getItem("produtos_sol"));
    promocoes = JSON.parse(localStorage.getItem("promocoes_sol"));
    destaquesId = JSON.parse(localStorage.getItem("destaques_sol"));
    configuracoes = JSON.parse(localStorage.getItem("configuracoes_sol"));
    pedidos = JSON.parse(localStorage.getItem("pedidos_sol"));
}

// Funções de salvamento
function salvarProdutos() { localStorage.setItem("produtos_sol", JSON.stringify(produtos)); }
function salvarPromocoes() { localStorage.setItem("promocoes_sol", JSON.stringify(promocoes)); }
function salvarDestaques() { localStorage.setItem("destaques_sol", JSON.stringify(destaquesId)); }

// Renderização principal
function renderizarTudo() {
    renderProdutos();
    renderDestaquesHome();
    renderPromocoesHome();
    renderGaleriaHome();
    atualizarCarrinhoUI();
}

function renderProdutos() {
    const container = document.getElementById("produtosLista");
    if(container){
        container.innerHTML = produtos.map(p => {
            let precoFinal = p.preco;
            let prom = promocoes.find(pro => pro.produtoId === p.id);
            if(prom && p.preco>0) precoFinal = p.preco * (1 - prom.percentual/100);
            return `<div class="product-card">
                        <img class="product-img" src="${p.imagem}" onerror="this.src='https://placehold.co/400x300'">
                        <div class="product-info">
                            <div class="product-title">${p.nome}</div>
                            <div class="product-desc">${p.descricao}</div>
                            <div class="product-price">R$ ${precoFinal.toFixed(2)}</div>
                            <button class="btn-buy" data-id="${p.id}" data-nome="${p.nome}" data-preco="${precoFinal}">Comprar</button>
                        </div>
                    </div>`;
        }).join("");
        
        document.querySelectorAll("#produtosLista .btn-buy").forEach(btn => {
            btn.addEventListener("click", () => {
                adicionarAoCarrinho(parseInt(btn.dataset.id), btn.dataset.nome, parseFloat(btn.dataset.preco));
            });
        });
    }
}

function adicionarAoCarrinho(id, nome, preco) {
    let item = carrinho.find(i => i.id === id);
    if(item) item.quantidade++;
    else carrinho.push({id, nome, preco, quantidade:1});
    atualizarCarrinhoUI();
    mostrarNotificacao(`${nome} adicionado ao carrinho!`);
}

function mostrarNotificacao(mensagem) {
    const notificacao = document.createElement('div');
    notificacao.style.cssText = 'position:fixed; bottom:20px; right:20px; background:#ff69b4; color:white; padding:12px 24px; border-radius:50px; z-index:3000; animation:fadeInOut 2s ease;';
    notificacao.innerText = mensagem;
    document.body.appendChild(notificacao);
    setTimeout(() => notificacao.remove(), 2000);
}

function atualizarCarrinhoUI() {
    let totalItens = carrinho.reduce((acc,i)=>acc+i.quantidade,0);
    document.getElementById("cartCountSpan").innerText = totalItens;
    let cartDiv = document.getElementById("cartItemsList");
    if(cartDiv){
        if(carrinho.length===0) cartDiv.innerHTML = "<p style='text-align:center;'>Carrinho vazio</p>";
        else {
            cartDiv.innerHTML = carrinho.map((item,idx)=> `
                <div class="cart-item">
                    <span><strong>${item.nome}</strong> x ${item.quantidade}</span>
                    <span>R$ ${(item.preco*item.quantidade).toFixed(2)}</span>
                    <div>
                        <button class="editQtd" data-idx="${idx}" data-op="menos">-</button>
                        <button class="editQtd" data-idx="${idx}" data-op="mais">+</button>
                        <button class="removeItem" data-idx="${idx}">🗑️</button>
                    </div>
                </div>`).join("");
            
            document.querySelectorAll(".editQtd").forEach(btn => {
                btn.addEventListener("click", (e)=>{
                    let idx = parseInt(btn.dataset.idx);
                    if(btn.dataset.op === "menos") { 
                        if(carrinho[idx].quantidade>1) carrinho[idx].quantidade--; 
                        else carrinho.splice(idx,1);
                    } else { 
                        carrinho[idx].quantidade++; 
                    }
                    atualizarCarrinhoUI();
                });
            });
            
            document.querySelectorAll(".removeItem").forEach(btn=>{
                btn.addEventListener("click",()=>{ 
                    let idx = parseInt(btn.dataset.idx); 
                    carrinho.splice(idx,1); 
                    atualizarCarrinhoUI();
                });
            });
        }
        let subtotal = carrinho.reduce((s,i)=>s+i.preco*i.quantidade,0);
        document.getElementById("subtotalCart").innerText = subtotal.toFixed(2);
        document.getElementById("totalCart").innerText = subtotal.toFixed(2);
    }
}

function renderDestaquesHome() {
    let destaquesGrid = document.getElementById("destaquesGrid");
    if(destaquesGrid){
        let destaquesProd = produtos.filter(p => destaquesId.includes(p.id));
        destaquesGrid.innerHTML = destaquesProd.map(p=> `
            <div class="product-card">
                <img class="product-img" src="${p.imagem}">
                <div class="product-info">
                    <div class="product-title">${p.nome}</div>
                    <div class="product-price">R$ ${p.preco.toFixed(2)}</div>
                    <button class="btn-buy destaque-buy" data-id="${p.id}" data-nome="${p.nome}" data-preco="${p.preco}">Comprar</button>
                </div>
            </div>`).join("");
            
        document.querySelectorAll(".destaque-buy").forEach(btn=>{ 
            btn.addEventListener("click",()=>{ 
                adicionarAoCarrinho(parseInt(btn.dataset.id), btn.dataset.nome, parseFloat(btn.dataset.preco)); 
            });
        });
    }
}

function renderPromocoesHome(){
    let container = document.getElementById("promocoesGridHome");
    if(container){
        let promosAtivas = promocoes.map(promo=>{ 
            let prod = produtos.find(p=>p.id === promo.produtoId); 
            if(prod && prod.preco>0) return {...prod, desconto: promo.percentual, precoPromo: prod.preco*(1-promo.percentual/100)}; 
            return null; 
        }).filter(Boolean);
        
        container.innerHTML = promosAtivas.map(p=> `
            <div class="product-card">
                <img class="product-img" src="${p.imagem}">
                <div class="product-info">
                    <div class="product-title">${p.nome}</div>
                    <div style="color:#e0559a;">🔥 ${p.desconto}% OFF</div>
                    <div class="product-price">R$ ${p.precoPromo.toFixed(2)}</div>
                    <button class="btn-buy promo-buy" data-id="${p.id}" data-preco="${p.precoPromo}" data-nome="${p.nome}">Aproveitar</button>
                </div>
            </div>`).join("");
            
        document.querySelectorAll(".promo-buy").forEach(btn=>{ 
            btn.addEventListener("click",()=>{ 
                adicionarAoCarrinho(parseInt(btn.dataset.id), btn.dataset.nome, parseFloat(btn.dataset.preco));
            });
        });
    }
}

function renderGaleriaHome(){
    let galeriaUrls = JSON.parse(localStorage.getItem("galeria_sol") || "[]");
    let galContainer = document.getElementById("galleryHomeGrid");
    if(galContainer) galContainer.innerHTML = galeriaUrls.map(url=>`
        <div class="gallery-card">
            <img class="product-img" src="${url}" style="height:200px; object-fit:cover;">
        </div>`).join("");
}

// Navegação SPA
function navegarSPA(page){
    document.querySelectorAll(".section").forEach(sec=>sec.classList.remove("active-section"));
    document.getElementById(page+"Section").classList.add("active-section");
}

// Abrir admin em nova aba
function abrirAdminAba(){
    window.open('adm.html', '_blank');
}

// Eventos e inicialização
document.addEventListener("DOMContentLoaded", () => {
    inicializarDados();
    renderizarTudo();
    
    // Navegação
    document.querySelectorAll(".nav-btn").forEach(btn => {
        if(btn.id !== "adminOpenBtn"){
            btn.addEventListener("click",() => navegarSPA(btn.dataset.page));
        }
    });
    
    document.getElementById("adminOpenBtn").addEventListener("click", (e) => {
        e.preventDefault();
        abrirAdminAba();
    });
    
    // Modal Carrinho
    document.getElementById("openCartBtn").addEventListener("click",()=>{
        document.getElementById("cartModal").style.display="flex";
    });
    
    document.getElementById("closeCartModal").addEventListener("click",()=>{
        document.getElementById("cartModal").style.display="none";
    });
    
    // Finalizar pedido
    document.getElementById("finalizarPedidoBtn").addEventListener("click",()=>{
        let nome = document.getElementById("clienteNome").value;
        let telefone = document.getElementById("clienteTelefone").value;
        let endereco = document.getElementById("clienteEndereco").value;
        let data = document.getElementById("dataEntrega").value;
        let obs = document.getElementById("obsPedido").value;
        
        if(!nome || !telefone || !endereco){ 
            alert("Preencha nome, telefone e endereço"); 
            return; 
        }
        
        let itensTexto = carrinho.map(i=> `${i.nome} x${i.quantidade} = R$ ${(i.preco*i.quantidade).toFixed(2)}`).join("%0A");
        let total = carrinho.reduce((s,i)=>s+i.preco*i.quantidade,0).toFixed(2);
        let msg = `🍰 *PEDIDO SOL E LUA* 🍰%0A%0A` +
                  `Cliente: ${nome}%0A` +
                  `Telefone: ${telefone}%0A` +
                  `Endereço: ${endereco}%0A` +
                  `Data desejada: ${data || 'A combinar'}%0A` +
                  `Observações: ${obs || 'Nenhuma'}%0A%0A` +
                  `*ITENS DO PEDIDO:*%0A${itensTexto}%0A%0A` +
                  `*TOTAL: R$ ${total}*%0A%0A` +
                  `Pagamento: PIX (Chave: ${configuracoes.pixKey})`;
        
        window.open(`https://wa.me/${configuracoes.whatsapp}?text=${msg}`, '_blank');
        
        // Salvar pedido
        let novoPedido = {
            id: Date.now(), 
            cliente: nome, 
            telefone, 
            endereco, 
            data: data || 'A definir', 
            obs: obs || '',
            itens: [...carrinho], 
            total, 
            status: "Recebido",
            dataPedido: new Date().toLocaleString()
        };
        let pedidosSalvos = JSON.parse(localStorage.getItem("pedidos_sol") || "[]");
        pedidosSalvos.push(novoPedido);
        localStorage.setItem("pedidos_sol", JSON.stringify(pedidosSalvos));
        
        carrinho = []; 
        atualizarCarrinhoUI(); 
        document.getElementById("cartModal").style.display="none";
        
        // Limpar formulário
        document.getElementById("clienteNome").value = '';
        document.getElementById("clienteTelefone").value = '';
        document.getElementById("clienteEndereco").value = '';
        document.getElementById("dataEntrega").value = '';
        document.getElementById("obsPedido").value = '';
        
        alert("Pedido enviado! Obrigado pela preferência! 💖");
    });
    
    // Botões de contato
    document.getElementById("whatsBtnContato")?.addEventListener("click",()=> 
        window.open(`https://wa.me/${configuracoes.whatsapp}`,'_blank')
    );
    
    document.getElementById("instaBtnContato")?.addEventListener("click",()=> 
        window.open(configuracoes.instagram,'_blank')
    );
});