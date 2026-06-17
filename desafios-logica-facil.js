/* Desafios de Lógica - Nível Fácil
   8 desafios diferentes (todos em lógica simples e comparação).
*/

(() => {
  const hudDesafio = document.getElementById('hudDesafio');
  const hudPontos = document.getElementById('hudPontos');
  const hudErros = document.getElementById('hudErros');

  const questaoTitulo = document.getElementById('questaoTitulo');
  const questaoTexto = document.getElementById('questaoTexto');
  const dicaTexto = document.getElementById('dicaTexto');

  const respostaInput = document.getElementById('resposta');
  const feedback = document.getElementById('feedback');

  const btnVerificar = document.getElementById('btnVerificar');
  const btnProximo = document.getElementById('btnProximo');
  const btnReset = document.getElementById('btnReset');

  let pontos = 0;
  let erros = 0;
  let indice = 0;
  let tentativaConcluida = false;

  /** @typedef {{
   *  titulo: string,
   *  texto: string,
   *  dica?: string,
   *  gerar: () => { enunciado: string, titulo?: string, resposta: number },
   *  pontuacao: number,
   * }} Desafio
   */

  /** @type {Desafio[]} */
  const desafios = [
    // 1) Soma
    {
      titulo: 'Soma',
      pontuacao: 10,
      gerar: () => {
        const a = randInt(2, 18);
        const b = randInt(2, 18);
        return {
          enunciado: `${a} + ${b} = ?`,
          resposta: a + b,
        };
      },
    },

    // 2) Par ou ímpar
    {
      titulo: 'Par ou Ímpar',
      pontuacao: 10,
      gerar: () => {
        const n = randInt(0, 50);
        return {
          enunciado: `O número ${n} é par ou ímpar? (Responda: 0=par, 1=ímpar)`,
          resposta: n % 2 === 0 ? 0 : 1,
        };
      },
      dica: 'Use a regra: quando dividir por 2 sobra 0, o número é par.',
    },

    // 3) Maior entre dois
    {
      titulo: 'Maior número',
      pontuacao: 10,
      gerar: () => {
        let a = randInt(1, 40);
        let b = randInt(1, 40);
        if (a === b) b = b + 1;
        return {
          enunciado: `Qual é o maior entre ${a} e ${b}?`,
          resposta: Math.max(a, b),
        };
      },
      dica: 'Use a comparação: maior é o que é mais “alto”.',
    },

    // 4) Multiplicação simples
    {
      titulo: 'Multiplicação',
      pontuacao: 10,
      gerar: () => {
        const a = randInt(2, 12);
        const b = randInt(2, 12);
        return {
          enunciado: `${a} × ${b} = ?`,
          resposta: a * b,
        };
      },
      dica: 'Multiplique como você aprendeu na escola.',
    },

    // 5) Divisores: quantos divisores tem (sem listar)
    {
      titulo: 'Contar divisores',
      pontuacao: 15,
      gerar: () => {
        // Limita para manter “leve”.
        const n = randInt(6, 30);
        const count = countDivisors(n);
        return {
          enunciado: `Quantos divisores positivos o número ${n} tem?`,
          resposta: count,
        };
      },
      dica: 'Um número divide outro se resto = 0.',
    },

    // 6) Sequência
    {
      titulo: 'Sequência',
      pontuacao: 15,
      gerar: () => {
        // Sequência aritmética simples: começa com s e soma passo.
        const passo = randInt(2, 6);
        const s = randInt(1, 10);
        const x1 = s;
        const x2 = s + passo;
        const x3 = s + passo * 2;
        const proximo = x3 + passo;
        return {
          enunciado: `Sequência: ${x1}, ${x2}, ${x3}, ? (passo = ${passo})`,
          resposta: proximo,
        };
      },
      dica: 'O mesmo número é somado em cada termo.',
    },

    // 7) Contagem de pares num intervalo pequeno
    {
      titulo: 'Contar pares',
      pontuacao: 15,
      gerar: () => {
        const start = randInt(1, 15);
        const len = randInt(5, 10);
        const end = start + len;
        // conta pares em [start, end]
        let count = 0;
        for (let i = start; i <= end; i++) {
          if (i % 2 === 0) count++;
        }
        return {
          enunciado: `Quantos números pares existem de ${start} até ${end}?`,
          resposta: count,
        };
      },
      dica: 'Par = resto 0 ao dividir por 2.',
    },

    // 8) Regra lógica: se A>B então A-B senão B-A (abs diferença)
    {
      titulo: 'Lógica com regra',
      pontuacao: 15,
      gerar: () => {
        const a = randInt(5, 30);
        const b = randInt(5, 30);
        const resp = Math.abs(a - b);
        return {
          enunciado:
            `Regra: se ${a} > ${b} então calcule ${a} - ${b}, senão calcule ${b} - ${a}. Resultado = ?`,
          resposta: resp,
        };
      },
      dica: 'Isso é exatamente a diferença absoluta (módulo).',
    },
  ];

  // estado do desafio atual
  let respostaAtual = null;
  let desafioAtual = null;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function countDivisors(n) {
    let c = 0;
    for (let i = 1; i <= n; i++) {
      if (n % i === 0) c++;
    }
    return c;
  }

  function setFeedback(msg, type) {
    feedback.textContent = msg;
    feedback.className = 'feedback';
    if (type === 'ok') feedback.classList.add('ok');
    if (type === 'no') feedback.classList.add('no');
  }

  function atualizarHUD() {
    hudDesafio.textContent = `${indice + 1}/${desafios.length}`;
    hudPontos.textContent = String(pontos);
    hudErros.textContent = String(erros);
  }

  function renderDesafio() {
    tentativaConcluida = false;
    btnProximo.disabled = true;
    btnVerificar.disabled = false;

    desafioAtual = desafios[indice];
    const gerado = desafioAtual.gerar();
    respostaAtual = gerado.resposta;

    questaoTitulo.textContent = `Desafio ${indice + 1}: ${desafioAtual.titulo}`;
    questaoTexto.textContent = gerado.enunciado;
    dicaTexto.textContent = desafioAtual.dica ? `Dica: ${desafioAtual.dica}` : '';

    respostaInput.value = '';
    respostaInput.focus();

    setFeedback('', null);
    atualizarHUD();
  }

  function verificar() {
    if (tentativaConcluida) return;

    const valor = Number(respostaInput.value);
    if (!Number.isFinite(valor)) {
      setFeedback('Digite um número para responder.', 'no');
      return;
    }

    tentativaConcluida = true;
    btnVerificar.disabled = true;

    if (valor === respostaAtual) {
      pontos += desafioAtual.pontuacao;
      setFeedback(`✅ Acertou! +${desafioAtual.pontuacao} pontos`, 'ok');
      btnProximo.disabled = false;
    } else {
      erros += 1;
      setFeedback(`❌ Errou. Resposta correta: ${respostaAtual}`, 'no');
      btnProximo.disabled = false;
    }

    atualizarHUD();
  }

  function proximo() {
    indice++;

    if (indice >= desafios.length) {
      btnProximo.disabled = true;
      btnVerificar.disabled = true;
      questaoTitulo.textContent = 'Fim! 🎉';
      questaoTexto.textContent = `Você fez ${pontos} pontos e errou ${erros} vez(es).`;
      dicaTexto.textContent = 'Clique em Reiniciar para jogar de novo.';
      setFeedback('', null);
      return;
    }

    renderDesafio();
  }

  function reiniciar() {
    pontos = 0;
    erros = 0;
    indice = 0;
    respostaAtual = null;
    desafioAtual = null;
    respostaInput.value = '';
    renderDesafio();
  }

  btnVerificar.addEventListener('click', verificar);
  btnProximo.addEventListener('click', proximo);
  btnReset.addEventListener('click', reiniciar);

  respostaInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') verificar();
  });

  // start
  renderDesafio();
})();

