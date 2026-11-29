/* Guided, browser-local demonstration. No model, network call or real operation. */
const SEED_ORDERS = [
  { id: 'P1042', client: 'Mercado Aurora', amount: 3800, discount: 12, status: 'pending' },
  { id: 'P1043', client: 'Atacado Central', amount: 2460, discount: 15, status: 'pending' }
];

const STOCK = [
  { name: 'Água mineral 500 ml', keyword: 'agua', amount: '180 caixas' },
  { name: 'Café 500 g', keyword: 'cafe', amount: '42 caixas' },
  { name: 'Arroz 5 kg', keyword: 'arroz', amount: '96 fardos' }
];

const DELIVERIES = [
  { id: 'E201', client: 'Mercado Aurora', status: 'Em rota', vehicle: 'V02' },
  { id: 'E202', client: 'Atacado Central', status: 'Entregue', vehicle: null },
  { id: 'E203', client: 'Mercado Iguaçu', status: 'Em rota', vehicle: 'V03' }
];

const VEHICLES = [
  { id: 'V01', label: 'Caminhão leve · 6 t', status: 'Disponível' },
  { id: 'V02', label: 'Truck · 12 t', status: 'Em rota · entrega E201' },
  { id: 'V03', label: 'Truck · 12 t', status: 'Em rota · entrega E203' }
];

const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
let sessionSequence = 0;

function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/\s+/g, ' ');
}

function prompt(label, text = label) {
  return { kind: 'prompt', label, text };
}

function reply(paragraphs, extra = {}) {
  return { kind: 'normal', paragraphs, ...extra };
}

