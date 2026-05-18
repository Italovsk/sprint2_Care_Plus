document.addEventListener('DOMContentLoaded', function() {
    
    // Alerta de Agendamento (Critério de Interatividade)
    const btnAgendar = document.getElementById('btnAgendar');
    if (btnAgendar) {
        btnAgendar.addEventListener('click', function() {
            alert("Agendamento pré-solicitado! Verifique seu WhatsApp para a confirmação do Dr. Blu.");
        });
    }

    // Simulação de Login
    const formLogin = document.getElementById('formLogin');
    if (formLogin) {
        formLogin.addEventListener('submit', function(e) {
            e.preventDefault();
            alert("Login realizado com sucesso! Bem-vindo à área do paciente.");
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
  
    const skinItems = document.querySelectorAll('.skin-item');
  
    const mainMascot = document.getElementById('main-mascot');

  
    skinItems.forEach(function(item) {
        item.addEventListener('click', function() {
            
           
            skinItems.forEach(function(el) {
                el.classList.remove('active');
            });

           
            this.classList.add('active');

           
            const novaImagem = this.querySelector('img').getAttribute('src');

           
            mainMascot.setAttribute('src', novaImagem);
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const skinItems = document.querySelectorAll('.skin-item');
    const mainMascot = document.getElementById('main-mascot');

  
    const skinSalva = localStorage.getItem('mascoteSkin');
    if (skinSalva) {
        mainMascot.setAttribute('src', skinSalva);
        
    }

    skinItems.forEach(function(item) {
        item.addEventListener('click', function() {
            skinItems.forEach(el => el.classList.remove('active'));
            this.classList.add('active');
            
            const novaImagem = this.querySelector('img').getAttribute('src');
            mainMascot.setAttribute('src', novaImagem);

        
            localStorage.setItem('mascoteSkin', novaImagem);
        });
    });
});
// 1. Função para pedir permissão ao usuário
function solicitarPermissao() {
    if (!("Notification" in window)) {
        alert("Este navegador não suporta notificações de desktop.");
        return;
    }

    Notification.requestPermission().then(permission => {
        if (permission === "granted") {
            alert("Notificações ativadas com sucesso!");
        }
    });
}

// Função principal para enviar o Push e atualizar o Log
function enviarPush(tipo) {
    if (Notification.permission !== "granted") {
        alert("Por favor, ative as notificações primeiro.");
        return;
    }

    // Busca o mascote atual
    const mascotImg = document.getElementById('main-mascot').src;
    
    // Pega o nome que o usuário digitou (se estiver vazio, usa "Mascote")
    let nomeMascote = document.getElementById('mascot-name').value;
    if (nomeMascote.trim() === "") {
        nomeMascote = "Seu Mascote";
    }
    
    let titulo = "";
    let mensagem = "";
    let icone = mascotImg;
    let textoDoLog = ""; // Variável para o log

    // Define o conteúdo baseado no tipo
    switch(tipo) {
        case 'consulta':
            titulo = "Care Plus: Lembrete de Consulta";
            mensagem = "Sua consulta com o Dr. Silva é em 1 hora. Não se atrase!";
            textoDoLog = `${nomeMascote} enviou um lembrete de consulta.`;
            break;
        case 'transito':
            titulo = "Alerta de Trânsito";
            mensagem = "Trânsito pesado na Av. Paulista. Sugerimos sair 15 min antes.";
            textoDoLog = `${nomeMascote} alertou sobre o trânsito da região.`;
            break;
        case 'tempo':
            titulo = "Previsão do Tempo";
            mensagem = "Possibilidade de chuva à tarde. Leve seu guarda-chuva!";
            textoDoLog = `${nomeMascote} verificou a previsão do tempo.`;
            break;
    }

    // Dispara a Notificação do Navegador
    const notification = new Notification(titulo, {
        body: mensagem,
        icon: icone
    });

    notification.onclick = function() {
        window.focus();
        this.close();
    };

    // --- NOVA LÓGICA: ATUALIZAR O LOG DE ATIVIDADES ---
    
    // Pega a lista do HTML
    const logList = document.getElementById('log-list');
    
    // Pega a hora e minuto exatos do clique
    const agora = new Date();
    const horaFormatada = agora.getHours().toString().padStart(2, '0') + ':' + agora.getMinutes().toString().padStart(2, '0');
    
    // Cria um novo item de lista (<li>)
    const novoItem = document.createElement('li');
    // Adiciona as classes do Bootstrap e uma cor verde/sucesso para dar destaque visual ao que é novo
    novoItem.className = 'py-1 border-bottom text-success fw-bold'; 
    novoItem.innerHTML = `<strong>Hoje ${horaFormatada}:</strong> ${textoDoLog}`;
    
    // Insere o novo item no TOPO da lista
    logList.insertBefore(novoItem, logList.firstChild);

    // Opcional: Para a lista não ficar gigante, remove o último item se passar de 5 atividades
    if (logList.children.length > 5) {
        logList.removeChild(logList.lastChild);
    }
}