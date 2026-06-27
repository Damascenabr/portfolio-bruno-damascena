// ===== Menu responsivo (abre/fecha em telas pequenas) =====
const botaoMenu = document.getElementById('menuToggle');
const menu = document.getElementById('menuPrincipal');

botaoMenu.addEventListener('click', () => {
  menu.classList.toggle('aberto');
});

// Fecha o menu mobile automaticamente ao clicar em um link de navegação
document.querySelectorAll('.link-menu').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('aberto');
  });
});

// ===== Alternância de tema claro/escuro =====
const botaoTema = document.getElementById('alternarTema');
const TEMA_ARMAZENADO = 'tema-portfolio';

function aplicarTema(tema) {
  document.documentElement.setAttribute('data-tema', tema);
  botaoTema.textContent = tema === 'escuro' ? '☀️' : '🌙';
  localStorage.setItem(TEMA_ARMAZENADO, tema);
}

// Recupera o tema salvo pelo usuário em visitas anteriores
const temaSalvo = localStorage.getItem(TEMA_ARMAZENADO) || 'claro';
aplicarTema(temaSalvo);

botaoTema.addEventListener('click', () => {
  const temaAtual = document.documentElement.getAttribute('data-tema');
  aplicarTema(temaAtual === 'escuro' ? 'claro' : 'escuro');
});

// ===== Validação e simulação de envio do formulário de contato =====
const formContato = document.getElementById('formContato');
const campoNome = document.getElementById('nome');
const campoEmail = document.getElementById('email');
const campoMensagem = document.getElementById('mensagem');
const erroNome = document.getElementById('erroNome');
const erroEmail = document.getElementById('erroEmail');
const erroMensagem = document.getElementById('erroMensagem');
const caixaConfirmacao = document.getElementById('caixaConfirmacao');

// Expressão regular simples para validar formato de e-mail (usuario@dominio.com)
const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

formContato.addEventListener('submit', (evento) => {
  evento.preventDefault();

  let formularioValido = true;

  // Limpa mensagens de erro antes de validar novamente
  erroNome.textContent = '';
  erroEmail.textContent = '';
  erroMensagem.textContent = '';

  if (campoNome.value.trim() === '') {
    erroNome.textContent = 'Por favor, informe seu nome.';
    formularioValido = false;
  }

  if (campoEmail.value.trim() === '') {
    erroEmail.textContent = 'Por favor, informe seu e-mail.';
    formularioValido = false;
  } else if (!REGEX_EMAIL.test(campoEmail.value.trim())) {
    erroEmail.textContent = 'Informe um e-mail em formato válido (ex: usuario@dominio.com).';
    formularioValido = false;
  }

  if (campoMensagem.value.trim() === '') {
    erroMensagem.textContent = 'Por favor, escreva uma mensagem.';
    formularioValido = false;
  }

  if (!formularioValido) {
    caixaConfirmacao.classList.add('oculto');
    return;
  }

  // Simulação do envio: nenhum servidor real é chamado, apenas feedback visual
  formContato.reset();
  caixaConfirmacao.classList.remove('oculto');

  // Esconde a confirmação automaticamente após alguns segundos
  setTimeout(() => {
    caixaConfirmacao.classList.add('oculto');
  }, 4000);
});
