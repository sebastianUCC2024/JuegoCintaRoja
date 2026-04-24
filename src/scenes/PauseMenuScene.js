import Phaser from 'phaser';

class PauseMenuScene extends Phaser.Scene {
  constructor() {
    super('PauseMenuScene');
  }

  init(data) {
    this.parentSceneKey = data.parentScene;
  }

  create() {
    const { width, height } = this.scale;

    // Overlay oscuro
    const bg = this.add.graphics();
    bg.fillStyle(0x000000, 0.85);
    bg.fillRect(0, 0, width, height);
    
    // Ruido estático de fondo muy sutil
    this.createStaticNoise(width, height);

    // Título de pausa
    this.add.text(width / 2, height / 2 - 100, 'PAUSA', {
      fontFamily: 'Arial',
      fontSize: '48px',
      color: '#ff3838',
      fontStyle: 'bold',
      letterSpacing: 10
    }).setOrigin(0.5);

    // Opciones del menú
    this.createButton(width / 2, height / 2 + 20, 'REANUDAR', () => this.resumeGame());
    this.createButton(width / 2, height / 2 + 80, 'ABANDONAR', () => this.quitGame());

    // Tecla ESC para reanudar rápido
    this.input.keyboard.on('keydown-ESC', () => this.resumeGame());
  }

  createButton(x, y, text, callback) {
    const btn = this.add.text(x, y, text, {
      fontFamily: 'Arial',
      fontSize: '24px',
      color: '#aaaaaa'
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    btn.on('pointerover', () => {
      btn.setColor('#ffffff');
      btn.setStroke('#ff3838', 2);
    });

    btn.on('pointerout', () => {
      btn.setColor('#aaaaaa');
      btn.setStroke('#000000', 0);
    });

    btn.on('pointerdown', callback);
  }

  resumeGame() {
    this.scene.resume(this.parentSceneKey);
    this.scene.stop();
  }

  quitGame() {
    this.scene.stop(this.parentSceneKey);
    this.scene.stop();
    // Restablecer UI DOM
    document.getElementById('game-container').classList.remove('active');
    document.getElementById('menu-container').style.display = 'flex';
  }

  createStaticNoise(width, height) {
    const staticGfx = this.add.graphics();
    staticGfx.setAlpha(0.1);
    
    this.time.addEvent({
      delay: 50,
      callback: () => {
        staticGfx.clear();
        staticGfx.fillStyle(0xffffff, 1);
        for (let i = 0; i < 100; i++) {
          staticGfx.fillRect(Math.random() * width, Math.random() * height, Math.random() * 10, Math.random() * 2);
        }
      },
      loop: true
    });
  }
}

export default PauseMenuScene;
