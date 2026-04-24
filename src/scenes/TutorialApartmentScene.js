import Phaser from 'phaser';
import SaveSystem from '../systems/SaveSystem.js';
import InteractionSystem from '../systems/InteractionSystem.js';
import { VisualEffects } from '../utils/VisualEffects.js';

/**
 * TutorialApartmentScene - Nivel 1: Apartamento de Adrián
 * Tutorial básico del juego con vista superior
 */
class TutorialApartmentScene extends Phaser.Scene {
  constructor() {
    super({ key: 'TutorialApartmentScene' });
    this.saveSystem = new SaveSystem();
    
    // Tutorial state
    // 0 = Needs to move
    // 1 = Needs to inspect VHS
    // 2 = Needs to exit
    this.tutorialState = 0;
  }

  init(data) {
    this.saveData = data.saveData || null;
  }

  create() {
    console.log('TutorialApartmentScene: Apartamento de Adrián');
    this.tutorialState = 0;
    
    // Fondo atmosférico
    VisualEffects.createDarkBackground(this);
    VisualEffects.createProceduralApartment(this);
    
    // Pixel Art + VHS Overlay
    VisualEffects.createPixelArtEffect(this);
    VisualEffects.createVhsOverlay(this);
    VisualEffects.createRedParticles(this);
    
    // Título del nivel con fade in
    VisualEffects.createLevelTitle(
      this,
      'NIVEL 1: APARTAMENTO DE ADRIÁN',
      'El Despertar'
    );
    
    // Panel de instrucciones dinámico
    const panel = VisualEffects.createInstructionPanel(
      this,
      'OBJETIVO: Usa WASD o las Flechas para moverte.',
      this.scale.width / 2,
      this.scale.height - 30,
      600
    );
    this.instructionText = panel.panelText;
    
    // Zonas de interacción
    this.setupInteractionZones();
    
    // Texto flotante de interacción (oculto por defecto)
    this.interactPrompt = this.add.text(0, 0, '[ E ] Interactuar', {
      fontFamily: 'Arial',
      fontSize: '14px',
      color: '#ffffff',
      backgroundColor: '#00000088',
      padding: { x: 4, y: 2 }
    }).setOrigin(0.5, 1).setAlpha(0).setDepth(100);
    
    this.activeZone = null;
    this.isTransitioning = false;

    // Crear paredes con colisión física (interior del apartamento)
    this.createApartmentWalls();
    
    // Guardar progreso
    this.saveSystem.updateLevel('TutorialApartmentScene');

    // Mapeo tecla menú
    this.input.keyboard.on('keydown-ESC', () => {
      this.returnToMenu();
    });

    // Crear jugador mejorado e inicializar InteractionSystem
    this.createPlayer();
    
    // Zonas de interacción
    this.setupInteractionZones();
  }

