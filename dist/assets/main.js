'use strict';

document.documentElement.classList.replace('no-js', 'js');

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-navigation');
const dialog = document.querySelector('#assessment-dialog');
const form = document.querySelector('#assessment-form');
const result = document.querySelector('#assessment-result');
const summary = document.querySelector('#assessment-summary');
const copyStatus = document.querySelector('#copy-status');
const operationInput = document.querySelector('#operation-type');
const routineInput = document.querySelector('#routine-description');
let dialogOpener = null;

function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menu');
  navigation.classList.remove('is-open');
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  navigation.classList.toggle('is-open', !isOpen);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.navigation')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});

window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);

document.querySelectorAll('[data-open-assessment]').forEach((button) => {
  button.addEventListener('click', () => {
    dialogOpener = button;
    closeMenu();
    document.body.classList.add('has-dialog');
    dialog.showModal();
    document.querySelector(result.hidden ? '#assessment-title' : '#result-title').focus();
  });
});

document.querySelector('[data-close-assessment]').addEventListener('click', () => dialog.close());

dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
    dialog.close();
  }
});

dialog.addEventListener('close', () => {
  document.body.classList.remove('has-dialog');
  if (dialogOpener) dialogOpener.focus();
});

routineInput.addEventListener('input', () => routineInput.setCustomValidity(''));

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const routine = routineInput.value.trim();
  if (routine.length < 12) {
    routineInput.setCustomValidity('Descreva a rotina com pelo menos 12 caracteres.');
    routineInput.reportValidity();
    return;
  }
  if (!form.reportValidity()) return;

  summary.value = [
    'VAPORA — resumo para avaliação',
    '',
    'Tipo de operação: ' + operationInput.value,
    '',
    'Rotina que quero automatizar:',
    routine,
    '',
    'Próximo passo: avaliar etapas, ferramentas e critérios para uma possível implantação.'
  ].join('\n');

  form.hidden = true;
  result.hidden = false;
  copyStatus.textContent = '';
  document.querySelector('#result-title').focus();
});

document.querySelector('#edit-assessment').addEventListener('click', () => {
  result.hidden = true;
  form.hidden = false;
  copyStatus.textContent = '';
  routineInput.focus();
});

document.querySelector('#copy-summary').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(summary.value);
    copyStatus.textContent = 'Resumo copiado. Você pode colá-lo onde preferir.';
  } catch {
    summary.focus();
    summary.select();
    copyStatus.textContent = 'Selecionei o resumo. Use a opção Copiar do seu dispositivo.';
  }
});
