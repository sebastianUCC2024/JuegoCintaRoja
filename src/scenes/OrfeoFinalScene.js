import Phaser from 'phaser';
import { VisualEffects } from '../utils/VisualEffects.js';

class OrfeoFinalScene extends Phaser.Scene {
  constructor() {
    super({ key: 'OrfeoFinalScene' });
  }

  create() {
    console.log('OrfeoFinalScene: Nivel 11 - Edificio Orfeo / Incendio final');
    
    // Efectos globales
    VisualEffects.applyGlobalEffects(this);
    
    // Escenario procedural: interior Orfeo quemado
    VisualEffects.createProceduralOrfeoInterior(this);
    
    // Pasillo de fuego
    VisualEffects.createProceduralFireHallway(this);
    
    // Título del nivel (épico)
    VisualEffects.createLevelTitle(
      this,
      'NIVEL FINAL: EDIFICIO ORFEO',
      'El incendio'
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
    
    // Efectos especiales de fuego
    this.addFireEffects();
  }

  addFireEffects() {
    // Flash rojo periódico (como explosiones lejanas)
    this.time.addEvent({
      delay: 8000 + Math.random() * 5000,
      callback: () => {
        VisualEffects.createRedFlash(this, 200);
        VisualEffects.cameraShake(this, 0.004, 300);
      },
      loop: true
    });
  }

  returnToMenu() {
    VisualEffects.createRedFlash(this, 200);
    VisualEffects.cameraShake(this, 0.01, 300);
    this.cameras.main.fadeOut(500, 42, 0, 0); // Fade rojo oscuro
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

export default OrfeoFinalScene;