  createPlayer() {
    // Jugador (silueta humanoide top-down)
    const { hitbox, charGfx } = VisualEffects.createPlayerCharacter(
      this,
      this.scale.width / 2,
      this.scale.height / 2
    );
    this.player = hitbox;
    this.playerGfx = charGfx;
    
    // Iniciar sistema de interacción
    this.interactionSystem = new InteractionSystem(this, this.player);
    
    // Colisión
    this.physics.add.collider(this.player, this.walls);
    
    // Controles
    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D
    });
  }

  setupInteractionZones() {
    const w = this.scale.width;
    const h = this.scale.height;
    
    this.interactionSystem.addZone({
      id: 'bed', x: 210, y: 190, radius: 50,
      message: "Mi cama. No he dormido bien en semanas."
    });

    this.interactionSystem.addZone({
      id: 'tv', x: w / 2, y: 120, radius: 50,
      message: "Solo estática... El canal muerto murmura mi nombre."
    });

    // Mural de Investigación
    this.interactionSystem.addZone({
      id: 'mural', x: w - 150, y: 360, radius: 60,
      promptText: '[ E ] Revisar el Mural de Pistas',
      callback: (scene) => {
        scene.interactionSystem.showDialogMessage("MURAL DE PISTAS: Faltan conexiones (Proximamente)");
      }
    });

    // Caja de VHS Central
    this.interactionSystem.addZone({
      id: 'vhs', x: w / 2, y: h / 2 + 80, radius: 50,
      promptText: () => this.saveSystem.getFlag('hasTape1') ? '[ E ] Ignorar caja' : '[ E ] Recoger Cinta',
      callback: (scene) => {
        if (!scene.saveSystem.getFlag('hasTape1')) {
          scene.saveSystem.setFlag('hasTape1', true);
          scene.tutorialState = 2; // Progreso tutorial
          scene.interactionSystem.showDialogMessage("He recogido mi primera cinta... Necesito ver a Lucía.");
          scene.instructionText.setText('OBJETIVO: Dirígete a la puerta (abajo) para salir a la Calle.');
          VisualEffects.createRedFlash(scene, 100);
        } else {
          scene.interactionSystem.showDialogMessage("Ya tengo la cinta. Necesito salir.");
        }
      }
    });

    // Puerta al Exterior
    this.interactionSystem.addZone({
      id: 'door', x: w / 2, y: h - 90, radius: 60,
      promptText: () => this.saveSystem.getFlag('hasTape1') ? '[ E ] Salir del Apartamento' : 'Cerrado. Debo coger la cinta primero.',
      callback: (scene) => {
        if (scene.saveSystem.getFlag('hasTape1')) {
          scene.isTransitioning = true;
          scene.changeLevel('StreetLuciaScene');
        } else {
          scene.interactionSystem.showDialogMessage("Aún no puedo irme. Debo revisar mis cintas primero.");
        }
      }
    });
  }

  createApartmentWalls() {
    const w = this.scale.width;
    const h = this.scale.height;
    
    this.walls = this.physics.add.staticGroup();
    
    // Pared superior, inferior, izquierda, derecha
    this.walls.add(this.add.rectangle(w / 2, 69, w - 200, 18, 0x000000, 0).setOrigin(0.5));
    this.walls.add(this.add.rectangle(w / 2, h - 69, w - 200, 18, 0x000000, 0).setOrigin(0.5));
    this.walls.add(this.add.rectangle(109, h / 2, 18, h - 120, 0x000000, 0).setOrigin(0.5));
    this.walls.add(this.add.rectangle(w - 109, h / 2, 18, h - 120, 0x000000, 0).setOrigin(0.5));
    
    // Hitboxes de muebles
    this.walls.add(this.add.rectangle(210, 190, 120, 180, 0, 0)); // Cama
    this.walls.add(this.add.rectangle(w - 220, 150, 160, 80, 0, 0)); // Escritorio
  }

  update() {
    if (!this.player || !this.player.body || this.isTransitioning) return;

    this.interactionSystem.update();

    const speed = 200;
    const body = this.player.body;

    body.setVelocity(0);

    let isMoving = false;
    if (this.cursors.left.isDown || this.wasd.left.isDown) { body.setVelocityX(-speed); isMoving = true; }
    else if (this.cursors.right.isDown || this.wasd.right.isDown) { body.setVelocityX(speed); isMoving = true; }

    if (this.cursors.up.isDown || this.wasd.up.isDown) { body.setVelocityY(-speed); isMoving = true; }
    else if (this.cursors.down.isDown || this.wasd.down.isDown) { body.setVelocityY(speed); isMoving = true; }

    if (body.velocity.x !== 0 && body.velocity.y !== 0) {
      body.velocity.normalize().scale(speed);
    }

    // Progreso del tutorial
    if (this.tutorialState === 0 && isMoving) {
      if (!this.saveSystem.getFlag('hasTape1')) {
        this.tutorialState = 1;
        this.instructionText.setText('OBJETIVO: Investiga la caja de Cintas VHS en el centro.');
      }
    }
  }

  changeLevel(nextSceneKey) {
    VisualEffects.createRedFlash(this, 200);
    VisualEffects.cameraShake(this, 0.005, 300);
    this.cameras.main.fadeOut(800, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.interactionSystem.destroy(); // Cleanup
      this.scene.start(nextSceneKey, { saveData: this.saveData });
    });
  }

  returnToMenu() {
    this.isTransitioning = true;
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

export default TutorialApartmentScene;
