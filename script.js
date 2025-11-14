// ---------------------------
// Atividade 1
// ---------------------------
// Cadastrar estudantes até digitar "PARE"
// Depois mostrar quantos foram cadastrados e a lista
function atividade1() {
    let estudantes = [];
    
    while (true) {
        let nome = prompt("Digite o nome do estudante (ou 'PARE' para encerrar):");

        if (!nome) continue; // caso pressione OK vazio

        if (nome.toUpperCase() === "PARE") {
            alert("Quantidade de estudantes: " + estudantes.length +
                  "\nLista: " + estudantes.join(", "));
            break;
        }

        estudantes.push(nome);
    }
}



// ---------------------------
// Atividade 2
// ---------------------------
// Verifica se o planeta digitado está no array
function atividade2() {
    let planetas = ["Terra", "Marte", "Plutão", "Vênus", "Júpiter", "Saturno"];
    
    let planetaUsuario = prompt("Digite o nome de um planeta:");

    if (!planetaUsuario) {
        alert("Digite algo!");
        return;
    }

    if (planetas.includes(planetaUsuario)) {
        alert("O planeta " + planetaUsuario + " está na lista!");
    } else {
        alert("Planeta NÃO encontrado.");
    }
}



// ---------------------------
// Atividade 3
// ---------------------------
// Lista de compras com frutas que devem ser removidas
function atividade3() {
    let frutas = ["Maçã", "Banana", "Pera", "Uva", "Manga"];
    
    alert("Lista de compras inicial: " + frutas.join(", "));
    
    while (frutas.length > 0) {
        let fruta = prompt("Digite uma fruta para remover:\nLista atual: " + frutas.join(", "));

        if (!fruta) continue;

        let index = frutas.indexOf(fruta);

        if (index !== -1) {
            frutas.splice(index, 1);
            alert("Fruta removida! Lista atual: " + frutas.join(", "));
        } else {
            alert("Fruta indisponível no nosso mercado!");
        }
    }

    alert("Lista de compras finalizada!");
}
