import Phaser from 'phaser';
import { VisualEffects } from '../utils/VisualEffects.js';

class VHSOperatorScene extends Phaser.Scene {
  constructor() {
    super({ key: 'VHSOperatorScene' });
  }

  create() {
    console.log('VHSOperatorScene: Nivel 10 - VHS / Recuerdo 2 (El Operador)');
    
    // Fondo oscuro
    VisualEffects.createDarkBackground(this);
    
    // Escenario procedural: memoria VHS INTENSA
    VisualEffects.createProceduralMemorySideLevel(this, true);
    
    // VHS overlay
    VisualEffects.createVhsOverlay(this);
    
    // Partículas rojas (más intensas)
    VisualEffects.createRedParticles(this);
    
    // --- Silueta de El Operador ---
    this.createOperatorSilhouette();
    
    // Título del nivel
    VisualEffects.createLevelTitle(
      this,
      'NIVEL 10: EL OPERADOR',
      '[ CINTA CORRUPTA ]'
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

  createOperatorSilhouette() {
    const { width, height } = this.scale;
    const opG = this.add.graphics();
    opG.setDepth(80);
    
    const cx = width / 2;
    const cy = height * 0.45;
    
    // Figura oscura alta
    opG.fillStyle(0x000000, 0.7);
    // Cuerpo (rectángulo alto)
    opG.fillRect(cx - 20, cy - 30, 40, 100);
    // Cabeza
    opG.fillCircle(cx, cy - 40, 16);
    // Hombros
    opG.fillRect(cx - 30, cy - 25, 60, 15);
    
    // Ojos rojos
    const eyeG = this.add.graphics();
    eyeG.setDepth(81);
    eyeG.fillStyle(0xff0000, 0.8);
    eyeG.fillCircle(cx - 6, cy - 42, 2);
    eyeG.fillCircle(cx + 6, cy - 42, 2);
    // Glow ojos
    eyeG.fillStyle(0xff0000, 0.15);
    eyeG.fillCircle(cx - 6, cy - 42, 12);
    eyeG.fillCircle(cx + 6, cy - 42, 12);
    
    // Aura oscura alrededor
    opG.fillStyle(0x2a0000, 0.08);
    opG.fillCircle(cx, cy, 80);
    opG.fillStyle(0x000000, 0.05);
    opG.fillCircle(cx, cy, 120);
    
    // Parpadeo de ojos
    this.tweens.add({
      targets: eyeG,
      alpha: 0.1,
      duration: 3000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    
    // Temblor de la silueta
    this.time.addEvent({
      delay: 4000 + Math.random() * 3000,
      callback: () => {
        this.tweens.add({
          targets: opG,
          x: (Math.random() - 0.5) * 8,
          duration: 50,
          yoyo: true,
          repeat: 2,
          onComplete: () => opG.setX(0)
        });
      },
      loop: true
    });
  }

  returnToMenu() {
    VisualEffects.createRedFlash(this, 150);
    VisualEffects.cameraShake(this, 0.008, 200);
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

export default VHSOperatorScene;
