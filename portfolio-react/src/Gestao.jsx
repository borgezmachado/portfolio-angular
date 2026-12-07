import { useState, useEffect } from 'react';

// Troque pela URL pública da sua API no Codespaces (ou mantenha localhost para testes locais)
const API_URL = 'http://localhost:3000';

function Gestao() {
  // Controle de acesso simples
  const [autenticado, setAutenticado] = useState(false);
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const [erroLogin, setErroLogin] = useState('');

  // Controle de abas ('projetos' ou 'tecnologias')
  const [abaAtiva, setAbaAtiva] = useState('projetos');

  // Estados de listagem e feedback
  const [projetos, setProjetos] = useState([]);
  const [tecnologias, setTecnologias] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState('');

  // Estados do formulário de Novo Projeto
  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');
  const [repoUrl, setRepoUrl] = useState('');

  // Estados do formulário de Nova Tecnologia
  const [nomeTech, setNomeTech] = useState('');
  const [categoriaTech, setCategoriaTech] = useState('Front-end');

  // Carrega dados da API após o login
  useEffect(() => {
    if (autenticado) {
      carregarDados();
    }
  }, [autenticado]);

  const carregarDados = async () => {
    setCarregando(true);
    setMensagem('');
    try {
      const [resProj, resTech] = await Promise.all([
        fetch(`${API_URL}/projetos`),
        fetch(`${API_URL}/tecnologias`)
      ]);

      if (resProj.ok) setProjetos(await resProj.json());
      if (resTech.ok) setTecnologias(await resTech.json());
    } catch (error) {
      setMensagem('⚠️ Não foi possível conectar à API. Verifique se o Codespace e a porta estão públicos.');
    } finally {
      setCarregando(false);
    }
  };

  // Simulação/Validação de Login (pode ser conectada à sua rota /login do Node)
  const handleLogin = (e) => {
    e.preventDefault();
    if (usuario === 'admin' && senha === '1234') {
      setAutenticado(true);
      setErroLogin('');
    } else {
      setErroLogin('Usuário ou senha inválidos. (Padrão: admin / 1234)');
    }
  };

  // Adicionar Projeto
  const handleAdicionarProjeto = async (e) => {
    e.preventDefault();
    if (!titulo.trim()) return;

    const novoProjeto = { titulo, descricao, link: repoUrl };

    try {
      const res = await fetch(`${API_URL}/projetos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novoProjeto),
      });

      if (res.ok) {
        setTitulo('');
        setDescricao('');
        setRepoUrl('');
        setMensagem('✅ Projeto adicionado com sucesso!');
        carregarDados();
      }
    } catch {
      // Fallback visual caso a API esteja offline
      setProjetos([...projetos, { id: Date.now(), ...novoProjeto }]);
      setTitulo('');
      setDescricao('');
      setRepoUrl('');
      setMensagem('ℹ️ Adicionado apenas localmente (API offline).');
    }
  };

  // Remover Projeto
  const handleRemoverProjeto = async (id) => {
    try {
      await fetch(`${API_URL}/projetos/${id}`, { method: 'DELETE' });
      setProjetos(projetos.filter((p) => p.id !== id));
      setMensagem('🗑️ Projeto removido.');
    } catch {
      setProjetos(projetos.filter((p) => p.id !== id));
    }
  };

  // Adicionar Tecnologia
  const handleAdicionarTech = async (e) => {
    e.preventDefault();
    if (!nomeTech.trim()) return;

    const novaTech = { nome: nomeTech, categoria: categoriaTech };

    try {
      const res = await fetch(`${API_URL}/tecnologias`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(novaTech),
      });

      if (res.ok) {
        setNomeTech('');
        setMensagem('✅ Tecnologia adicionada com sucesso!');
        carregarDados();
      }
    } catch {
      setTecnologias([...tecnologias, { id: Date.now(), ...novaTech }]);
      setNomeTech('');
      setMensagem('ℹ️ Adicionada apenas localmente (API offline).');
    }
  };

  // Remover Tecnologia
  const handleRemoverTech = async (id) => {
    try {
      await fetch(`${API_URL}/tecnologias/${id}`, { method: 'DELETE' });
      setTecnologias(tecnologias.filter((t) => t.id !== id));
      setMensagem('🗑️ Tecnologia removida.');
    } catch {
      setTecnologias(tecnologias.filter((t) => t.id !== id));
    }
  };

  // --- TELA DE LOGIN ---
  if (!autenticado) {
    return (
      <section className="gestao gestao-login">
        <h2>🔒 Área de Gestão</h2>
        <p>Acesso restrito para administração do portfólio.</p>

        <form onSubmit={handleLogin} className="form-gestao">
          <div>
            <label>Usuário:</label>
            <input
              type="text"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              placeholder="admin"
              required
            />
          </div>

          <div>
            <label>Senha:</label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              placeholder="••••"
              required
            />
          </div>

          {erroLogin && <p className="erro">{erroLogin}</p>}

          <button type="submit">Entrar</button>
        </form>
      </section>
    );
  }

  // --- PAINEL ADMINISTRATIVO ---
  return (
    <section className="gestao">
      <header className="gestao-header">
        <div>
          <h2>⚙️ Painel de Gestão</h2>
          <p>Gerencie os projetos e tecnologias exibidos no portfólio.</p>
        </div>
        <button onClick={() => setAutenticado(false)} className="btn-sair">
          Sair
        </button>
      </header>

      {mensagem && <div className="alerta-gestao">{mensagem}</div>}

      {/* Navegação por Abas */}
      <div className="gestao-tabs">
        <button
          className={abaAtiva === 'projetos' ? 'ativo' : ''}
          onClick={() => setAbaAtiva('projetos')}
        >
          📁 Projetos ({projetos.length})
        </button>
        <button
          className={abaAtiva === 'tecnologias' ? 'ativo' : ''}
          onClick={() => setAbaAtiva('tecnologias')}
        >
          💻 Tecnologias ({tecnologias.length})
        </button>
      </div>

      {carregando ? (
        <p>Carregando dados da API...</p>
      ) : abaAtiva === 'projetos' ? (
        /* ABA DE PROJETOS */
        <div className="gestao-conteudo">
          <form onSubmit={handleAdicionarProjeto} className="form-gestao">
            <h3>Novo Projeto</h3>
            <input
              type="text"
              placeholder="Título do projeto"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
            />
            <textarea
              placeholder="Descrição breve do projeto"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              rows={3}
              required
            />
            <input
              type="url"
              placeholder="Link do repositório (https://github.com/...)"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
            />
            <button type="submit">+ Adicionar Projeto</button>
          </form>

          <div className="lista-gestao">
            <h3>Projetos Cadastrados</h3>
            {projetos.length === 0 ? (
              <p>Nenhum projeto cadastrado no momento.</p>
            ) : (
              <ul>
                {projetos.map((proj) => (
                  <li key={proj.id}>
                    <div>
                      <strong>{proj.titulo}</strong>
                      <p>{proj.descricao}</p>
                    </div>
                    <button
                      onClick={() => handleRemoverProjeto(proj.id)}
                      className="btn-excluir"
                    >
                      Excluir
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : (
        /* ABA DE TECNOLOGIAS */
        <div className="gestao-conteudo">
          <form onSubmit={handleAdicionarTech} className="form-gestao">
            <h3>Nova Tecnologia</h3>
            <input
              type="text"
              placeholder="Nome (ex: React, Node.js, MariaDB)"
              value={nomeTech}
              onChange={(e) => setNomeTech(e.target.value)}
              required
            />
            <select
              value={categoriaTech}
              onChange={(e) => setCategoriaTech(e.target.value)}
            >
              <option value="Front-end">Front-end</option>
              <option value="Back-end">Back-end</option>
              <option value="Banco de Dados">Banco de Dados</option>
              <option value="Ferramentas">Ferramentas</option>
            </select>
            <button type="submit">+ Adicionar Tecnologia</button>
          </form>

          <div className="lista-gestao">
            <h3>Tecnologias Cadastradas</h3>
            {tecnologias.length === 0 ? (
              <p>Nenhuma tecnologia cadastrada no momento.</p>
            ) : (
              <ul>
                {tecnologias.map((tech) => (
                  <li key={tech.id}>
                    <div>
                      <strong>{tech.nome}</strong> — <span>{tech.categoria}</span>
                    </div>
                    <button
                      onClick={() => handleRemoverTech(tech.id)}
                      className="btn-excluir"
                    >
                      Excluir
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export default Gestao;