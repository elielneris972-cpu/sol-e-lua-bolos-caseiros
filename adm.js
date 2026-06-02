// Estado da aplicação admin
let produtos = [];
let promocoes = [];
let destaques = [];
let configs = {};
let pedidos = [];
let galeria = [];
let usuarios = [];
let usuarioLogado = null;
let activeTab = 'produtos';
let currentEditId = null;

// Carregar dados do localStorage
function carregarDados() {
    produtos = JSON.parse(localStorage.getItem("produtos_sol") || "[]");
    promocoes = JSON.parse(localStorage.getItem("promocoes_sol") || "[]");
    destaques = JSON.parse(localStorage.getItem("destaques_sol") || "[]");
    configs = JSON.parse(localStorage.getItem("configuracoes_sol") || "{}");
    pedidos = JSON.parse(localStorage.getItem("pedidos_sol") || "[]");
    galeria = JSON.parse(localStorage.getItem("galeria_sol") || "[]");
    usuarios = JSON.parse(localStorage.getItem("usuarios_sol") || '[{"login":"admin","senha":"admin123","nome":"Administrador Master","nivel":"master"}]');
}

// Salvar todos os dados
function salvarTudo() {
    localStorage.setItem("produtos_sol", JSON.stringify(produtos));
    localStorage.setItem("promocoes_sol", JSON.stringify(promocoes));
    localStorage.setItem("destaques_sol", JSON.stringify(destaques));
    localStorage.setItem("configuracoes_sol", JSON.stringify(configs));
    localStorage.setItem("pedidos_sol", JSON.stringify(pedidos));
    localStorage.setItem("galeria_sol", JSON.stringify(galeria));
    localStorage.setItem("usuarios_sol", JSON.stringify(usuarios));
    mostrarToast("Dados salvos com sucesso!", "success");
    renderizarAdmin();
}

// Mostrar toast de notificação
function mostrarToast(mensagem, tipo = "success") {
    const toast = document.createElement('div');
    toast.style.cssText = `position:fixed; bottom:20px; right:20px; background:${tipo === 'success' ? '#28a745' : '#dc3545'}; color:white; padding:12px 24px; border-radius:50px; z-index:10001; animation:fadeInOut 2s ease; font-weight:500;`;
    toast.innerText = mensagem;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
}

// Modal para adicionar/editar produto
function abrirModalProduto(produto = null) {
    const modalHtml = `
        <div id="produtoModal" class="modal" style="display:flex;">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${produto ? '✏️ Editar Produto' : '➕ Adicionar Novo Produto'}</h3>
                    <span class="close-modal" onclick="fecharModal()">&times;</span>
                </div>
                <div class="form-group">
                    <label>🍰 Nome do Produto</label>
                    <input type="text" id="prodNome" value="${produto ? produto.nome : ''}" placeholder="Ex: Bolo de Chocolate">
                </div>
                <div class="form-group">
                    <label>💰 Preço (R$)</label>
                    <input type="number" step="0.01" id="prodPreco" value="${produto ? produto.preco : ''}" placeholder="0.00">
                </div>
                <div class="form-group">
                    <label>📝 Descrição</label>
                    <textarea id="prodDesc" rows="3" placeholder="Descreva o produto...">${produto ? produto.descricao : ''}</textarea>
                </div>
                <div class="form-group">
                    <label>🖼️ URL da Imagem</label>
                    <input type="text" id="prodImagem" value="${produto ? produto.imagem : ''}" placeholder="https://...">
                </div>
                <div class="modal-buttons">
                    <button class="btn-cancel" onclick="fecharModal()">Cancelar</button>
                    <button class="btn-admin" onclick="salvarProduto(${produto ? produto.id : 'null'})">${produto ? 'Salvar Alterações' : 'Adicionar Produto'}</button>
                </div>
            </div>
        </div>
    `;
    document.getElementById('modalContainer').innerHTML = modalHtml;
    currentEditId = produto ? produto.id : null;
}

function fecharModal() {
    document.getElementById('modalContainer').innerHTML = '';
    currentEditId = null;
}

