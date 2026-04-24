import Phaser from 'phaser';
import { VisualEffects } from '../utils/VisualEffects.js';

class IndustrialZoneScene extends Phaser.Scene {
  constructor() {
    super({ key: 'IndustrialZoneScene' });
  }

  create() {
    console.log('IndustrialZoneScene: Nivel 5 - Zona industrial (Camilo Cifuentes)');
    
    // Efectos globales
    VisualEffects.applyGlobalEffects(this);
    
    // Escenario procedural: zona industrial
    VisualEffects.createProceduralIndustrialZone(this);
    
    // Niebla industrial
    VisualEffects.createProceduralFog(this, 0x1a1f24, 0.12);
    
    // Título del nivel
    VisualEffects.createLevelTitle(
      this,
      'NIVEL 5: ZONA INDUSTRIAL',
      'Camilo Cifuentes'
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

export default IndustrialZoneScene;
