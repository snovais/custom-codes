// 1. Array de objetos representando os registros do seu SQL Server
const exemplosIniciais = [
    {
        id: 1,
        materia: "Logica",
        titulo: "Estrutura While",
        codigo: "let i = 0;\nwhile (i < 10) {\n  console.log(i);\n  i++;\n}"
    },
    // ... outros objetos
];

// 2. Função que gera o HTML dinamicamente
function renderizar(dados) {
    const container = document.getElementById('app'); // Seleciona onde o conteúdo vai aparecer
    
    // Transforma os dados em HTML e "injeta" na página
    container.innerHTML = dados.map(item => `
        <article class="card">
            <span class="tag">${item.materia}</span>
            <h2>${item.titulo}</h2>
            <pre><code>${item.codigo}</code></pre>
            <button onclick="copiar('${item.id}')">Copiar Código</button>
        </article>
    `).join(''); // O .join('') remove as vírgulas que o map cria por padrão
}

// 3. Lógica de filtro da SPA
function filtrar(materia) {
    if (materia === 'Tudo') {
        renderizar(exemplosIniciais);
    } else {
        // Cria uma sublista apenas com a matéria clicada
        const filtrados = exemplosIniciais.filter(item => item.materia === materia);
        renderizar(filtrados);
    }
}

// 4. Função para facilitar a vida do aluno
function copiar(id) {
    // Busca o objeto correto pelo ID
    const item = exemplosIniciais.find(i => i.id == id);
    // Copia o conteúdo da propriedade 'codigo'
    navigator.clipboard.writeText(item.codigo);
    alert('Código copiado!');
}

// 5. Execução inicial: assim que o site abre, ele mostra tudo
renderizar(exemplosIniciais);
