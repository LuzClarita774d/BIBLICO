const rounds = [
  { question: '¿Qué enseña la Biblia sobre el pecado?', reference: 'Romanos 3:23; Romanos 6:23; 1 Juan 3:4; Isaías 59:2; 1 Juan 1:9; Mateo 1:21', answers: [
    ['Todos han pecado', ['todos han pecado', 'todos pecaron', 'pecado'], 25],
    ['El pecado es transgresión de la ley', ['transgresion de la ley', 'infraccion de la ley', 'ley'], 20],
    ['El pecado separa de Dios', ['separa de dios', 'separacion de dios'], 17],
    ['La paga del pecado es muerte', ['paga del pecado', 'muerte'], 15],
    ['Debemos confesarlo para recibir perdón', ['confesar', 'confesion', 'perdon'], 13],
    ['Jesús vino para salvarnos del pecado', ['jesus salva', 'salvar del pecado', 'cristo salva'], 10]
  ]},
  { question: '¿Cuál es la labor principal de un cristiano?', reference: 'Mateo 22:37–40; Mateo 28:19–20; Juan 13:34–35; Mateo 5:16; Santiago 1:27; Apocalipsis 14:12', answers: [
    ['Amar a Dios con todo el corazón', ['amar a dios', 'amor a dios'], 25],
    ['Amar al prójimo', ['amar al projimo', 'amor al projimo'], 20],
    ['Hacer discípulos y enseñar el evangelio', ['hacer discipulos', 'enseñar el evangelio', 'predicar'], 17],
    ['Mostrar buenas obras que glorifiquen a Dios', ['buenas obras', 'glorificar a dios', 'luz'], 15],
    ['Ayudar a los necesitados', ['ayudar', 'necesitados', 'huérfanos', 'viudas'], 13],
    ['Guardar los mandamientos y tener la fe de Jesús', ['mandamientos', 'fe de jesus', 'guardar la fe'], 10]
  ]},
  { question: 'Según el mensaje del tercer ángel, ¿qué debemos enseñar y practicar?', reference: 'Apocalipsis 14:9–12; Apocalipsis 18:1–4', answers: [
    ['Adorar a Dios y no a la bestia ni a su imagen', ['adorar a dios', 'no adorar a la bestia', 'bestia e imagen'], 25],
    ['No recibir la marca de la bestia', ['marca de la bestia', 'no recibir la marca'], 20],
    ['Advertir sobre las consecuencias del pecado y la rebelión', ['advertir', 'consecuencias', 'ira de dios'], 17],
    ['Guardar los mandamientos de Dios', ['mandamientos de dios', 'guardar mandamientos'], 15],
    ['Conservar la fe de Jesús', ['fe de jesus', 'fe en jesus'], 13],
    ['Tener paciencia y perseverancia como santos', ['paciencia', 'perseverancia', 'santos'], 10]
  ]},
  { question: '¿Qué enseña la Biblia sobre la salvación?', reference: 'Efesios 2:8–10; Juan 3:16; Hechos 2:38; Romanos 10:9; Marcos 16:16; 2 Corintios 5:17', answers: [
    ['Es por gracia mediante la fe', ['gracia', 'fe', 'gracia mediante la fe'], 25],
    ['Es un regalo de Dios por medio de Cristo', ['regalo de dios', 'cristo', 'don de dios'], 20],
    ['Debemos arrepentirnos', ['arrepentimiento', 'arrepentirse'], 17],
    ['Debemos creer en Jesús', ['creer en jesus', 'fe en jesus'], 15],
    ['Debemos confesar nuestra fe y bautizarnos', ['confesar', 'bautismo', 'bautizarse'], 13],
    ['La vida cambia y produce buenas obras', ['nueva criatura', 'buenas obras', 'vida nueva'], 10]
  ]},
  { question: '¿Qué enseña la Biblia sobre el sábado?', reference: 'Génesis 2:1–3; Éxodo 20:8–11; Isaías 58:13–14; Marcos 2:27–28; Lucas 4:16', answers: [
    ['Dios lo bendijo y lo santificó', ['bendijo', 'santifico', 'bendecido'], 25],
    ['Es el séptimo día', ['septimo dia', 'dia septimo'], 20],
    ['Debemos recordarlo y guardarlo santo', ['recordar', 'guardar santo', 'santificar'], 17],
    ['Es un día para descansar de nuestras labores', ['descansar', 'reposo', 'no trabajar'], 15],
    ['Es un día para adorar y hacer el bien', ['adorar', 'hacer el bien', 'culto'], 13],
    ['Jesús es Señor del sábado y fue hecho para el ser humano', ['señor del sabado', 'hecho para el hombre', 'para el ser humano'], 10]
  ]},
  { question: '¿Qué debe hacer un cristiano para crecer espiritualmente?', reference: 'Hechos 2:42; 1 Tesalonicenses 5:17; 2 Timoteo 3:16–17; Juan 15:4–5; Hebreos 10:24–25; Salmo 119:105', answers: [
    ['Estudiar la Palabra de Dios', ['estudiar la biblia', 'palabra de dios', 'leer la biblia'], 25],
    ['Orar constantemente', ['orar', 'oracion', 'orar siempre'], 20],
    ['Permanecer en Cristo', ['permanecer en cristo', 'cristo', 'vid'], 17],
    ['Reunirse con otros creyentes', ['reunirse', 'congregarse', 'iglesia'], 15],
    ['Practicar lo aprendido', ['practicar', 'obedecer', 'hacer la palabra'], 13],
    ['Compartir la fe con otros', ['compartir la fe', 'testificar', 'evangelizar'], 10]
  ]},
  { question: '¿Qué características debe mostrar el pueblo de Dios en el tiempo del fin?', reference: 'Apocalipsis 14:12; Mateo 24:14; Apocalipsis 18:1–4; Juan 14:15; 1 Tesalonicenses 4:16–17; 2 Pedro 3:11–14', answers: [
    ['Guardar los mandamientos de Dios', ['mandamientos', 'guardar los mandamientos'], 25],
    ['Tener la fe de Jesús', ['fe de jesus', 'fe en jesus'], 20],
    ['Predicar el evangelio a todo el mundo', ['predicar', 'evangelio a todo el mundo'], 17],
    ['Salir de la confusión espiritual y permanecer fiel', ['salir de babilonia', 'fiel', 'confusion espiritual'], 15],
    ['Esperar la segunda venida de Cristo', ['segunda venida', 'esperar a jesus', 'venida de cristo'], 13],
    ['Vivir en santidad y preparación', ['santidad', 'preparacion', 'vida santa'], 10]
  ]},
  { question: '¿Qué enseña la Biblia sobre la muerte?', reference: 'Eclesiastés 9:5–6; Salmo 146:4; Juan 11:11–14; Daniel 12:2; 1 Tesalonicenses 4:13–16; Juan 5:28–29', answers: [
    ['Los muertos no saben nada', ['no saben nada', 'nada saben', 'inconscientes'], 25],
    ['Los pensamientos terminan al morir', ['pensamientos perecen', 'terminan los pensamientos'], 20],
    ['Jesús comparó la muerte con un sueño', ['sueño', 'dormir', 'duerme'], 17],
    ['Habrá una resurrección', ['resurreccion', 'resucitar'], 15],
    ['Jesús llamará a los muertos de sus sepulcros', ['sepulcros', 'tumbas', 'voz de jesus'], 13],
    ['La esperanza del cristiano está en Cristo', ['esperanza en cristo', 'cristo es la esperanza'], 10]
  ]},
  { question: '¿Qué principios bíblicos debe seguir un cristiano con su salud?', reference: '1 Corintios 6:19–20; 1 Corintios 10:31; Génesis 1:29; Levítico 11:1–23; Proverbios 20:1; 3 Juan 1:2', answers: [
    ['Cuidar el cuerpo como templo del Espíritu Santo', ['templo del espiritu', 'cuidar el cuerpo'], 25],
    ['Glorificar a Dios en todo lo que hacemos', ['glorificar a dios', 'gloria de dios'], 20],
    ['Practicar dominio propio', ['dominio propio', 'templanza', 'moderacion'], 17],
    ['Preferir una alimentación saludable', ['alimentacion saludable', 'frutas', 'vegetales', 'plantas'], 15],
    ['Evitar lo que perjudica el cuerpo', ['evitar lo dañino', 'no contaminar el cuerpo', 'perjudica'], 13],
    ['Cuidar el descanso y el bienestar', ['descanso', 'bienestar', 'salud'], 10]
  ]},
  { question: '¿Cómo debe administrar un cristiano las bendiciones que Dios le da?', reference: 'Génesis 1:28; Malaquías 3:10; Mateo 25:14–30; Lucas 16:10–13; 2 Corintios 9:6–8; 1 Pedro 4:10', answers: [
    ['Reconocer que todo pertenece a Dios', ['todo pertenece a dios', 'dueño es dios'], 25],
    ['Ser fiel con los diezmos y las ofrendas', ['diezmos', 'ofrendas', 'diezmo'], 20],
    ['Administrar con responsabilidad', ['responsabilidad', 'buen administrador', 'fiel'], 17],
    ['Ayudar a los necesitados', ['ayudar necesitados', 'pobres', 'necesitados'], 15],
    ['Usar los talentos para servir', ['talentos', 'servir', 'dones'], 13],
    ['Dar con alegría y generosidad', ['alegria', 'generosidad', 'dar con alegria'], 10]
  ]}
];

