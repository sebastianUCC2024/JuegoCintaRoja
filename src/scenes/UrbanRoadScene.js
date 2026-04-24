import Phaser from 'phaser';
import { VisualEffects } from '../utils/VisualEffects.js';

class UrbanRoadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'UrbanRoadScene' });
  }

  create() {
    console.log('UrbanRoadScene: Nivel 9 - Carretera urbana (Tomás Vera)');
    
    // Efectos globales
    VisualEffects.applyGlobalEffects(this);
    
    // Escenario procedural: carretera urbana
    VisualEffects.createProceduralUrbanRoad(this);
    
    // Lluvia ligera
    VisualEffects.createProceduralRain(this, 0.6);
    
    // Título del nivel
    VisualEffects.createLevelTitle(
      this,
      'NIVEL 9: CARRETERA URBANA',
      'Tomás Vera'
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

export default UrbanRoadScene;
