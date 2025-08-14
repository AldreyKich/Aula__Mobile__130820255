for (let i = 0; i < 999; i++) { 
    let nome_time = prompt("Digite o nome do seu time:\nOpções:\n  - Flamengo;\n  - Outros.");

    if (nome_time === "Flamengo") {
        alert("Parabéns, você torce para um time campeão!");
        break; 
    } else {
        alert("Continue tentando!");
    }
}