const state = { round: 0, scores: { 1: 0, 2: 0 }, bank: 0, activeTeam: 1, roundOwner: 1, errors: 0, stealMode: false, roundOver: false, revealed: new Set() };
const $ = id => document.getElementById(id);
const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, '').trim();
const current = () => rounds[state.round];
let audioContext = null;
let soundEnabled = false;

function activateSound() {
  audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
  if (audioContext.state === 'suspended') audioContext.resume();
  soundEnabled = true;
  $('soundButton').textContent = '🔊';
  $('soundButton').classList.add('active');
  playTone(660, 0.08, 'sine', 0.04);
}

function playTone(frequency, duration, type = 'sine', volume = 0.08, delay = 0) {
  if (!soundEnabled || !audioContext) return;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = type; oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(volume, audioContext.currentTime + delay + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + delay + duration);
  oscillator.connect(gain); gain.connect(audioContext.destination);
  oscillator.start(audioContext.currentTime + delay); oscillator.stop(audioContext.currentTime + delay + duration + 0.03);
}

function playCorrect() {
  playTone(523, 0.14, 'sine', 0.06); playTone(659, 0.14, 'sine', 0.06, 0.11); playTone(784, 0.22, 'sine', 0.07, 0.22);
}

function playWrong() {
  playTone(220, 0.22, 'square', 0.05); playTone(150, 0.3, 'square', 0.05, 0.19);
}

