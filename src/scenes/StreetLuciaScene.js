import Phaser from 'phaser';
import { VisualEffects } from '../utils/VisualEffects.js';

class StreetLuciaScene extends Phaser.Scene {
  constructor() {
    super({ key: 'StreetLuciaScene' });
  }

  create() {
    console.log('StreetLuciaScene: Nivel 2 - Calle lluviosa (Lucía Torres)');
    
    // Efectos globales
    VisualEffects.applyGlobalEffects(this);
    
    // Escenario procedural: calle oscura
    VisualEffects.createProceduralStreet(this);
    
    // Lluvia procedural
    VisualEffects.createProceduralRain(this, 1.2);
    
    // Niebla sutil
    VisualEffects.createProceduralFog(this, 0x1a1f24, 0.1);
    
    // Título del nivel
    VisualEffects.createLevelTitle(
      this,
      'NIVEL 2: CALLE LLUVIOSA',
      'Lucía Torres'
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

export default StreetLuciaScene;
