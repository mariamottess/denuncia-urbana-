// ==== LISTA DE BAIRROS DE FLORIANÓPOLIS ====

const bairrosFlorianopolis = [
    "Abraão", "Agronômica", "Armação", "Balneário", "Barra da Lagoa",
    "Cacupé", "Cachoeira do Bom Jesus", "Campeche", "Canasvieiras",
    "Canto da Lagoa", "Capoeiras", "Carianos", "Centro", "Cidade Universitária Pedra Branca",
    "Coqueiros", "Costa da Lagoa", "Costeira do Pirajubaé", "Estreito",
    "Ingleses do Rio Vermelho", "Itacorubi", "Jardim Atlântico",
    "João Paulo", "Jurerê", "Jurerê Internacional", "Lagoa da Conceição",
    "Monte Cristo", "Morro das Pedras", "Pantanal", "Pântano do Sul",
    "Ratones", "Ribeirão da Ilha", "Rio Tavares", "Saco dos Limões",
    "Sambaqui", "Santinho", "Santo Antônio de Lisboa", "Tapera",
    "Trindade", "Vargem do Bom Jesus", "Vargem Grande", "Vargem Pequena"
];


// ==== AUTOCOMPLETE DO CAMPO LOCAL ====

document.addEventListener("DOMContentLoaded", () => {

    const inputLocal = document.getElementById("local");
    const sugestoesBox = document.getElementById("sugestoes-bairros");

    if (inputLocal) {
        inputLocal.addEventListener("input", () => {
            const valor = inputLocal.value.toLowerCase();
            sugestoesBox.innerHTML = "";

            if (valor.length > 1) {
                const filtrados = bairrosFlorianopolis.filter(b =>
                    b.toLowerCase().includes(valor)
                );

                filtrados.forEach(bairro => {
                    const div = document.createElement("div");
                    div.classList.add("item-sugestao");
                    div.textContent = bairro;

                    div.onclick = () => {
                        inputLocal.value = bairro;
                        sugestoesBox.innerHTML = "";
                    };

                    sugestoesBox.appendChild(div);
                });
            }
        });
    }
});


document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("formDenuncia");

    // SALVAR DENÚNCIA
    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();

            let denuncia = {
                titulo: document.getElementById("titulo").value,
                descricao: document.getElementById("descricao").value,
                local: document.getElementById("local").value,
                categoria: document.getElementById("categoria").value,
                status: "Pendente",
                data: new Date().toLocaleDateString()
            };

            let lista = JSON.parse(localStorage.getItem("denuncias")) || [];
            lista.push(denuncia);
            localStorage.setItem("denuncias", JSON.stringify(lista));

            document.getElementById("msg").innerText =
                "Denúncia registrada com sucesso!";

            form.reset();
        });
    }

    // LISTAR DENÚNCIAS
    const listaEl = document.getElementById("listaDenuncias");

    if (listaEl) {
        let lista = JSON.parse(localStorage.getItem("denuncias")) || [];

        function exibirLista(dados) {
            listaEl.innerHTML = "";
            dados.forEach(item => {
                let li = document.createElement("li");
                li.innerHTML = `
                    <strong>${item.titulo}</strong><br>
                    ${item.descricao}<br><br>
                    <em>Local:</em> ${item.local} <br>
                    <em>Categoria:</em> ${item.categoria} <br>
                    <em>Status:</em> <span class="status ${item.status.toLowerCase()}">${item.status}</span> <br>
                    <em>Data:</em> ${item.data}
                `;
                listaEl.appendChild(li);
            });
        }

        exibirLista(lista);

        // FILTRAR
        document.getElementById("filtroCategoria").addEventListener("change", filtrar);
        document.getElementById("filtroStatus").addEventListener("change", filtrar);

        function filtrar() {
            let filtroCategoria = document.getElementById("filtroCategoria").value;
            let filtroStatus = document.getElementById("filtroStatus").value;

            let filtrado = lista.filter(item => {
                return (filtroCategoria === "" || item.categoria === filtroCategoria) &&
                       (filtroStatus === "" || item.status === filtroStatus);
            });

            exibirLista(filtrado);
        }
    }

});
