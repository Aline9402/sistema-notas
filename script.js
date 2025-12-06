// Array de objetos com nome e nota dos alunos
const alunos = [
    { nome: "Ana Silva", nota: 8.5 },
    { nome: "Bruno Costa", nota: 5.2 },
    { nome: "Carla Souza", nota: 7.0 },
    { nome: "Daniel Oliveira", nota: 4.8 },
    { nome: "Eduarda Santos", nota: 9.3 },
    { nome: "Felipe Lima", nota: 6.0 },
    { nome: "Gabriela Rocha", nota: 5.9 },
    { nome: "Henrique Alves", nota: 7.5 }
];

// Função que retorna apenas alunos com nota >= 6 (usando ES6+)
const alunosAprovados = (listaAlunos) => {
    return listaAlunos.filter(aluno => aluno.nota >= 6);
};

// Função para renderizar lista de alunos
const renderizarAlunos = (listaAlunos, elementoId, mostrarStatus = true) => {
    const elemento = document.getElementById(elementoId);
    
    if (listaAlunos.length === 0) {
        elemento.innerHTML = '<div class="empty-message">Nenhum aluno encontrado</div>';
        return;
    }

    elemento.innerHTML = listaAlunos.map(aluno => {
        const aprovado = aluno.nota >= 6;
        const classeNota = mostrarStatus ? (aprovado ? 'nota-aprovado' : 'nota-reprovado') : 'nota-aprovado';
        
        return `
            <div class="aluno-item">
                <span class="aluno-nome">${aluno.nome}</span>
                <span class="aluno-nota ${classeNota}">${aluno.nota.toFixed(1)}</span>
            </div>
        `;
    }).join('');
};

// Executar o código
const aprovados = alunosAprovados(alunos);

// Renderizar as listas
renderizarAlunos(alunos, 'todosAlunos', true);
renderizarAlunos(aprovados, 'alunosAprovados', false);

// Mostrar totais
document.getElementById('totalAlunos').textContent = `Total: ${alunos.length} alunos`;
document.getElementById('totalAprovados').textContent = `Total: ${aprovados.length} aprovados`;

// Exibir no console também (como pedido no exercício)
console.log("=== EXERCÍCIO MÓDULO 25 - ES6+ ===");
console.log("\nTodos os alunos:");
console.log(alunos);
console.log("\nAlunos aprovados (nota >= 6):");
console.log(aprovados);