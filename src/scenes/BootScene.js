import Phaser from 'phaser';

/**
 * BootScene - Primera escena que se ejecuta
 * Inicializa configuraciones básicas del juego
 */
class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload() {
    // Configurar el loader
    this.load.setPath('assets/');
  }

  create() {
    console.log('BootScene: Iniciando CINTA ROJA...');
    
    // Configurar el juego
    this.setupGame();
    
    // Ir directamente a PreloadScene
    this.scene.start('PreloadScene');
  }

  setupGame() {
    // Configurar input
    this.input.mouse.disableContextMenu();
    
    // Configurar física
    this.physics.world.setBounds(0, 0, 1280, 720);
    
    console.log('BootScene: Configuración completada');
  }
}

export default BootScene;
