import Phaser from 'phaser';
import SaveSystem from '../systems/SaveSystem.js';
import { VisualEffects } from '../utils/VisualEffects.js';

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
    
    // Fondo atmosférico
    VisualEffects.createDarkBackground(this);
    
    // Escenario procedural del apartamento
    VisualEffects.createProceduralApartment(this);
    
    // Overlay VHS (sin viñeta circular)
    VisualEffects.createVhsOverlay(this);
    
    // Partículas rojas sutiles
    VisualEffects.createRedParticles(this);
    
    // Título del nivel con fade in
    VisualEffects.createLevelTitle(
      this,
      'NIVEL 1: APARTAMENTO DE ADRIÁN',
      'Tutorial'
    );
    
    // Panel de instrucciones
    VisualEffects.createInstructionPanel(
      this,
      'Usa WASD o flechas para moverte | ESC para volver al menú',
      this.scale.width / 2,
      this.scale.height - 80,
      700
    );
    
    // Crear paredes con colisión física (interior del apartamento)
    this.createApartmentWalls();
    
    // Guardar progreso
    this.saveSystem.updateLevel('TutorialApartmentScene');

    // Tecla ESC para volver al menú
    this.input.keyboard.on('keydown-ESC', () => {
      this.returnToMenu();
    });

    // Crear jugador mejorado
    this.createPlayer();
  }

  createApartmentWalls() {
    // Límites del apartamento (basados en createProceduralApartment)
    // Paredes: outer rect at (100, 60) size (width-200, height-120)
    // Wall thickness: 18px → interior starts at (118, 78) ends at (1162, 642)
    const w = this.scale.width;
    const h = this.scale.height;
    
    this.walls = this.physics.add.staticGroup();
    
    // Pared superior
    const topWall = this.add.rectangle(w / 2, 69, w - 200, 18, 0x000000, 0);
    this.physics.add.existing(topWall, true);
    this.walls.add(topWall);
    
    // Pared inferior
    const bottomWall = this.add.rectangle(w / 2, h - 69, w - 200, 18, 0x000000, 0);
    this.physics.add.existing(bottomWall, true);
    this.walls.add(bottomWall);
    
    // Pared izquierda
    const leftWall = this.add.rectangle(109, h / 2, 18, h - 120, 0x000000, 0);
    this.physics.add.existing(leftWall, true);
    this.walls.add(leftWall);
    
    // Pared derecha
    const rightWall = this.add.rectangle(w - 109, h / 2, 18, h - 120, 0x000000, 0);
    this.physics.add.existing(rightWall, true);
    this.walls.add(rightWall);
  }

  createPlayer() {
    // Jugador profesional (silueta humanoide top-down)
    const { hitbox, charGfx } = VisualEffects.createPlayerCharacter(
      this,
      this.scale.width / 2,
      this.scale.height / 2 + 100
    );
    this.player = hitbox;
    this.playerGfx = charGfx;
    
    // Colisión con las paredes del apartamento
    this.physics.add.collider(this.player, this.walls);
    
    // Controles básicos
    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D
    });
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
    
    // Flash rojo
    VisualEffects.createRedFlash(this, 150);
    
    // Shake de cámara
    VisualEffects.cameraShake(this, 0.003, 150);
    
    // Fade out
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
