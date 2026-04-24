import Phaser from 'phaser';
import { VisualEffects } from '../utils/VisualEffects.js';

class VHSMemoryOneScene extends Phaser.Scene {
  constructor() {
    super({ key: 'VHSMemoryOneScene' });
  }

  create() {
    console.log('VHSMemoryOneScene: Nivel 7 - VHS / Recuerdo 1');
    
    // Fondo oscuro base
    VisualEffects.createDarkBackground(this);
    
    // Escenario procedural: memoria VHS lateral
    VisualEffects.createProceduralMemorySideLevel(this, false);
    
    // VHS overlay (agresivo)
    VisualEffects.createVhsOverlay(this);
    
    // Partículas rojas
    VisualEffects.createRedParticles(this);
    
    // Título del nivel
    VisualEffects.createLevelTitle(
      this,
      'NIVEL 7: RECUERDO VHS',
      '[ REPRODUCIENDO... ]'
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

export default VHSMemoryOneScene;
