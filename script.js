const botao = document.getElementById("btnRecomendar");
const resultados = document.getElementById("resultados");

const presentes = [
{
    nome: "Caneca personalizada",
    descricao: "Uma caneca especial para presentear alguém querido e tornar o dia mais especial.",
    imagem: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d",
    publico: ["mae", "pai", "amigo", "familia"],
    preco: 35,
    ocasioes: ["aniversario", "natal", "surpresa", "dia-maes", "dia-pais", "formatura", "dia-namorados", "amigo-secreto", "cha-bebe", "casamento"]
},
 {
    nome: "Kit de chocolates",
    descricao: "Uma seleção deliciosa de chocolates para adoçar o dia de alguém especial.",
    imagem: "https://images.unsplash.com/photo-1549007994-cb92caebd54b",
    publico: ["mae", "pai", "amigo", "namorado"],
    preco: 45,
    ocasioes: ["aniversario", "natal", "dia-especial", "surpresa", "dia-maes", "dia-pais", "dia-namorados", "amigo-secreto", "casamento"]
},
{
    nome: "Perfume",
    descricao: "Uma fragrância especial para presentear e marcar momentos inesquecíveis.",
    imagem: "https://images.unsplash.com/photo-1594035910387-fea47794261f",
    publico: ["mae", "pai", "namorado"],
    preco: 120,
 ocasioes: ["aniversario", "natal", "dia-especial", "dia-maes", "dia-pais", "dia-namorados", "formatura", "casamento"]
},
{
    nome: "Livro especial",
    descricao: "Um livro escolhido com carinho para proporcionar momentos de leitura e inspiração.",
    imagem: "https://images.unsplash.com/photo-1544947950-fa07a98d237f",
    publico: ["mae", "pai", "amigo", "namorado"],
    preco: 60,
ocasioes: ["aniversario", "natal", "surpresa", "dia-maes", "dia-pais", "formatura", "amigo-secreto", "dia-namorados"]
},
{
    nome: "Pelúcia",
    descricao: "Uma pelúcia fofinha e especial para demonstrar carinho e tornar o presente ainda mais inesquecível.",
    imagem: "https://images.unsplash.com/photo-1559454403-b8fb88521f11",
    publico: ["namorado", "crianca"],
    preco: 55,
ocasioes: ["aniversario", "natal", "surpresa", "dia-especial", "dia-namorados", "cha-bebe"]
},
 {
    nome: "Jogo de tabuleiro",
    descricao: "Uma opção divertida para reunir amigos e familiares e criar momentos de diversão.",
    imagem: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09",
    publico: ["amigo", "crianca", "familia"],
    preco: 100,
   ocasioes: ["aniversario", "natal", "surpresa", "dia-especial", "dia-criancas", "amigo-secreto", "cha-bebe"]
},
  {
    nome: "Relógio",
    descricao: "Um acessório elegante e funcional para marcar momentos especiais e surpreender alguém querido.",
    imagem: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    publico: ["pai", "mae", "namorado", "amigo"],
    preco: 180,
  ocasioes: ["aniversario", "natal", "dia-especial", "dia-maes", "dia-pais", "formatura", "dia-namorados", "amigo-secreto", "casamento"]
},
{
    nome: "Álbum de fotos",
    descricao: "Um álbum para guardar fotografias, recordar momentos especiais e eternizar boas lembranças.",
    imagem: "https://images.unsplash.com/photo-1517842645767-c639042777db",
    publico: ["mae", "pai", "amigo", "namorado"],
    preco: 80,
    ocasioes: ["aniversario", "natal", "dia-especial", "surpresa", "dia-maes", "dia-pais", "formatura", "dia-namorados", "casamento"]
},
 {
    nome: "Kit de desenho",
    descricao: "Um conjunto criativo para soltar a imaginação e transformar ideias em desenhos.",
    imagem: "https://images.unsplash.com/photo-1513364776144-60967b0f800f",
    publico: ["crianca", "amigo"],
    preco: 90,
  ocasioes: ["aniversario", "natal", "surpresa", "formatura", "amigo-secreto", "dia-criancas", "cha-bebe"]
},
{
    nome: "Caixa de café da manhã",
    descricao: "Uma caixa preparada com delícias para começar o dia de uma pessoa especial com carinho.",
    imagem: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    publico: ["mae", "pai", "namorado"],
    preco: 150,
    ocasioes: ["aniversario", "natal", "dia-especial", "surpresa", "dia-maes", "dia-pais", "dia-namorados", "amigo-secreto", "formatura", "casamento"]
},
];
botao.addEventListener("click", function () {
    const destinatario = document.getElementById("destinatario").value;
    const ocasiao = document.getElementById("ocasiao").value;
    const orcamento = Number(document.getElementById("orcamento").value);

    if (!destinatario || !ocasiao || !orcamento) {
        resultados.innerHTML = "<p>Preencha todas as opções antes de continuar.</p>";
        return;
    }

    const sugestoes = presentes
        .filter(presente =>
            presente.publico.includes(destinatario) &&
            presente.ocasioes.includes(ocasiao) &&
            presente.preco <= orcamento
        )
        .slice(0, 3);

   if (sugestoes.length === 0) {
    resultados.innerHTML = "<p>Não encontramos sugestões para essas escolhas. Tente aumentar o orçamento!</p>";
    return;
}

resultados.innerHTML = `
    <h3>Ideias de presentes para você!</h3>

    ${sugestoes.map(presente => `
        <div class="presente">

            <div class="imagem-presente">
                ${presente.imagem
                    ? `<img src="${presente.imagem}" alt="${presente.nome}" onerror="this.style.display='none'; this.parentElement.innerHTML='🎁';">`
                    : "🎁"
                }
            </div>

            <h4>${presente.nome}</h4>

            <p>Preço estimado: R$ ${presente.preco.toFixed(2).replace(".", ",")}</p>

            <button class="botao-detalhes"
            onclick="mostrarDetalhes('${presente.nome}', ${presente.preco}, '${presente.descricao}')">
                Ver detalhes
            </button>

        </div>
    `).join("")}

    <p class="aviso">Os preços são estimativas e podem variar conforme a loja.</p>
`;
});
function mostrarDetalhes(nome, preco, descricao) {
    document.getElementById("modalNome").textContent = nome;

    document.getElementById("modalPreco").textContent =
        "Preço estimado: R$ " + preco.toFixed(2).replace(".", ",");

    document.getElementById("modalDescricao").textContent = descricao;
    const botaoComprar = document.getElementById("modalComprar");
 botaoComprar.href = "https://www.google.com/search?tbm=shop&q=" + encodeURIComponent(nome);

    document.getElementById("modalDetalhes").style.display = "flex";
}

function fecharDetalhes() {
    document.getElementById("modalDetalhes").style.display = "none";
}