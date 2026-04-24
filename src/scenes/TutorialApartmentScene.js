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

    // Mapeo de teclas de interacción y menú
    this.interactKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
    this.input.keyboard.on('keydown-ESC', () => {
      this.returnToMenu();
    });

    // Evento de interacción principal
    this.interactKey.on('down', this.handleInteraction, this);

    // Crear jugador mejorado
    this.createPlayer();
  }

  setupInteractionZones() {
    const w = this.scale.width;
    const h = this.scale.height;
    
    this.interactionZones = [
      { id: 'bed', x: 210, y: 190, radius: 40, message: "Mi cama. No hay tiempo para dormir." },
      { id: 'tv', x: w / 2, y: 120, radius: 45, message: "Solo estática... siempre estática." },
      { id: 'vhs', x: w / 2, y: h / 2 + 80, radius: 40, message: "" },
      { id: 'door', x: w / 2, y: h - 90, radius: 50, message: "" }
    ];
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
    
    // Hitboxes de muebles para que no los atraviese
    this.walls.add(this.add.rectangle(210, 190, 120, 180, 0, 0)); // Cama
    this.walls.add(this.add.rectangle(w - 220, 150, 160, 80, 0, 0)); // Escritorio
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

  update() {
    if (!this.player || !this.player.body || this.isTransitioning) return;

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

    // Progreso del tutorial: paso 1 -> Moverse
    if (this.tutorialState === 0 && isMoving) {
      this.tutorialState = 1;
      this.instructionText.setText('OBJETIVO: Investiga la caja de Cintas VHS en el centro.');
    }

    // Comprobar zonas de interacción
    this.checkInteractionZones();
  }

  checkInteractionZones() {
    let closestZone = null;
    let closestDist = Infinity;

    // Buscar zona más cercana
    for (const zone of this.interactionZones) {
      const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, zone.x, zone.y);
      if (dist < zone.radius && dist < closestDist) {
        closestZone = zone;
        closestDist = dist;
      }
    }

    // Mostrar ocultar prompt "E"
    if (closestZone) {
      this.activeZone = closestZone;
      this.interactPrompt.setPosition(this.player.x, this.player.y - 35);
      
      // Personalizar prompt si es la puerta
      if (closestZone.id === 'door') {
        this.interactPrompt.setText(this.tutorialState === 2 ? '[ E ] Salir del Apartamento' : 'Cerrado con llave');
      } else {
        this.interactPrompt.setText('[ E ] Interactuar');
      }
      
      this.interactPrompt.setAlpha(1);
    } else {
      this.activeZone = null;
      this.interactPrompt.setAlpha(0);
    }
  }

  handleInteraction() {
    if (!this.activeZone || this.isTransitioning) return;

    const zone = this.activeZone;

    if (zone.id === 'vhs' && this.tutorialState === 1) {
      // Recoger cinta
      this.tutorialState = 2;
      this.showDialogMessage("Es mi colección... Necesito salir de aquí.");
      this.instructionText.setText('OBJETIVO: Dirígete a la puerta (abajo) para salir.');
      // Destello sutil
      VisualEffects.createRedFlash(this, 100);
    } 
    else if (zone.id === 'door') {
      if (this.tutorialState === 2) {
        // Salir al siguiente nivel
        this.isTransitioning = true;
        this.changeLevel('StreetLuciaScene');
      } else {
        this.showDialogMessage("Aún no puedo irme. Debo revisar mis cintas primero.");
      }
    } 
    else if (zone.message) {
      // Mensajes genéricos (Cama, TV)
      this.showDialogMessage(zone.message);
    }
  }

  showDialogMessage(text) {
    // Si ya hay un mensaje, destruirlo
    if (this.currentDialog) this.currentDialog.destroy();

    this.currentDialog = this.add.text(this.scale.width / 2, this.scale.height - 100, text, {
      fontFamily: 'Arial',
      fontSize: '20px',
      color: '#ff3838',
      backgroundColor: '#000000cc',
      padding: { x: 15, y: 10 },
      stroke: '#000000',
      strokeThickness: 2
    }).setOrigin(0.5).setDepth(150);

    // Desaparecer después de 3 segundos
    this.time.delayedCall(3000, () => {
      if (this.currentDialog) {
        this.tweens.add({
          targets: this.currentDialog,
          alpha: 0,
          duration: 500,
          onComplete: () => {
            if (this.currentDialog) this.currentDialog.destroy();
          }
        });
      }
    });
  }

  changeLevel(nextSceneKey) {
    VisualEffects.createRedFlash(this, 200);
    VisualEffects.cameraShake(this, 0.005, 300);
    this.cameras.main.fadeOut(800, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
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
