import { createDemoSession } from './demo-engine.mjs';

const demo = document.querySelector('#demonstracao');
const messages = demo.querySelector('#demo-messages');
const form = demo.querySelector('#demo-form');
const input = demo.querySelector('#demo-input');
const sendButton = demo.querySelector('#demo-send');
const status = demo.querySelector('#demo-status');
const orderList = demo.querySelector('#demo-order-list');
const initialMessage = messages.firstElementChild.cloneNode(true);
const actionButtons = new WeakMap();
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
let session = createDemoSession();

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function disablePastConfirmations() {
  messages.querySelectorAll('[data-demo-action]').forEach((button) => {
    button.disabled = true;
  });
}

function appendMessage(role, reply) {
  const message = element('div', `demo-message demo-message-${role}`);
  if (reply.kind) message.classList.add(`demo-message-${reply.kind}`);
  message.append(element('p', 'demo-speaker', role === 'user' ? 'Você' : 'Vapora'));
  reply.paragraphs.forEach((text) => message.append(element('p', 'demo-message-text', text)));

  if (reply.details?.length) {
    const details = element('dl', 'demo-details');
    reply.details.forEach(({ label, value }) => {
      const row = element('div');
      row.append(element('dt', '', label), element('dd', '', value));
      details.append(row);
    });
    message.append(details);
  }

  if (reply.actions?.length) {
    const actions = element('div', 'demo-message-actions');
    reply.actions.forEach((action) => {
      const button = element('button', 'demo-action', action.label);
      button.type = 'button';
      if (action.kind === 'prompt') {
        button.dataset.demoPrompt = action.text;
      } else {
        button.dataset.demoAction = action.kind;
        actionButtons.set(button, action);
        if (action.kind === 'confirm') button.classList.add('demo-action-primary');
      }
      actions.append(button);
    });
    message.append(actions);
  }

  messages.append(message);
  if (message.offsetHeight > messages.clientHeight - 40) {
    messages.scrollTop += message.getBoundingClientRect().top - messages.getBoundingClientRect().top - 20;
  } else {
    messages.scrollTop = messages.scrollHeight;
  }
}

function renderOperation() {
  const state = session.snapshot();
  demo.querySelector('#demo-registered').textContent = state.registeredOrders;
  demo.querySelector('#demo-pending').textContent = state.pendingApprovals;
  demo.querySelector('#demo-deliveries').textContent = state.deliveriesInTransit;
  const fragment = document.createDocumentFragment();

  state.orders.forEach((order) => {
    const item = element('li', 'demo-order');
    const heading = element('div');
    heading.append(
      element('strong', '', order.id),
      element('span', `demo-order-status ${order.status}`, order.status === 'pending' ? 'Aprovação' : 'Registrado')
    );
    const meta = element('div', 'demo-order-meta');
    meta.append(element('span', '', currency.format(order.amount)), element('span', '', `Desconto: ${order.discount}%`));
    const button = element('button', 'demo-order-open', 'Ver no chat');
    button.type = 'button';
    button.dataset.demoPrompt = `Ver pedido ${order.id}`;
    button.setAttribute('aria-label', `Ver pedido ${order.id} no chat`);
    item.append(heading, element('p', 'demo-order-client', order.client), meta, button);
    fragment.append(item);
  });
  orderList.replaceChildren(fragment);
}

function updateInput() {
  input.style.height = 'auto';
  input.style.overflowY = 'hidden';
  const height = input.scrollHeight + 2;
  input.style.height = `${Math.min(height, 112)}px`;
  input.style.overflowY = height > 112 ? 'auto' : 'hidden';
  sendButton.disabled = !input.value.trim();
}

function showReply(reply) {
  appendMessage('assistant', reply);
  renderOperation();
  if (reply.updated) {
    const remaining = session.snapshot().pendingApprovals;
    status.textContent = remaining === 0
      ? 'Exemplo atualizado. Todos os pedidos estão registrados.'
      : `Exemplo atualizado. ${remaining} ${remaining === 1 ? 'pedido aguarda' : 'pedidos aguardam'} aprovação.`;
  }
}

function sendMessage(text, fromInput = false) {
  const command = text.trim();
  if (!command) {
    status.textContent = 'Digite um comando ou escolha uma sugestão.';
    return;
  }
  if (command.length > 400) {
    status.textContent = 'Use até 400 caracteres por mensagem.';
    return;
  }

  status.textContent = '';
  disablePastConfirmations();
  appendMessage('user', { paragraphs: [command] });
  showReply(session.respond(command));
  if (fromInput) {
    input.value = '';
    updateInput();
    input.focus({ preventScroll: true });
  } else {
    messages.focus({ preventScroll: true });
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  sendMessage(input.value, true);
});

input.addEventListener('input', () => {
  status.textContent = '';
  updateInput();
});

input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    form.requestSubmit();
  }
});

demo.addEventListener('click', (event) => {
  const prompt = event.target.closest('[data-demo-prompt]');
  if (prompt && !prompt.disabled) {
    const fromOperation = !!prompt.closest('.demo-operation');
    sendMessage(prompt.dataset.demoPrompt);
    if (fromOperation) messages.scrollIntoView({ block: 'center', behavior: 'auto' });
    return;
  }

  const button = event.target.closest('[data-demo-action]');
  if (!button || button.disabled) return;
  const action = actionButtons.get(button);
  if (!action) return;
  disablePastConfirmations();
  status.textContent = '';
  appendMessage('user', { paragraphs: [action.label] });
  showReply(session.act(action));
  messages.focus({ preventScroll: true });
});

demo.querySelector('#demo-reset').addEventListener('click', () => {
  session = createDemoSession();
  messages.replaceChildren(initialMessage.cloneNode(true));
  messages.scrollTop = 0;
  form.reset();
  renderOperation();
  updateInput();
  status.textContent = 'Demonstração reiniciada. Os dados e a conversa voltaram ao início.';
});

demo.querySelectorAll('[data-demo-control]').forEach((control) => { control.disabled = false; });
renderOperation();
updateInput();
window.addEventListener('resize', updateInput);
document.fonts.ready.then(updateInput);