function salvarProduto(editId) {
    const nome = document.getElementById('prodNome').value;
    const preco = parseFloat(document.getElementById('prodPreco').value);
    const descricao = document.getElementById('prodDesc').value;
    const imagem = document.getElementById('prodImagem').value || 'https://placehold.co/400x300?text=Bolo+Caseiro';
    
    if (!nome || isNaN(preco)) {
        mostrarToast("Preencha o nome e preço corretamente!", "error");
        return;
    }
    
    if (editId) {
        // Editar produto existente
        const index = produtos.findIndex(p => p.id === editId);
        if (index !== -1) {
            produtos[index] = { ...produtos[index], nome, preco, descricao, imagem };
            mostrarToast(`"${nome}" atualizado com sucesso!`);
        }
    } else {
        // Adicionar novo produto
        const newId = Date.now();
        produtos.push({ id: newId, nome, preco, descricao, imagem });
        mostrarToast(`"${nome}" adicionado com sucesso!`);
    }
    
    salvarTudo();
    fecharModal();
}

// Modal para promoção
function abrirModalPromocao() {
    const produtosOptions = produtos.map(p => `<option value="${p.id}">${p.nome} - R$ ${p.preco.toFixed(2)}</option>`).join('');
    const modalHtml = `
        <div id="promocaoModal" class="modal" style="display:flex;">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>🔥 Criar Promoção</h3>
                    <span class="close-modal" onclick="fecharModal()">&times;</span>
                </div>
                <div class="form-group">
                    <label>🎂 Selecione o Produto</label>
                    <select id="promoProdutoId" style="width:100%; padding:12px; border-radius:30px; border:1px solid #ffcddc;">
                        ${produtosOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label>📉 Percentual de Desconto (%)</label>
                    <input type="number" id="promoPercentual" placeholder="Ex: 20" min="1" max="100">
                </div>
                <div class="modal-buttons">
                    <button class="btn-cancel" onclick="fecharModal()">Cancelar</button>
                    <button class="btn-admin" onclick="criarPromocao()">Criar Promoção</button>
                </div>
            </div>
        </div>
    `;
    document.getElementById('modalContainer').innerHTML = modalHtml;
}

function criarPromocao() {
    const produtoId = parseInt(document.getElementById('promoProdutoId').value);
    const percentual = parseFloat(document.getElementById('promoPercentual').value);
    
    if (isNaN(percentual) || percentual <= 0 || percentual > 100) {
        mostrarToast("Percentual inválido! Digite um valor entre 1 e 100.", "error");
        return;
    }
    
    if (promocoes.find(p => p.produtoId === produtoId)) {
        mostrarToast("Este produto já possui uma promoção ativa!", "error");
        fecharModal();
        return;
    }
    
    promocoes.push({ produtoId, percentual });
    salvarTudo();
    mostrarToast("Promoção criada com sucesso!");
    fecharModal();
}

// Modal para galeria
function abrirModalGaleria() {
    const modalHtml = `
        <div id="galeriaModal" class="modal" style="display:flex;">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>📸 Adicionar Imagem à Galeria</h3>
                    <span class="close-modal" onclick="fecharModal()">&times;</span>
                </div>
                <div class="form-group">
                    <label>🔗 URL da Imagem</label>
                    <input type="text" id="galeriaUrl" placeholder="https://...">
                </div>
                <div class="modal-buttons">
                    <button class="btn-cancel" onclick="fecharModal()">Cancelar</button>
                    <button class="btn-admin" onclick="adicionarImagemGaleria()">Adicionar</button>
                </div>
            </div>
        </div>
    `;
    document.getElementById('modalContainer').innerHTML = modalHtml;
}

function adicionarImagemGaleria() {
    const url = document.getElementById('galeriaUrl').value;
    if (url) {
        galeria.push(url);
        salvarTudo();
        mostrarToast("Imagem adicionada à galeria!");
        fecharModal();
    } else {
        mostrarToast("Informe uma URL válida!", "error");
    }
}

