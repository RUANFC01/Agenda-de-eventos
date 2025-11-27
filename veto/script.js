let eventos = JSON.parse(localStorage.getItem("eventos")) || [];

function salvar() {
    localStorage.setItem("eventos", JSON.stringify(eventos));
}

function adicionar() {
    const titulo = document.getElementById("titulo").value;
    const dataHora = document.getElementById("dataHora").value;

    if (!titulo || !dataHora) {
        alert("Preencha todos os campos!");
        return;
    }

    eventos.push({ titulo, dataHora });
    salvar();
    mostrar();
}

function mostrar() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    const agora = new Date();
    agora.setHours(0,0,0,0); // Ignorar hora

    eventos
        .sort((a, b) => new Date(a.dataHora) - new Date(b.dataHora))
        .forEach((ev, index) => {

            const dataEvento = new Date(ev.dataHora);
            dataEvento.setHours(0,0,0,0);

            const diffDias = (dataEvento - agora) / (1000 * 60 * 60 * 24);

            const faltandoUmDia = diffDias <= 1 && diffDias > 0;
            const faltandoDoisDias = diffDias <= 2 && diffDias > 1;

            let mensagem = "";
            if (faltandoUmDia) {
                mensagem = "<span class='msg-proximo'>⏰ Falta 1 dia!</span>";
            } 
            else if (faltandoDoisDias) {
                mensagem = "<span class='msg-quase'>⚠ Faltam 2 dias!</span>";
            }

            lista.innerHTML += `
                <div class="evento 
                    ${faltandoUmDia ? 'proximo' : ''} 
                    ${faltandoDoisDias ? 'quase' : ''}">
                    
                    <b>${ev.titulo}</b><br>
                    ${dataEvento.toLocaleDateString()} <br>
                    ${mensagem}
                    <button onclick="remover(${index})">Excluir</button>
                </div>
            `;
        });
}

function remover(i) {
    eventos.splice(i, 1);
    salvar();
    mostrar();
}

mostrar();
