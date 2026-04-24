import Phaser from 'phaser';
import { VisualEffects } from '../utils/VisualEffects.js';

class HardwareStoreScene extends Phaser.Scene {
  constructor() {
    super({ key: 'HardwareStoreScene' });
  }

  create() {
    console.log('HardwareStoreScene: Nivel 3 - Ferretería (Jorge Eliécer Gaitán)');
    
    // Efectos globales
    VisualEffects.applyGlobalEffects(this);
    
    // Escenario procedural: ferretería
    VisualEffects.createProceduralHardwareStore(this);
    
    // Título del nivel
    VisualEffects.createLevelTitle(
      this,
      'NIVEL 3: FERRETERÍA',
      'Jorge Eliécer Gaitán'
    );
    
    // Panel de instrucciones
    VisualEffects.createInstructionPanel(
      this,
      'ESC para volver al menú',
      this.scale.width / 2,
      this.scale.height - 50,
      400
    );
    
    // Tecla ESC
    this.input.keyboard.on('keydown-ESC', () => {
      this.returnToMenu();
    });
  }

  returnToMenu() {
    VisualEffects.createRedFlash(this, 150);
    this.cameras.main.fadeOut(300, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      const gameContainer = document.getElementById('game-container');
      const menuContainer = document.getElementById('menu-container');
      if (gameContainer && menuContainer) {
        gameContainer.classList.remove('active');
        menuContainer.style.display = 'block';
        if (this.game) this.game.destroy(true);
      }
    });
  }
}

export default HardwareStoreScene;