// Modal para usuário
function abrirModalUsuario() {
    const modalHtml = `
        <div id="usuarioModal" class="modal" style="display:flex;">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>👤 Adicionar Novo Usuário</h3>
                    <span class="close-modal" onclick="fecharModal()">&times;</span>
                </div>
                <div class="form-group">
                    <label>👨‍💼 Nome Completo</label>
                    <input type="text" id="userNome" placeholder="Ex: João Silva">
                </div>
                <div class="form-group">
                    <label>🔑 Login</label>
                    <input type="text" id="userLogin" placeholder="joao.silva">
                </div>
                <div class="form-group">
                    <label>🔒 Senha</label>
                    <input type="password" id="userSenha" placeholder="******">
                </div>
                <div class="modal-buttons">
                    <button class="btn-cancel" onclick="fecharModal()">Cancelar</button>
                    <button class="btn-admin" onclick="criarUsuario()">Adicionar Usuário</button>
                </div>
            </div>
        </div>
    `;
    document.getElementById('modalContainer').innerHTML = modalHtml;
}

function criarUsuario() {
    const nome = document.getElementById('userNome').value;
    const login = document.getElementById('userLogin').value;
    const senha = document.getElementById('userSenha').value;
    
    if (!nome || !login || !senha) {
        mostrarToast("Preencha todos os campos!", "error");
        return;
    }
    
    if (usuarios.find(u => u.login === login)) {
        mostrarToast("Login já existe!", "error");
        return;
    }
    
    usuarios.push({ login, senha, nome, nivel: "admin" });
    salvarTudo();
    mostrarToast(`Usuário ${nome} adicionado com sucesso!`);
    fecharModal();
}

function removerUsuario(login) {
    if (login === "admin") {
        mostrarToast("Não é possível remover o usuário mestre!", "error");
        return;
    }
    if (confirm(`Remover usuário "${login}"?`)) {
        usuarios = usuarios.filter(u => u.login !== login);
        salvarTudo();
        mostrarToast("Usuário removido!");
    }
}

// Ações de produtos
function excluirProduto(id) {
    if (confirm("Excluir este produto permanentemente?")) {
        produtos = produtos.filter(x => x.id !== id);
        promocoes = promocoes.filter(p => p.produtoId !== id);
        destaques = destaques.filter(d => d !== id);
        salvarTudo();
        mostrarToast("Produto excluído!");
    }
}

function toggleDestaque(id) {
    if (destaques.includes(id)) {
        destaques = destaques.filter(d => d !== id);
        mostrarToast("Produto removido dos destaques!");
    } else {
        destaques.push(id);
        mostrarToast("Produto adicionado aos destaques!");
    }
    salvarTudo();
}

function removerPromocao(pid) {
    promocoes = promocoes.filter(p => p.produtoId !== pid);
    salvarTudo();
    mostrarToast("Promoção removida!");
}

function removerImagemGaleria(idx) {
    if (confirm("Remover esta imagem da galeria?")) {
        galeria.splice(idx, 1);
        salvarTudo();
    }
}

function atualizarStatusPedido(id, status) {
    let ped = pedidos.find(p => p.id === id);
    if (ped) {
        ped.status = status;
        salvarTudo();
        mostrarToast(`Status do pedido #${id} atualizado para ${status}`);
    }
}

// Login
function fazerLogin(login, senha) {
    let user = usuarios.find(u => u.login === login && u.senha === senha);
    if (user) {
        usuarioLogado = user;
        renderizarAdmin();
        return true;
    }
    return false;
}

function logout() {
    usuarioLogado = null;
    renderizarAdmin();
}

