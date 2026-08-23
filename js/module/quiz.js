import { categorias, perguntas } from './quiz-data.js';

export function calcularResultado(respostas) {
  const totais = Object.fromEntries(
    Object.keys(categorias).map((chave) => [chave, { pontos: 0, maximo: 0 }]),
  );
  respostas.forEach((pontos, indice) => {
    const categoria = perguntas[indice].categoria;
    totais[categoria].pontos += pontos;
    totais[categoria].maximo += 3;
  });
  const pontos = respostas.reduce((soma, valor) => soma + valor, 0);
  const nota = Math.round((pontos / (perguntas.length * 3)) * 100);
  const percentuais = Object.fromEntries(
    Object.entries(totais).map(([chave, valor]) => [
      chave,
      Math.round((valor.pontos / valor.maximo) * 100),
    ]),
  );
  return { nota, percentuais };
}

export function classificar(nota) {
  if (nota >= 90)
    return {
      titulo: 'Excelente consciência digital',
      mensagem:
        'Você demonstra decisões consistentes de proteção. Continue revisando configurações e compartilhando boas práticas.',
    };
  if (nota >= 70)
    return {
      titulo: 'Bons hábitos digitais',
      mensagem:
        'Você já se protege em muitas situações, mas alguns ajustes podem deixar sua rotina ainda mais segura.',
    };
  if (nota >= 40)
    return {
      titulo: 'Você está no caminho certo',
      mensagem:
        'Há boas escolhas no seu dia a dia, junto de pontos de atenção que merecem prática e revisão.',
    };
  return {
    titulo: 'Atenção aos seus hábitos digitais',
    mensagem:
      'Algumas escolhas podem expor contas, dados ou bem-estar. Comece pelas recomendações abaixo e peça ajuda quando precisar.',
  };
}

export function inicializarQuiz() {
  const start = document.getElementById('quiz-start');
  const startButton = document.getElementById('start-quiz');
  const form = document.getElementById('digital-habits-quiz');
  const fieldset = document.getElementById('quiz-question');
  const results = document.getElementById('quiz-results');
  if (!startButton || !form || !fieldset || !results) return;

  const answers = Array(perguntas.length).fill(null);
  let current = 0;
  const step = document.getElementById('quiz-step');
  const percent = document.getElementById('quiz-percent');
  const progress = document.getElementById('quiz-progress');
  const error = document.getElementById('quiz-error');
  const back = document.getElementById('quiz-back');
  const next = document.getElementById('quiz-next');

  const render = () => {
    const question = perguntas[current];
    const progressValue = Math.round(((current + 1) / perguntas.length) * 100);
    step.textContent = `Pergunta ${current + 1} de ${perguntas.length}`;
    percent.textContent = `${progressValue}%`;
    progress.style.width = `${progressValue}%`;
    back.disabled = current === 0;
    next.textContent = current === perguntas.length - 1 ? 'Ver resultado' : 'Continuar';
    error.classList.add('hidden');
    fieldset.innerHTML = `<legend>${question.texto}</legend>${question.opcoes.map((option, index) => `<label class="quiz-option"><input type="radio" name="question-${current}" value="${index}" ${answers[current] === index ? 'checked' : ''}><span>${option.texto}</span></label>`).join('')}`;
    fieldset.querySelector('input')?.focus();
  };

  const showResults = () => {
    const scores = answers.map((option, index) => perguntas[index].opcoes[option].pontos);
    const result = calcularResultado(scores);
    const classification = classificar(result.nota);
    const sorted = Object.entries(result.percentuais).sort((a, b) => b[1] - a[1]);
    const strengths = sorted.filter(([, score]) => score >= 70).slice(0, 3);
    const improvements = [...sorted]
      .reverse()
      .filter(([, score]) => score < 70)
      .slice(0, 3);
    const fallbackStrengths = sorted.slice(0, 2);
    const fallbackImprovements = [...sorted].reverse().slice(0, 2);
    document.getElementById('result-score').textContent = result.nota;
    document.getElementById('score-ring').style.setProperty('--score', result.nota);
    document.getElementById('result-title').textContent = classification.titulo;
    document.getElementById('result-message').textContent = classification.mensagem;
    document.getElementById('result-strengths').innerHTML = (
      strengths.length ? strengths : fallbackStrengths
    )
      .map(([key, score]) => `<li>${categorias[key].nome} — ${score}%</li>`)
      .join('');
    document.getElementById('result-improvements').innerHTML = (
      improvements.length ? improvements : fallbackImprovements
    )
      .map(([key, score]) => `<li>${categorias[key].nome} — ${score}%</li>`)
      .join('');
    document.getElementById('result-recommendations').innerHTML = (
      improvements.length ? improvements : fallbackImprovements
    )
      .map(([key]) => `<li>${categorias[key].dica}</li>`)
      .join('');
    form.classList.add('hidden');
    results.classList.remove('hidden');
    results.focus();
  };

  startButton.addEventListener('click', () => {
    start.classList.add('hidden');
    form.classList.remove('hidden');
    render();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const selected = fieldset.querySelector('input:checked');
    if (!selected) {
      error.classList.remove('hidden');
      return;
    }
    answers[current] = Number(selected.value);
    if (current < perguntas.length - 1) {
      current++;
      render();
    } else showResults();
  });
  back.addEventListener('click', () => {
    if (current > 0) {
      current--;
      render();
    }
  });
  document.getElementById('restart-quiz').addEventListener('click', () => {
    answers.fill(null);
    current = 0;
    results.classList.add('hidden');
    start.classList.remove('hidden');
    startButton.focus();
  });
}
