import Phaser from 'phaser';

/**
 * PreloadScene - Carga todos los assets del juego
 */
class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreloadScene' });
  }

  preload() {
    // Crear barra de carga
    this.createLoadingBar();
    
    // Cargar assets del menú principal
    this.loadMenuAssets();
    
    // Cargar assets del tutorial
    this.loadTutorialAssets();
    
    // TODO: Cargar assets de otros niveles
  }

  createLoadingBar() {
    const width = 400;
    const height = 30;
    const x = (1280 - width) / 2;
    const y = (720 - height) / 2;

    // Fondo de la barra
    const progressBox = this.add.graphics();
    progressBox.fillStyle(0x222222, 0.8);
    progressBox.fillRect(x, y, width, height);

    // Barra de progreso
    const progressBar = this.add.graphics();

    // Texto de carga
    const loadingText = this.add.text(640, 320, 'CARGANDO...', {
      fontFamily: 'Arial',
      fontSize: '24px',
      color: '#ffffff'
    }).setOrigin(0.5);

    const percentText = this.add.text(640, 360, '0%', {
      fontFamily: 'Arial',
      fontSize: '18px',
      color: '#888888'
    }).setOrigin(0.5);

    // Actualizar barra de progreso
    this.load.on('progress', (value) => {
      progressBar.clear();
      progressBar.fillStyle(0xff0000, 1);
      progressBar.fillRect(x + 5, y + 5, (width - 10) * value, height - 10);
      percentText.setText(Math.floor(value * 100) + '%');
    });

    this.load.on('complete', () => {
      progressBar.destroy();
      progressBox.destroy();
      loadingText.destroy();
      percentText.destroy();
    });
  }

  loadMenuAssets() {
    console.log('PreloadScene: Cargando assets del menú...');
    
    // Intentar cargar assets del menú (si existen)
    const menuPath = 'assets/ui/menu/';
    
    // Fondo
    this.load.image('bg_menu', menuPath + 'bg_menu.png');
    
    // Logo y decoraciones
    this.load.image('logo_cinta_roja', menuPath + 'logo_cinta_roja.png');
    this.load.image('linea_roja', menuPath + 'linea_roja.png');
    this.load.image('cinta_roja', menuPath + 'cinta_roja.png');
    
    // Botones y UI
    this.load.spritesheet('btns_menu', menuPath + 'btns_menu.png', {
      frameWidth: 200,
      frameHeight: 50
    });
    
    this.load.spritesheet('selector', menuPath + 'selector.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    
    this.load.spritesheet('icons_menu', menuPath + 'icons_menu.png', {
      frameWidth: 48,
      frameHeight: 48
    });
    
    // Efectos
    this.load.image('panel_opciones', menuPath + 'panel_opciones.png');
    this.load.image('vhs_overlay', menuPath + 'vhs_overlay.png');
    this.load.image('timestamp_vhs', menuPath + 'timestamp_vhs.png');
    
    // Fuente (si usas bitmap font)
    // this.load.bitmapFont('pixelify', 'assets/ui/fonts/pixelify_sans.png', 'assets/ui/fonts/pixelify_sans.xml');
    
    // Manejar errores de carga (assets que no existen aún)
    this.load.on('loaderror', (file) => {
      console.warn(`Asset no encontrado: ${file.key} - Usando placeholder`);
    });
  }

  loadTutorialAssets() {
    console.log('PreloadScene: Cargando assets del tutorial...');
  }

  create() {
    console.log('PreloadScene: Assets cargados');
    
    // NO ir al menú de Phaser, esperar a que el usuario inicie desde el menú HTML
    // El juego se iniciará desde main.js cuando el usuario haga click en Nueva Partida
  }
}

export default PreloadScene;
