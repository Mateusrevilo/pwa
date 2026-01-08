// Variável global para armazenar o evento beforeinstallprompt
let deferredPrompt;

// Registrar Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js', { scope: './' })
      .then((registration) => {
        console.log('Service Worker registrado com sucesso:', registration.scope);
      })
      .catch((error) => {
        console.log('Falha ao registrar Service Worker:', error);
      });
  });
}

// Evento beforeinstallprompt para instalação
window.addEventListener('beforeinstallprompt', (e) => {
  // Prevenir o prompt automático
  e.preventDefault();
  // Armazenar o evento para uso posterior
  deferredPrompt = e;
  // Mostrar o botão de instalação
  const installBtn = document.getElementById('installBtn');
  if (installBtn) {
    installBtn.style.display = 'block';
  }
});

// Função para instalar o PWA
function installPWA() {
  if (deferredPrompt) {
    // Mostrar o prompt de instalação
    deferredPrompt.prompt();
    
    // Aguardar a resposta do usuário
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('Usuário aceitou a instalação');
      } else {
        console.log('Usuário rejeitou a instalação');
      }
      // Limpar o prompt
      deferredPrompt = null;
      // Esconder o botão
      const installBtn = document.getElementById('installBtn');
      if (installBtn) {
        installBtn.style.display = 'none';
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('.form');
    const registrados = document.getElementById('listas'); 
    const btnEnviar = document.getElementById('enviar');
    const installBtn = document.getElementById('installBtn');

    // Event listener para o botão de instalação
    if (installBtn) {
        installBtn.addEventListener('click', installPWA);
    }

    // Função para deletar registro
    function deletarRegistro(li, index) {
        li.remove();
        // Remover do localStorage
        let save = JSON.parse(localStorage.getItem('save')) || [];
        save.splice(index, 1);
        localStorage.setItem('save', JSON.stringify(save));
    }

    function criarRegistro(e) {
        e.preventDefault(); 
        
        // Capturar valores no momento do envio
        const titulo = document.getElementById("title").value;
        const descricao = document.getElementById("description").value;
        const data = document.getElementById("date").value; 
        const notas = document.getElementById('anotacao').value;

        const registro = {
            titulo: titulo,
            descricao: descricao,
            data: data,
            notas: notas
        };

        // Carregar registros existentes do localStorage
        let save = JSON.parse(localStorage.getItem('save')) || [];
        save.push(registro); // Adicionar novo registro
        localStorage.setItem('save', JSON.stringify(save));

        // Criar elemento li
        const li = document.createElement('li');
        const index = save.length - 1;
        li.innerHTML = `<div class="li">
            <H3>${registro.titulo}</H3> 
            <p><strong>Data:</strong> ${registro.data}</p>
            <p><strong>Descrição:</strong> ${registro.descricao}</p>
            <p><strong>Anotações:</strong> ${registro.notas}</p>
            <button class="btn-deletar">X</button>
        </div>`;

        // Adicionar evento de deletar
        const btnDeletar = li.querySelector('.btn-deletar');
        btnDeletar.addEventListener('click', () => deletarRegistro(li, index));

        // Adicionar ao DOM
        registrados.appendChild(li);

        // Limpar formulário
        form.reset();
    }

    // Event listener para o formulário
    btnEnviar.addEventListener('click', criarRegistro);
    
    // Carregar registros salvos ao iniciar
    const registrosSalvos = JSON.parse(localStorage.getItem('save')) || [];
    registrosSalvos.forEach((registro, index) => {
        const li = document.createElement('li');
        li.innerHTML = `<div class="li">
            <H3>${registro.titulo}</H3> 
            <p><strong>Data:</strong> ${registro.data}</p>
            <p><strong>Descrição:</strong> ${registro.descricao}</p>
            <p><strong>Anotações:</strong> ${registro.notas}</p>
            <button class="btn-deletar">X</button>
        </div>`;
        const btnDeletar = li.querySelector('.btn-deletar');
        btnDeletar.addEventListener('click', () => deletarRegistro(li, index));
        registrados.appendChild(li);
    });
});
