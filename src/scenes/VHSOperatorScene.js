import Phaser from 'phaser';
import { VisualEffects } from '../utils/VisualEffects.js';

class VHSOperatorScene extends Phaser.Scene {
  constructor() {
    super({ key: 'VHSOperatorScene' });
  }

  create() {
    console.log('VHSOperatorScene: Nivel 10 - Persecución 2D Lateral');

    const { width, height } = this.scale;

    // --- 1. Física Lateral ---
    // IMPORTANTE: Habilitamos la gravedad localmente sin corromper el juego top-down
    this.physics.world.gravity.y = 1000;
    
    // Fondo siniestro estilo VHS
    VisualEffects.createDarkBackground(this);
    VisualEffects.createVhsOverlay(this);
    VisualEffects.createRedParticles(this);

    // --- 2. Plataformas (Terreno Procedural Falso) ---
    this.platforms = VisualEffects.createProceduralMemorySideLevel(this);

    // --- 3. Jugador Lateral ---
    const pData = VisualEffects.createLateralPlayerCharacter(this, 300, height - 150);
    this.player = pData.hitbox;
    this.physics.add.collider(this.player, this.platforms);

    // --- 4. El Operador (La Entidad Persiguiendo) ---
    this.operator = this.physics.add.sprite(50, height - 200, null);
    this.operator.setSize(40, 100);
    this.operator.setVisible(false);
    this.physics.add.collider(this.operator, this.platforms);
    // Render de la Entidad
    this.operatorGfx = this.add.graphics();
    this.operatorGfx.setDepth(80);

    // Colisión de Muerte
    this.physics.add.overlap(this.player, this.operator, this.catchPlayer, null, this);

    // --- 5. Controles ---
    this.cursors = this.input.keyboard.createCursorKeys();
    this.keys = this.input.keyboard.addKeys('W,A,S,D,SPACE');
    this.input.keyboard.on('keydown-ESC', () => {
      this.scene.launch('PauseMenuScene', { parentScene: this.scene.key });
      this.scene.pause();
    });

    // --- 6. Cámara ---
    this.cameras.main.startFollow(this.player, true, 0.05, 0.05);
    this.cameras.main.setBounds(0, 0, width * 3, height);

    // Interfaz
    this.add.text(width / 2, 50, '¡CORRE!', {
        fontFamily: 'Arial', fontSize: '48px', color: '#ff0000', fontStyle: 'bold', fontStyle: 'italic'
    }).setOrigin(0.5).setScrollFactor(0);

    VisualEffects.createLevelTitle(this, 'MEMORIA CORRUPTA', 'No Mires Atrás');

    this.isDead = false;
  }

  update() {
    if (this.isDead) return;

    // Controles de jugador
    const speed = 300;
    const isGrounded = this.player.body.touching.down;

    if (this.cursors.left.isDown || this.keys.A.isDown) {
      this.player.setVelocityX(-speed);
    } else if (this.cursors.right.isDown || this.keys.D.isDown) {
      this.player.setVelocityX(speed);
    } else {
      this.player.setVelocityX(0);
    }

    if ((this.cursors.up.isDown || this.keys.W.isDown || this.keys.SPACE.isDown) && isGrounded) {
      this.player.setVelocityY(-550); // Salto
    }

    // IA del Operador (Marcha incesante)
    // El operador siempre avanza hacia la derecha constantemente (Persecución estilo autoscroll)
    // Aumenta velocidad si te estás alejando mucho
    let opSpeed = 240; 
    const distancia = this.player.x - this.operator.x;
    if (distancia > 600) opSpeed = 320; // Te alcanza mágicamente
    
    this.operator.setVelocityX(opSpeed);

    // Repintar al operador oscuro (Gráficos)
    this.drawOperator();

    // Condición de Caída por el precipicio
    if (this.player.y > this.scale.height + 50) {
        this.catchPlayer();
    }
  }

  drawOperator() {
    this.operatorGfx.clear();
    const cx = this.operator.x;
    const cy = this.operator.y;

    // Figura oscura, deformada y alta
    this.operatorGfx.fillStyle(0x000000, 0.85);
    this.operatorGfx.fillRect(cx - 20, cy - 50, 40, 100); // Cuerpo
    this.operatorGfx.fillCircle(cx, cy - 60, 15); // Cabeza

    // Estática a su alrededor
    for (let i = 0; i < 15; i++) {
        this.operatorGfx.fillStyle(Math.random() > 0.5 ? 0xffffff : 0xff0000, 0.5);
        this.operatorGfx.fillRect(cx - 40 + Math.random() * 80, cy - 80 + Math.random() * 160, Math.random() * 20, 2);
    }
  }

  catchPlayer() {
    if (this.isDead) return;
    this.isDead = true;
    this.player.setVelocity(0);
    this.operator.setVelocity(0);
    
    // Motor de Terror: Jumpscare Flash
    VisualEffects.triggerOperatorFlash(this);
    
    // Reiniciar nivel después de 1 segundo de terror
    this.time.delayedCall(1000, () => {
        this.scene.restart();
    });
  }
}

export default VHSOperatorScene;
