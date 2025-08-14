const nome_time = prompt("Digite o nome do seu time:\n Opções:\n  - Flamengo;\n  - Vasco;\n  - Fluminense;\n  - Botafogo;\n  - Corinthias;\n  - Outros.");
                
        switch (nome_time) {
            case "Flamengo":
                alert("Parabéns, você torce para um time campeão!");
                break;
            case "Vasco":
                alert("Força, um dia melhora!");
                break;
            case "Fluminense":
                alert("Tricolor das Laranjeiras, boa sorte!");
                break;
            case "Botafogo":
                alert("Fogão, líder eterno do primeiro turno!");
                break;
            case "Corinthias":
                alert("Perdia desde a época da Biblia, Corinthias 1 Versículo 2!");
                break;
            default:
                alert("Time não reconhecido, mas boa sorte!");
                break;
        }