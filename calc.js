// 1. Gli elementi della pagina
const display = document.getElementById('display');
const tastiera = document.getElementById('tastiera');
// 2. Lo stato della calcolatrice: ciò che è stato scritto
let espressione = '0';
let calcoloEseguito = false; // vero subito dopo il tasto =
const CIFRE = '0123456789';
// 3. Il display mostra l'espressione con i simboli della calcolatrice
function aggiornaDisplay() {
display.textContent = espressione.replaceAll('*', '×').replaceAll('/',
'÷').replaceAll('-', '−');
}
// 4. Il calcolo
function calcola() {
try {
const risultato = eval(espressione.replaceAll(',', '.'));
if (!Number.isFinite(risultato)) {
throw new Error('risultato non valido');
}
// al massimo dieci cifre dopo la virgola
const arrotondato = Number(risultato.toFixed(10));
espressione = String(arrotondato).replace('.', ',');
} catch (errore) {
espressione = 'Errore';
}
calcoloEseguito = true;
}
// 5. Riceve il valore di un tasto e aggiorna lo stato
function gestisciTasto(valore) {
// Dopo un risultato: una cifra, una virgola o una parentesi aperta cominciano
// un calcolo nuovo, un operatore continua dal risultato. Dopo un errore si ricomincia.
if (calcoloEseguito) {
if ((CIFRE + ',(').includes(valore) || espressione === 'Errore') {
espressione = '0';
}
calcoloEseguito = false;
}
switch (valore) {
case '=':
calcola();
break;
case 'C':
espressione = '0';
break;
case 'BKSP':
if (espressione.length > 1) {
espressione = espressione.slice(0, -1);
} else {
espressione = '0';
}
break;
case ',':
if (!espressione.includes(',')) {
espressione = espressione + ',';
}
break;
default:
if (espressione === '0' || espressione === 'Errore') {
espressione = valore;
} else {
espressione = espressione + valore;
}
break;
}
aggiornaDisplay();
}
// 6. I clic: un solo ascoltatore per tutta la tastiera
tastiera.addEventListener('click', function (event) {
if (event.target.matches('button')) {
gestisciTasto(event.target.dataset.value);
}
});
aggiornaDisplay();
