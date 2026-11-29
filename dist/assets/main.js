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

// Keep the current navigation item aligned with the section being read.
const sectionLinks = Array.from(navigation.querySelectorAll('a[href^="#"]'));
const navigationSections = sectionLinks.map((link) => document.querySelector(link.getAttribute('href')));
let navigationUpdateQueued = false;

function updateCurrentSection() {
  // Treat the upper reading area as current, including after disclosure scroll anchoring.
  const minimumThreshold = window.innerWidth <= 760 ? 120 : 150;
  const threshold = Math.max(minimumThreshold, Math.min(window.innerHeight * .25, 240));
  let currentIndex = 0;
  navigationSections.forEach((section, index) => {
    if (section && section.getBoundingClientRect().top <= threshold) currentIndex = index;
  });
  // A short final section can reach the end of the page before crossing the threshold.
  const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  if (atPageEnd) currentIndex = navigationSections.length - 1;
  sectionLinks.forEach((link, index) => {
    const current = index === currentIndex;
    link.classList.toggle('is-current', current);
    if (current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  navigationUpdateQueued = false;
}

function scheduleNavigationUpdate() {
  if (navigationUpdateQueued) return;
  navigationUpdateQueued = true;
  window.requestAnimationFrame(updateCurrentSection);
}

window.addEventListener('scroll', scheduleNavigationUpdate, { passive: true });
window.addEventListener('resize', scheduleNavigationUpdate);
window.addEventListener('load', scheduleNavigationUpdate);
updateCurrentSection();

// Without JavaScript both segments remain readable. With it, tabs share one panel area.
const solutionTabList = document.querySelector('#solution-tabs');
if (solutionTabList) {
  const solutionTabs = Array.from(solutionTabList.querySelectorAll('[role="tab"]'));
  const solutionPanels = solutionTabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

  function activateSolutionTab(index, moveFocus = false) {
    solutionTabs.forEach((tab, tabIndex) => {
      const selected = tabIndex === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      solutionPanels[tabIndex].hidden = !selected;
    });
    if (moveFocus) solutionTabs[index].focus();
  }

  if (solutionTabs.length && solutionPanels.every(Boolean)) {
    solutionPanels.forEach((panel, index) => {
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', solutionTabs[index].id);
      panel.tabIndex = 0;
    });
    activateSolutionTab(0);
    solutionTabList.hidden = false;

    solutionTabList.addEventListener('click', (event) => {
      const index = solutionTabs.indexOf(event.target.closest('[role="tab"]'));
      if (index >= 0) activateSolutionTab(index);
    });

    solutionTabList.addEventListener('keydown', (event) => {
      const index = solutionTabs.indexOf(event.target.closest('[role="tab"]'));
      if (index < 0) return;
      let nextIndex;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % solutionTabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + solutionTabs.length) % solutionTabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = solutionTabs.length - 1;
      else return;
      event.preventDefault();
      activateSolutionTab(nextIndex, true);
    });
  }
}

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