function orderIds(text) {
  return [...new Set([...text.matchAll(/(?:\bp\s*|#\s*|\b)(\d{4})\b/g)].map(match => `P${match[1]}`))];
}

/** Returns a new isolated operation. Responses contain text, never HTML. */
export function createDemoSession() {
  const sessionId = ++sessionSequence;
  const orders = SEED_ORDERS.map(order => ({ ...order }));
  let pending = null;
  let confirmationSequence = 0;

  function snapshot() {
    const approved = orders.filter(order => order.status === 'registered').length;
    return {
      totalOrders: 14,
      registeredOrders: 12 + approved,
      pendingApprovals: orders.length - approved,
      deliveriesInTransit: 2,
      orders: orders.map(order => ({ ...order }))
    };
  }

  function overview() {
    const state = snapshot();
    return reply([
      `A operação de exemplo tem ${state.totalOrders} pedidos: ${state.registeredOrders} registrados e ${state.pendingApprovals} aguardando aprovação.`,
      'Duas entregas estão em rota. Você pode consultar os detalhes ou conferir os pedidos que precisam de uma decisão.'
    ], {
      details: [
        { label: 'Pedidos registrados', value: String(state.registeredOrders) },
        { label: 'Aprovações pendentes', value: String(state.pendingApprovals) },
        { label: 'Entregas em rota', value: '2' }
      ],
      actions: [prompt('Ver pendências'), prompt('Acompanhar entregas'), prompt('Consultar estoque')]
    });
  }

  function pendingOrders() {
    const waiting = orders.filter(order => order.status === 'pending');
    if (!waiting.length) {
      return reply(['Todos os pedidos de exemplo estão registrados. Não há aprovações pendentes nesta demonstração.'], {
        actions: [prompt('Resumo da operação'), prompt('Acompanhar entregas')]
      });
    }
    return reply([
      `${waiting.length === 1 ? 'Há um pedido' : `Há ${waiting.length} pedidos`} aguardando sua aprovação. O desconto ultrapassa o limite de 10% definido neste exemplo.`,
      'Abra um pedido para conferir o valor e decidir.'
    ], {
      details: waiting.map(order => ({ label: `${order.id} · ${order.client}`, value: `${money.format(order.amount)} · desconto de ${order.discount}%` })),
      actions: waiting.map(order => prompt(`Ver ${order.id}`, `Ver pedido ${order.id}`))
    });
  }

  function orderDetail(order) {
    return reply([order.status === 'pending'
      ? `O pedido ${order.id}, de ${order.client}, precisa de aprovação porque tem desconto de ${order.discount}%. O limite deste exemplo é 10%.`
      : `O pedido ${order.id}, de ${order.client}, já está registrado nesta demonstração.`
    ], {
      details: [
        { label: 'Cliente', value: order.client },
        { label: 'Valor do pedido', value: money.format(order.amount) },
        { label: 'Desconto', value: `${order.discount}%` },
        { label: 'Situação', value: order.status === 'pending' ? 'Aguardando aprovação' : 'Registrado na demonstração' }
      ],
      actions: order.status === 'pending'
        ? [prompt(`Aprovar ${order.id}`, `Aprovar pedido ${order.id}`), prompt('Ver outras pendências', 'Ver pendências')]
        : [prompt('Resumo da operação'), prompt('Ver pendências')]
    });
  }

  function notFound(id) {
    return reply([`O pedido ${id} não faz parte desta demonstração. Os pedidos disponíveis para consulta são P1042 e P1043.`], {
      actions: [prompt('Ver P1042', 'Ver pedido P1042'), prompt('Ver P1043', 'Ver pedido P1043')]
    });
  }

  function prepareApproval(order) {
    if (order.status === 'registered') {
      pending = null;
      return orderDetail(order);
    }
    pending = { orderId: order.id, token: `demo-${sessionId}-${++confirmationSequence}` };
    return reply([
      `Confirma a aprovação do pedido ${order.id}?`,
      `O desconto de ${order.discount}% supera o limite de 10%. Ao confirmar, este pedido será marcado como registrado apenas na operação de exemplo.`
    ], {
      kind: 'confirmation',
      details: [
        { label: 'Cliente', value: order.client },
        { label: 'Valor do pedido', value: money.format(order.amount) },
        { label: 'Desconto solicitado', value: `${order.discount}%` },
        { label: 'Limite do exemplo', value: '10%' }
      ],
      actions: [
        { kind: 'confirm', label: `Confirmar ${order.id}`, orderId: order.id, token: pending.token },
        { kind: 'cancel', label: 'Cancelar', token: pending.token }
      ]
    });
  }

  function staleConfirmation() {
    return reply(['Essa confirmação não está mais ativa. Abra o pedido novamente para conferir e aprovar.'], {
      actions: [prompt('Ver pendências')]
    });
  }

  function confirmApproval(action) {
    if (!pending || action.token !== pending.token || action.orderId !== pending.orderId) return staleConfirmation();
    const order = orders.find(item => item.id === pending.orderId);
    pending = null;
    if (order.status === 'registered') return orderDetail(order);
    order.status = 'registered';
    const state = snapshot();
    return reply([
      `Pedido ${order.id} aprovado e registrado nesta demonstração.`,
      state.pendingApprovals
        ? `O quadro foi atualizado: ${state.registeredOrders} pedidos registrados e ${state.pendingApprovals} aguardando aprovação.`
        : 'O quadro foi atualizado: os 14 pedidos estão registrados, sem aprovações pendentes.'
    ], {
      kind: 'success', updated: true,
      details: [
        { label: 'Pedido', value: `${order.id} · ${order.client}` },
        { label: 'Situação', value: 'Registrado na demonstração' }
      ],
      actions: [prompt('Ver pendências'), prompt('Resumo da operação')]
    });
  }

  function cancelApproval() {
    const previous = pending;
    pending = null;
    return reply([previous
      ? `Cancelei a confirmação de ${previous.orderId}. O pedido continua aguardando aprovação.`
      : 'Nenhuma aprovação foi realizada. Os pedidos continuam com o mesmo status.'
    ], { actions: [prompt('Ver pendências'), prompt('Resumo da operação')] });
  }

  function stockReply(text) {
    const selected = STOCK.filter(item => new RegExp(`\\b${item.keyword}\\b`).test(text));
    const genericWords = /\b(?:vapora|por|favor|me|mostre|mostrar|ver|veja|consulte|consultar|consulto|quero|preciso|saber|qual|quais|quanto|quantos|quantas|tem|temos|ha|o|a|os|as|um|uma|de|do|da|dos|das|em|no|na|nos|nas|com|esta|estao|como|nosso|nossa|disponivel|disponiveis|disponibilidade|estoque|produtos|produto|saldo|geral|atual|hoje)\b/g;
    const remaining = text.replace(genericWords, '').replace(/[\s,.!?;:]/g, '');
    if (!selected.length && remaining) {
      return reply(['O estoque desta demonstração contém água mineral, café e arroz. Não tenho dados de outros produtos neste exemplo.'], {
        actions: [prompt('Ver todo o estoque', 'Consultar estoque')]
      });
    }
    return reply(['Este é o saldo disponível no estoque de exemplo:'], {
      details: (selected.length ? selected : STOCK).map(item => ({ label: item.name, value: item.amount })),
      actions: [prompt('Ver pedidos'), prompt('Consultar frota')]
    });
  }

  function deliveryReply(text) {
    const match = text.match(/\be\s*(\d{3})\b/);
    const id = match ? `E${match[1]}` : null;
    const selected = id ? DELIVERIES.filter(item => item.id === id) : DELIVERIES;
    if (!selected.length) {
      return reply([`A entrega ${id} não está no exemplo. Você pode acompanhar E201, E202 e E203.`], {
        actions: [prompt('Acompanhar entregas')]
      });
    }
    return reply(['No cenário da demonstração, duas entregas estão em rota e uma foi concluída.'], {
      details: selected.map(item => ({ label: `${item.id} · ${item.client}`, value: `${item.status}${item.vehicle ? ` · veículo ${item.vehicle}` : ''}` })),
      actions: [prompt('Consultar frota'), prompt('Resumo da operação')]
    });
  }

  function fleetReply(text) {
    const match = text.match(/\bv\s*(\d{2})\b/);
    const id = match ? `V${match[1]}` : null;
    const selected = id ? VEHICLES.filter(item => item.id === id) : VEHICLES;
    if (!selected.length) {
      return reply([`O veículo ${id} não está na frota de exemplo. Os veículos disponíveis para consulta são V01, V02 e V03.`], {
        actions: [prompt('Consultar frota')]
      });
    }
    return reply(['A frota de exemplo tem um veículo disponível e dois em rota.'], {
      details: selected.map(item => ({ label: `${item.id} · ${item.label}`, value: item.status })),
      actions: [prompt('Acompanhar entregas'), prompt('Consultar estoque')]
    });
  }

  function help() {
    return reply([
      'Nesta demonstração, posso mostrar pedidos, estoque, frota e entregas, além de simular a aprovação de um pedido.',
      'Experimente um comando abaixo ou digite “Ver pedido P1042”.'
    ], { actions: [prompt('Resumo da operação'), prompt('Ver pendências'), prompt('Consultar estoque')] });
  }

  function respond(value) {
    const input = typeof value === 'string' ? value.trim() : '';
    if (!input) return help();
    if (input.length > 400) {
      pending = null;
      return reply(['Use um comando de até 400 caracteres para experimentar a demonstração.'], {
        actions: [prompt('Resumo da operação')]
      });
    }
    const text = normalize(input);
    const plain = text.replace(/[,.;!?]/g, ' ').replace(/\s+/g, ' ').trim();
    const ids = orderIds(text);
    const actionWords = /\b(?:aprovar|aprove|aprova|aprovacao|confirmar|confirmo|confirme|liberar|libere|libera|autorizar|autorize)\b/;

    // Negation wins over any approval or confirmation word, including "sim, mas não".
    if (/\b(?:cancelar|cancele|cancela|pare|desista|desistir)\b/.test(text)
      || (/\b(?:nao|nunca|jamais)\b/.test(text) && (actionWords.test(text) || /^(?:nao|nunca|jamais)\b/.test(text)))) {
      return cancelApproval();
    }

    // Do not turn a request for an unsupported real-world task into an approval.
    if (/\b(?:criar|crie|cadastrar|cadastre|adicionar|adicione|inserir|insira|pagar|pague|pagamento|pix|enviar|envie|mandar|mande|emitir|emita|faturar|fature|excluir|exclua|apagar|apague)\b/.test(text)) {
      pending = null;
      return reply(['Essa ação não está disponível nesta demonstração. Aqui você pode consultar a operação de exemplo e simular a aprovação dos pedidos P1042 e P1043.'], {
        actions: [prompt('Ver pendências'), prompt('Resumo da operação')]
      });
    }

    const confirms = /^(?:sim(?: (?:pode )?(?:confirmar|aprovar|confirmo))?|confirmo|confirmar|confirme|pode confirmar|pode aprovar)(?: (?:a )?aprovacao)?(?: (?:do )?(?:pedido )?p?\s*\d{4})?(?: por favor)?$/.test(plain);
    if (confirms && pending) {
      if (ids.length > 1 || (ids.length === 1 && ids[0] !== pending.orderId)) {
        pending = null;
        return reply(['O pedido informado é diferente da confirmação anterior. Abra o pedido desejado para conferir antes de aprovar.'], {
          actions: [prompt('Ver pendências')]
        });
      }
      return confirmApproval({ kind: 'confirm', ...pending });
    }

    const asksApproval = /^(?:(?:vapora[,;:]?\s+|por favor\s+))*(?:(?:quero|preciso|pode|poderia|voce pode)\s+)?(?:aprovar|aprove|aprova|liberar|libere|libera|autorizar|autorize)\b/.test(text);
    if (asksApproval) {
      pending = null;
      if (ids.length !== 1) {
        if (!orders.some(order => order.status === 'pending')) return pendingOrders();
        return reply(['Escolha um pedido para conferir antes da aprovação. Cada pedido precisa de uma confirmação própria.'], {
          actions: orders.filter(order => order.status === 'pending').map(order => prompt(`Ver ${order.id}`, `Ver pedido ${order.id}`))
        });
      }
      const order = orders.find(item => item.id === ids[0]);
      return order ? prepareApproval(order) : notFound(ids[0]);
    }

    if (confirms) {
      return reply(['Não há uma aprovação aguardando confirmação. Abra um pedido e confira os dados primeiro.'], {
        actions: [prompt('Ver pendências')]
      });
    }

    // A new topic ends the old confirmation context; a later "sim" cannot replay it.
    pending = null;
    if (ids.length > 1) return pendingOrders();
    if (ids.length === 1) {
      const order = orders.find(item => item.id === ids[0]);
      return order ? orderDetail(order) : notFound(ids[0]);
    }
    if (/\b(?:entrega|entregas|rastreio|rastrear|rastreamento|e\s*\d{3})\b/.test(text)) return deliveryReply(text);
    if (/\b(?:frota|caminhao|caminhoes|veiculo|veiculos|v\s*\d{2})\b/.test(text)) return fleetReply(text);
    if (/\b(?:estoque|produto|produtos|saldo|disponibilidade|agua|cafe|arroz)\b/.test(text)) return stockReply(text);
    if (/\b(?:pendencia|pendencias|pendente|pendentes|aprovacao|aprovacoes|desconto|descontos|excecao|excecoes)\b/.test(text)) return pendingOrders();
    if (/\b(?:resumo|operacao|painel|pedidos|pedido|visao geral)\b/.test(text)) return overview();
    return help();
  }

  function act(action) {
    if (!action || typeof action !== 'object') return help();
    if (action.kind === 'prompt') return respond(action.text);
    if (action.kind === 'confirm') return confirmApproval(action);
    if (action.kind === 'cancel') {
      if (!pending || action.token !== pending.token) return staleConfirmation();
      return cancelApproval();
    }
    return help();
  }

  return { respond, act, snapshot };
}