// Renderização principal
function renderizarAdmin() {
    const container = document.getElementById("adminApp");
    
    if (!usuarioLogado) {
        container.innerHTML = `
            <div class="login-box">
                <img src="logo.png" alt="Logo" style="max-height:80px; margin-bottom:20px;" onerror="this.style.display='none'">
                <h2>🔐 Login Admin</h2>
                <p style="color:#666; margin-bottom:20px;">Sol e Lua Bolos Caseiros</p>
                <input type="text" id="loginUser" placeholder="Login" class="form-input">
                <input type="password" id="passUser" placeholder="Senha" class="form-input">
                <button onclick="if(fazerLogin(document.getElementById('loginUser').value, document.getElementById('passUser').value)){}else{alert('Credenciais inválidas!\\nUse: admin / admin123')}" class="btn-primary" style="width:100%; margin-top:10px;">Entrar</button>
                <p style="margin-top:20px; font-size:0.8rem; color:#999;">Credenciais: admin / admin123</p>
            </div>
        `;
        return;
    }
    
    carregarDados();
    
    const statusClass = {
        "Recebido": "status-recebido",
        "Em Produção": "status-producao",
        "Finalizado": "status-finalizado",
        "Entregue": "status-entregue"
    };
    
    const stats = {
        totalProdutos: produtos.length,
        totalPedidos: pedidos.length,
        pedidosPendentes: pedidos.filter(p => p.status !== 'Entregue').length,
        promocoesAtivas: promocoes.length
    };
    
    container.innerHTML = `
        <div class="admin-container">
            <div class="admin-header">
                <div>
                    <h1 class="admin-title">🍰 Painel Administrativo</h1>
                    <p>Bem-vindo, ${usuarioLogado.nome} | <a href="#" onclick="logout(); return false;" style="color:var(--rose);">Sair</a></p>
                </div>
                <button class="btn-admin" onclick="salvarTudo()">💾 Salvar Todas Alterações</button>
            </div>
            
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-number">${stats.totalProdutos}</div>
                    <div>📦 Produtos</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${stats.totalPedidos}</div>
                    <div>📋 Pedidos</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${stats.pedidosPendentes}</div>
                    <div>⏳ Pendentes</div>
                </div>
                <div class="stat-card">
                    <div class="stat-number">${stats.promocoesAtivas}</div>
                    <div>🔥 Promoções</div>
                </div>
            </div>
            
            <div class="tab-buttons">
                <button class="tab-btn ${activeTab === 'produtos' ? 'active' : ''}" onclick="mudarTab('produtos')">📦 Produtos</button>
                <button class="tab-btn ${activeTab === 'promocoes' ? 'active' : ''}" onclick="mudarTab('promocoes')">🏷️ Promoções</button>
                <button class="tab-btn ${activeTab === 'galeria' ? 'active' : ''}" onclick="mudarTab('galeria')">📸 Galeria</button>
                <button class="tab-btn ${activeTab === 'pedidos' ? 'active' : ''}" onclick="mudarTab('pedidos')">📋 Pedidos</button>
                <button class="tab-btn ${activeTab === 'usuarios' ? 'active' : ''}" onclick="mudarTab('usuarios')">👥 Usuários</button>
                <button class="tab-btn ${activeTab === 'config' ? 'active' : ''}" onclick="mudarTab('config')">⚙️ Configurações</button>
            </div>
            
            <!-- Produtos -->
            <div id="tab-produtos" class="tab-content ${activeTab === 'produtos' ? 'active' : ''}">
                <div class="admin-card">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:10px;">
                        <h2>📦 Produtos (${produtos.length})</h2>
                        <button class="btn-admin btn-success" onclick="abrirModalProduto()">➕ Adicionar Produto</button>
                    </div>
                    ${produtos.length === 0 ? '<div class="empty-state">Nenhum produto cadastrado. Clique em "Adicionar Produto" para começar!</div>' : `
                        <div class="produtos-grid-admin">
                            ${produtos.map(p => {
                                const temPromocao = promocoes.find(pr => pr.produtoId === p.id);
                                const precoPromo = temPromocao ? p.preco * (1 - temPromocao.percentual/100) : null;
                                return `
                                    <div class="produto-admin-card ${temPromocao ? 'promo-card' : ''}">
                                        <img src="${p.imagem}" onerror="this.src='https://placehold.co/400x300'">
                                        <h3>${p.nome}</h3>
                                        <p style="font-size:0.8rem; color:#666;">${p.descricao.substring(0, 60)}${p.descricao.length > 60 ? '...' : ''}</p>
                                        ${temPromocao ? `<p style="text-decoration:line-through; color:#999;">R$ ${p.preco.toFixed(2)}</p>` : ''}
                                        <p style="font-weight:bold; color:${temPromocao ? '#28a745' : 'var(--rose-dark)'}; font-size:1.2rem;">
                                            R$ ${(precoPromo || p.preco).toFixed(2)}
                                            ${temPromocao ? `<span style="font-size:0.7rem;"> (${temPromocao.percentual}% OFF)</span>` : ''}
                                        </p>
                                        <div class="action-buttons">
                                            <button class="btn-edit" onclick="abrirModalProduto(${JSON.stringify(p).replace(/"/g, '&quot;')})">✏️ Editar</button>
                                            <button class="btn-delete" onclick="excluirProduto(${p.id})">🗑️ Excluir</button>
                                            <button class="btn-star ${destaques.includes(p.id) ? 'active' : ''}" onclick="toggleDestaque(${p.id})">⭐ Destaque</button>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    `}
                </div>
            </div>
            
            <!-- Promoções -->
            <div id="tab-promocoes" class="tab-content ${activeTab === 'promocoes' ? 'active' : ''}">
                <div class="admin-card">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:10px;">
                        <h2>🏷️ Promoções Ativas</h2>
                        <button class="btn-admin btn-warning" onclick="abrirModalPromocao()">🔥 Criar Nova Promoção</button>
                    </div>
                    ${promocoes.length === 0 ? '<div class="empty-state">Nenhuma promoção ativa. Clique em "Criar Nova Promoção" para oferecer descontos!</div>' : `
                        <div class="produtos-grid-admin">
                            ${promocoes.map(pr => {
                                let prod = produtos.find(p => p.id === pr.produtoId);
                                return prod ? `
                                    <div class="produto-admin-card promo-card">
                                        <img src="${prod.imagem}" onerror="this.src='https://placehold.co/400x300'">
                                        <h3>${prod.nome}</h3>
                                        <p style="text-decoration:line-through;">R$ ${prod.preco.toFixed(2)}</p>
                                        <p style="color:#28a745; font-size:1.3rem; font-weight:bold;">R$ ${(prod.preco * (1 - pr.percentual/100)).toFixed(2)}</p>
                                        <p style="background:var(--gold-light); display:inline-block; padding:4px 12px; border-radius:20px;">🔥 ${pr.percentual}% OFF</p>
                                        <div class="action-buttons" style="margin-top:12px;">
                                            <button class="btn-delete" onclick="removerPromocao(${pr.produtoId})">Remover Promoção</button>
                                        </div>
                                    </div>
                                ` : '';
                            }).join('')}
                        </div>
                    `}
                </div>
            </div>
            
            <!-- Galeria -->
            <div id="tab-galeria" class="tab-content ${activeTab === 'galeria' ? 'active' : ''}">
                <div class="admin-card">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:10px;">
                        <h2>📸 Galeria de Imagens</h2>
                        <button class="btn-admin btn-info" onclick="abrirModalGaleria()">➕ Adicionar Imagem</button>
                    </div>
                    ${galeria.length === 0 ? '<div class="empty-state">Nenhuma imagem na galeria. Adicione fotos dos seus bolos!</div>' : `
                        <div class="produtos-grid-admin">
                            ${galeria.map((url, idx) => `
                                <div class="produto-admin-card" style="text-align:center;">
                                    <img src="${url}" onerror="this.src='https://placehold.co/400x300'" style="height:180px;">
                                    <button class="btn-delete" style="width:100%; margin-top:10px;" onclick="removerImagemGaleria(${idx})">🗑️ Remover</button>
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>
            </div>
            
            <!-- Pedidos -->
            <div id="tab-pedidos" class="tab-content ${activeTab === 'pedidos' ? 'active' : ''}">
                <div class="admin-card">
                    <h2>📋 Gerenciar Pedidos</h2>
                    ${pedidos.length === 0 ? '<div class="empty-state">Nenhum pedido realizado ainda.</div>' : `
                        <div style="overflow-x:auto;">
                            <table>
                                <thead>
                                    <tr><th>ID</th><th>Cliente</th><th>Telefone</th><th>Total</th><th>Data</th><th>Status</th><th>Ações</th></tr>
                                </thead>
                                <tbody>
                                    ${pedidos.slice().reverse().map(ped => `
                                        <tr>
                                            <td>#${ped.id.toString().slice(-6)}</td>
                                            <td>${ped.cliente}</td>
                                            <td>${ped.telefone}</td>
                                            <td>R$ ${ped.total}</td>
                                            <td>${ped.dataPedido || 'N/A'}</td>
                                            <td>
                                                <select onchange="atualizarStatusPedido(${ped.id}, this.value)" class="status-badge ${statusClass[ped.status] || ''}" style="padding:6px;">
                                                    <option ${ped.status === 'Recebido' ? 'selected' : ''}>Recebido</option>
                                                    <option ${ped.status === 'Em Produção' ? 'selected' : ''}>Em Produção</option>
                                                    <option ${ped.status === 'Finalizado' ? 'selected' : ''}>Finalizado</option>
                                                    <option ${ped.status === 'Entregue' ? 'selected' : ''}>Entregue</option>
                                                </select>
                                            </td>
                                            <td><button class="btn-admin" style="padding:6px 12px;" onclick="alert('📋 DETALHES DO PEDIDO #${ped.id}\\n\\nCliente: ${ped.cliente}\\nTelefone: ${ped.telefone}\\nEndereço: ${ped.endereco}\\nData desejada: ${ped.data || 'N/A'}\\nObservações: ${ped.obs || 'Nenhuma'}\\n\\nItens:\\n${ped.itens?.map(i => `  - ${i.nome} x${i.quantidade} = R$ ${(i.preco * i.quantidade).toFixed(2)}`).join('\\n') || 'N/A'}')">👁️ Ver</button></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    `}
                </div>
            </div>
            
            <!-- Usuários -->
            <div id="tab-usuarios" class="tab-content ${activeTab === 'usuarios' ? 'active' : ''}">
                <div class="admin-card">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:10px;">
                        <h2>👥 Usuários do Sistema</h2>
                        <button class="btn-admin btn-success" onclick="abrirModalUsuario()">➕ Adicionar Usuário</button>
                    </div>
                    <div style="overflow-x:auto;">
                        <table>
                            <thead><tr><th>Nome</th><th>Login</th><th>Nível</th><th>Ações</th></tr></thead>
                            <tbody>
                                ${usuarios.map(u => `
                                    <tr>
                                        <td>${u.nome}</td>
                                        <td>${u.login}</td>
                                        <td>${u.nivel || 'admin'}</td>
                                        <td><button class="btn-delete" style="padding:6px 12px;" onclick="removerUsuario('${u.login}')" ${u.login === 'admin' ? 'disabled' : ''}>🗑️ Remover</button></td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            
            <!-- Configurações -->
            <div id="tab-config" class="tab-content ${activeTab === 'config' ? 'active' : ''}">
                <div class="admin-card">
                    <h2>⚙️ Configurações da Loja</h2>
                    <div class="form-group">
                        <label>💳 Chave PIX</label>
                        <input type="text" id="pixKey" value="${configs.pixKey || ''}" class="form-input">
                    </div>
                    <div class="form-group">
                        <label>📱 WhatsApp (com código do país)</label>
                        <input type="text" id="whatsapp" value="${configs.whatsapp || ''}" class="form-input" placeholder="5532991198222">
                    </div>
                    <div class="form-group">
                        <label>📸 Instagram URL</label>
                        <input type="text" id="instagram" value="${configs.instagram || ''}" class="form-input">
                    </div>
                    <div class="form-group">
                        <label>📍 Endereço completo</label>
                        <input type="text" id="endereco" value="${configs.endereco || ''}" class="form-input">
                    </div>
                    <button class="btn-admin" onclick="configs.pixKey = document.getElementById('pixKey').value; configs.whatsapp = document.getElementById('whatsapp').value; configs.instagram = document.getElementById('instagram').value; configs.endereco = document.getElementById('endereco').value; salvarTudo();">💾 Salvar Configurações</button>
                </div>
            </div>
        </div>
    `;
}

function mudarTab(tab) {
    activeTab = tab;
    renderizarAdmin();
}

// Tornar funções globais
window.fazerLogin = fazerLogin;
window.logout = logout;
window.abrirModalProduto = abrirModalProduto;
window.abrirModalPromocao = abrirModalPromocao;
window.abrirModalGaleria = abrirModalGaleria;
window.abrirModalUsuario = abrirModalUsuario;
window.fecharModal = fecharModal;
window.salvarProduto = salvarProduto;
window.criarPromocao = criarPromocao;
window.adicionarImagemGaleria = adicionarImagemGaleria;
window.criarUsuario = criarUsuario;
window.excluirProduto = excluirProduto;
window.toggleDestaque = toggleDestaque;
window.removerPromocao = removerPromocao;
window.removerImagemGaleria = removerImagemGaleria;
window.removerUsuario = removerUsuario;
window.atualizarStatusPedido = atualizarStatusPedido;
window.salvarTudo = salvarTudo;
window.mudarTab = mudarTab;

// Inicializar
carregarDados();
renderizarAdmin();