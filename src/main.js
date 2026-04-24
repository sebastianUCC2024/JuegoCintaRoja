import './style.css';
import SaveSystem from './systems/SaveSystem.js';

// Sistema de guardado
const saveSystem = new SaveSystem();

// Referencias DOM
const menuContainer = document.getElementById('menu-container');
const gameContainer = document.getElementById('game-container');
const optionsPanel = document.getElementById('options-panel');
const closePanel = document.getElementById('close-panel');
const continueBtn = document.getElementById('continue-btn');
const menuButtons = document.querySelectorAll('.menu-btn');

let selectedButtonIndex = 0;
let game = null;

// Actualizar timestamp VHS
function updateTimestamp() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
  
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const month = months[now.getMonth()];
  const day = String(now.getDate()).padStart(2, '0');
  const year = now.getFullYear();

  document.getElementById('vhs-time').textContent = `${ampm} ${hours}:${minutes}:${seconds}`;
  document.getElementById('vhs-date').textContent = `${month}. ${day} ${year}`;
}

setInterval(updateTimestamp, 1000);
updateTimestamp();

// Verificar si hay partida guardada
if (!saveSystem.hasSave()) {
  continueBtn.disabled = true;
}

// Navegación con teclado
function updateSelectedButton() {
  menuButtons.forEach((btn, index) => {
    if (index === selectedButtonIndex && !btn.disabled) {
      btn.focus();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (optionsPanel.classList.contains('active')) {
    if (e.key === 'Escape') {
      closeOptionsPanel();
    }
    return;
  }

  if (e.key === 'ArrowDown') {
    e.preventDefault();
    do {
      selectedButtonIndex = (selectedButtonIndex + 1) % menuButtons.length;
    } while (menuButtons[selectedButtonIndex].disabled);
    updateSelectedButton();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    do {
      selectedButtonIndex = (selectedButtonIndex - 1 + menuButtons.length) % menuButtons.length;
    } while (menuButtons[selectedButtonIndex].disabled);
    updateSelectedButton();
  } else if (e.key === 'Enter') {
    e.preventDefault();
    menuButtons[selectedButtonIndex].click();
  }
});

// Acciones de los botones
menuButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const action = btn.dataset.action;
    
    switch(action) {
      case 'new-game':
        startNewGame();
        break;
      case 'continue':
        continueGame();
        break;
      case 'options':
        openOptionsPanel();
        break;
      case 'exit':
        exitGame();
        break;
    }
  });
});

// Cerrar panel de opciones
closePanel.addEventListener('click', closeOptionsPanel);

function openOptionsPanel() {
  optionsPanel.classList.add('active');
}

function closeOptionsPanel() {
  optionsPanel.classList.remove('active');
}

async function startNewGame() {
  console.log('Iniciando nueva partida...');
  saveSystem.newGame();
  
  // Ocultar menú y mostrar juego
  menuContainer.style.display = 'none';
  gameContainer.classList.add('active');
  
  // Inicializar Phaser (importación dinámica)
  if (!game) {
    const Phaser = await import('phaser');
    const { default: gameConfig } = await import('./config/gameConfig.js');
    game = new Phaser.default.Game(gameConfig);
    
    // Listener para cuando el juego se destruya
    game.events.on('destroy', () => {
      game = null;
    });
    
    // Esperar a que cargue y luego ir al tutorial
    game.events.once('ready', () => {
      setTimeout(() => {
        if (game && game.scene) {
          game.scene.start('TutorialApartmentScene');
        }
      }, 100);
    });
  } else {
    game.scene.start('TutorialApartmentScene');
  }
}

async function continueGame() {
  console.log('Continuando partida...');
  const saveData = saveSystem.load();
  
  if (saveData) {
    menuContainer.style.display = 'none';
    gameContainer.classList.add('active');
    
    if (!game) {
      const Phaser = await import('phaser');
      const { default: gameConfig } = await import('./config/gameConfig.js');
      game = new Phaser.default.Game(gameConfig);
      
      // Listener para cuando el juego se destruya
      game.events.on('destroy', () => {
        game = null;
      });
      
      // Esperar a que Phaser esté listo
      setTimeout(() => {
        game.scene.start(saveData.currentLevel, { saveData });
      }, 100);
    } else {
      game.scene.start(saveData.currentLevel, { saveData });
    }
  }
}

function exitGame() {
  alert('No se puede cerrar el juego desde el navegador.\n\nCierra esta pestaña manualmente.');
}

console.log('CINTA ROJA - Menú principal cargado');
