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
// 1.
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


function enviarPush(tipo) {
    if (Notification.permission !== "granted") {
        alert("Por favor, ative as notificações primeiro.");
        return;
    }

  
    const mascotImg = document.getElementById('main-mascot').src;
    
   
    let nomeMascote = document.getElementById('mascot-name').value;
    if (nomeMascote.trim() === "") {
        nomeMascote = "Seu Mascote";
    }
    
    let titulo = "";
    let mensagem = "";
    let icone = mascotImg;
    let textoDoLog = ""; 

  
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

  
    const notification = new Notification(titulo, {
        body: mensagem,
        icon: icone
    });

    notification.onclick = function() {
        window.focus();
        this.close();
    };

  
    
  
    const logList = document.getElementById('log-list');
    
   
    const agora = new Date();
    const horaFormatada = agora.getHours().toString().padStart(2, '0') + ':' + agora.getMinutes().toString().padStart(2, '0');
    
   
    const novoItem = document.createElement('li');
   
    novoItem.className = 'py-1 border-bottom text-success fw-bold'; 
    novoItem.innerHTML = `<strong>Hoje ${horaFormatada}:</strong> ${textoDoLog}`;
    
   
    logList.insertBefore(novoItem, logList.firstChild);

    if (logList.children.length > 5) {
        logList.removeChild(logList.lastChild);
    }
}