function playSteal() {
  playTone(392, 0.12, 'triangle', 0.06); playTone(523, 0.12, 'triangle', 0.06, 0.12); playTone(659, 0.3, 'triangle', 0.07, 0.24);
}

function render() {
  const q = current();
  $('roundNumber').textContent = state.round + 1;
  $('totalRounds').textContent = rounds.length;
  $('questionNumber').textContent = state.round + 1;
  $('questionText').textContent = q.question;
  $('referenceText').textContent = `Referencia para la conductora: ${q.reference}`;
  $('scoreOne').textContent = state.scores[1]; $('scoreTwo').textContent = state.scores[2]; $('roundBank').textContent = state.bank;
  $('answersBoard').innerHTML = q.answers.map((a, i) => `<div class="answer-card ${state.revealed.has(i) ? 'revealed' : ''}"><span class="slot">${i + 1}</span><span class="hidden-answer">${state.revealed.has(i) ? a[0] : 'Respuesta oculta'}</span><span class="answer-points">${state.revealed.has(i) ? a[2] : '•••'}</span></div>`).join('');
  $('activeTeam').value = state.activeTeam; $('turnStatus').textContent = `Responde Equipo ${state.activeTeam} · ${$('participantSelect').value}`;
  $('stealButton').disabled = state.errors < 2 || state.stealMode;
  $('failedStealButton').disabled = !state.stealMode;
  $('saveRoundButton').disabled = state.revealed.size !== q.answers.length && !state.roundOver;
}

