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