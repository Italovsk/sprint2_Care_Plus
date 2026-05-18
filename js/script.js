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