function message(text, type = '') { $('message').textContent = text; $('message').className = `message ${type}`; }
function findAnswer(text) { const value = normalize(text); return current().answers.findIndex(a => !state.revealed.has(current().answers.indexOf(a)) && a[1].some(alias => value === normalize(alias) || value.includes(normalize(alias)))); }

function searchAnswer() {
  const input = $('answerInput'); const index = findAnswer(input.value); if (!input.value.trim()) return message('Escribe una respuesta antes de buscar.', 'bad');
  if (index === -1) { message(state.stealMode ? 'Robo fallido: esa respuesta no está en el tablero.' : 'No está en el tablero. Puedes marcar un error.', 'bad'); return; }
  state.revealed.add(index); const points = current().answers[index][2]; state.bank += points; input.value = '';
  playCorrect();
  message(`¡Correcto! ${current().answers[index][0]} suma ${points} puntos al banco.`, 'good'); render();
  if (state.stealMode) { state.scores[state.activeTeam] += state.bank; message(`¡Robo correcto! Equipo ${state.activeTeam} gana ${state.bank} puntos.`, 'good'); state.bank = 0; state.stealMode = false; state.roundOver = true; render(); }
}
function markError() { if (state.stealMode) return message('En el robo debes buscar una respuesta o marcar robo fallido.', 'bad'); playWrong(); state.errors++; message(`Strike ${state.errors}.`, 'bad'); if (state.errors >= 2) message('¡Segundo strike! Pulsa “Robo de puntos” para pasar el turno.', 'bad'); render(); }
function startSteal() { if (state.errors < 2) return; playSteal(); state.stealMode = true; state.activeTeam = state.roundOwner === 1 ? 2 : 1; message(`Robo de puntos: responde el Equipo ${state.activeTeam}.`); render(); }
function failedSteal() { playWrong(); state.scores[state.roundOwner] += state.bank; message(`Robo fallido. Los puntos regresan al Equipo ${state.roundOwner}.`); state.bank = 0; state.stealMode = false; state.roundOver = true; render(); }
function nextRound() { if (!state.roundOver && state.revealed.size === current().answers.length) state.scores[state.roundOwner] += state.bank; if (state.round >= rounds.length - 1) { state.bank = 0; render(); message(`¡Juego terminado! Ganó el Equipo ${state.scores[1] >= state.scores[2] ? 1 : 2}.`, 'good'); $('saveRoundButton').disabled = true; return; } state.round++; state.bank = 0; state.errors = 0; state.stealMode = false; state.roundOver = false; state.revealed = new Set(); state.activeTeam = state.round % 2 === 0 ? 1 : 2; state.roundOwner = state.activeTeam; message('Nueva ronda. Escribe la respuesta del participante.'); render(); }
function resetRound() { state.bank = 0; state.errors = 0; state.stealMode = false; state.roundOver = false; state.revealed = new Set(); state.activeTeam = state.roundOwner; message('La ronda fue reiniciada.'); render(); }
function resetGame() { state.round = 0; state.scores = { 1: 0, 2: 0 }; state.activeTeam = 1; state.roundOwner = 1; resetRound(); }

$('searchButton').addEventListener('click', searchAnswer); $('answerInput').addEventListener('keydown', e => { if (e.key === 'Enter') searchAnswer(); });
$('soundButton').addEventListener('click', activateSound);
$('errorButton').addEventListener('click', markError); $('stealButton').addEventListener('click', startSteal);
$('failedStealButton').addEventListener('click', failedSteal); $('saveRoundButton').addEventListener('click', nextRound); $('resetRoundButton').addEventListener('click', resetRound); $('resetGameButton').addEventListener('click', resetGame);
$('activeTeam').addEventListener('change', e => { state.activeTeam = Number(e.target.value); render(); }); $('participantSelect').addEventListener('change', render);
render();
