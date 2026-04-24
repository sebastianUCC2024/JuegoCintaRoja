import Phaser from 'phaser';
import SaveSystem from '../systems/SaveSystem.js';

/**
 * TutorialApartmentScene - Nivel 1: Apartamento de Adrián
 * Tutorial básico del juego con vista superior
 */
class TutorialApartmentScene extends Phaser.Scene {
  constructor() {
    super({ key: 'TutorialApartmentScene' });
    this.saveSystem = new SaveSystem();
  }

  init(data) {
    this.saveData = data.saveData || null;
  }

  create() {
    console.log('TutorialApartmentScene: Apartamento de Adrián');
    
    // Fondo temporal
    this.add.rectangle(640, 360, 1280, 720, 0x1a1a2e);
    
    // Título del nivel
    const title = this.add.text(640, 100, 'NIVEL 1: APARTAMENTO DE ADRIÁN', {
      fontFamily: 'Arial',
      fontSize: '32px',
      color: '#ff0000',
      stroke: '#000000',
      strokeThickness: 4
    }).setOrigin(0.5);

    // Fade in del título
    title.setAlpha(0);
    this.tweens.add({
      targets: title,
      alpha: 1,
      duration: 1000,
      onComplete: () => {
        this.time.delayedCall(2000, () => {
          this.tweens.add({
            targets: title,
            alpha: 0,
            duration: 1000,
            onComplete: () => title.destroy()
          });
        });
      }
    });

    // Instrucciones temporales
    this.add.text(640, 360, 'Tutorial en construcción\n\nPresiona ESC para volver al menú', {
      fontFamily: 'Arial',
      fontSize: '24px',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);

    // Guardar progreso
    this.saveSystem.updateLevel('TutorialApartmentScene');

    // Tecla ESC para volver al menú
    this.input.keyboard.on('keydown-ESC', () => {
      this.returnToMenu();
    });

    // Crear placeholder del jugador
    this.createPlayer();
  }

  createPlayer() {
    // Placeholder del jugador (cuadrado rojo)
    this.player = this.add.rectangle(640, 500, 32, 32, 0xff0000);
    this.physics.add.existing(this.player);
    
    // Controles básicos
    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D
    });

    // Instrucciones de movimiento
    this.add.text(640, 600, 'Usa WASD o flechas para moverte', {
      fontFamily: 'Arial',
      fontSize: '18px',
      color: '#888888',
      align: 'center'
    }).setOrigin(0.5);
  }

  update() {
    if (!this.player || !this.player.body) return;

    const speed = 200;
    const body = this.player.body;

    // Resetear velocidad
    body.setVelocity(0);

    // Movimiento
    if (this.cursors.left.isDown || this.wasd.left.isDown) {
      body.setVelocityX(-speed);
    } else if (this.cursors.right.isDown || this.wasd.right.isDown) {
      body.setVelocityX(speed);
    }

    if (this.cursors.up.isDown || this.wasd.up.isDown) {
      body.setVelocityY(-speed);
    } else if (this.cursors.down.isDown || this.wasd.down.isDown) {
      body.setVelocityY(speed);
    }

    // Normalizar velocidad diagonal
    if (body.velocity.x !== 0 && body.velocity.y !== 0) {
      body.velocity.normalize().scale(speed);
    }
  }

  returnToMenu() {
    console.log('Volviendo al menú principal...');
    this.cameras.main.fadeOut(300, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      // Destruir el juego de Phaser y volver al menú HTML
      const gameContainer = document.getElementById('game-container');
      const menuContainer = document.getElementById('menu-container');
      
      if (gameContainer && menuContainer) {
        gameContainer.classList.remove('active');
        menuContainer.style.display = 'block';
        
        // Destruir la instancia de Phaser
        if (this.game) {
          this.game.destroy(true);
        }
      }
    });
  }
}

export default TutorialApartmentScene;
