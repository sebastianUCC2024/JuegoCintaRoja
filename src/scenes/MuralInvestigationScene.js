import Phaser from 'phaser';
import SaveSystem from '../systems/SaveSystem.js';

class MuralInvestigationScene extends Phaser.Scene {
  constructor() {
    super('MuralInvestigationScene');
    this.saveSystem = new SaveSystem();
  }

  init(data) {
    this.parentSceneKey = data.parentScene;
  }

  create() {
    const { width, height } = this.scale;

    // Overlay oscuro cinematográfico
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x000000, 0x000000, 0x050a0f, 0x050a0f, 0.9, 0.9, 0.98, 0.98);
    bg.fillRect(0, 0, width, height);

    // Tablero de Corcho HD
    const boardW = width * 0.85;
    const boardH = height * 0.85;
    const boardX = (width - boardW) / 2;
    const boardY = (height - boardH) / 2;

    this.createHDBoard(boardX, boardY, boardW, boardH);

    // Título HD
    this.add.text(width / 2, boardY + 50, 'MURAL DE INVESTIGACIÓN', {
      fontFamily: 'Outfit, Arial', fontSize: '42px', color: '#f8f9fa', fontStyle: '900', letterSpacing: 10
    }).setOrigin(0.5);

    this.add.text(width / 2, boardY + 95, 'UNIR LOS PUNTOS. ENCONTRAR LA VERDAD.', {
      fontFamily: 'Inter, Arial', fontSize: '14px', color: '#666a6f', letterSpacing: 8
    }).setOrigin(0.5);

    // Pistas
    const clues = [
      { id: 'tape1', x: width / 2 - 250, y: height / 2 - 80, title: 'CINTA #01', unlocked: this.saveSystem.getFlag('hasTape1'), desc: 'EL DESPERTAR: Alguien dejó esto en mi puerta. Saben quién soy. Saben dónde duermo.' },
      { id: 'lucia', x: width / 2 + 250, y: height / 2 + 50, title: 'LUCÍA S.', unlocked: true, desc: 'DESAPARECIDA. Último avistamiento: Túnel 4. Su pulsera roja fue hallada en la escena.' },
      { id: 'orfeo', x: width / 2, y: height / 2 + 180, title: 'EDIFICIO ORFEO', unlocked: this.saveSystem.getFlag('orfeoUnlocked'), desc: 'EL EPICENTRO. Las llamadas proceden de este bloque. No hay registros de residentes desde 1995.' }
    ];

    // Hilos rojos HD (Sombra y brillo)
    this.drawThreads(clues);

    // Dibujar Clues (Polaroids HD)
    clues.forEach((clue, index) => {
      this.createHDPolaroid(clue, index);
    });

    // Pie de página de ayuda
    const helpText = this.add.text(width / 2, boardY + boardH - 40, '[ ESC ] SALIR DEL MURAL', {
        fontFamily: 'Inter, Arial', fontSize: '16px', color: '#444'
    }).setOrigin(0.5).setAlpha(0.6).setInteractive({ useHandCursor: true });
    
    helpText.on('pointerover', () => helpText.setAlpha(1));
    helpText.on('pointerout', () => helpText.setAlpha(0.6));
    helpText.on('pointerdown', () => this.resumeGame());
    
    this.input.keyboard.on('keydown-ESC', () => this.resumeGame());
  }

  createHDBoard(x, y, w, h) {
    const boardGfx = this.add.graphics();
    
    // Sombra del tablero
    boardGfx.fillStyle(0x000000, 0.4);
    boardGfx.fillRect(x + 10, y + 10, w, h);
    
    // Marco de madera oscura
    boardGfx.fillStyle(0x1a0f0a, 1);
    boardGfx.fillRect(x - 10, y - 10, w + 20, h + 20);
    
    // Corcho con textura granulada procedimental
    boardGfx.fillStyle(0x3d2b1f, 1);
    boardGfx.fillRect(x, y, w, h);
    
    // Detalles del corcho
    boardGfx.fillStyle(0x2d1b0f, 0.3);
    for (let i = 0; i < 200; i++) {
      boardGfx.fillCircle(x + Math.random() * w, y + Math.random() * h, Math.random() * 2);
    }
    
    // Bordes internos con relieve
    boardGfx.lineStyle(1, 0x000000, 0.3);
    boardGfx.strokeRect(x, y, w, h);
    boardGfx.lineStyle(1, 0xffffff, 0.05);
    boardGfx.strokeRect(x - 1, y - 1, w + 2, h + 2);
  }

  drawThreads(clues) {
    const threadShadow = this.add.graphics();
    threadShadow.lineStyle(4, 0x000000, 0.3);
    
    const threadRed = this.add.graphics();
    threadRed.lineStyle(2, 0xcc0000, 1);

    const connections = [
        [0, 1], [0, 2]
    ];

    connections.forEach(conn => {
        const c1 = clues[conn[0]];
        const c2 = clues[conn[1]];
        if (c1.unlocked && c2.unlocked) {
            // Sombra del hilo (Offset)
            threadShadow.lineBetween(c1.x + 4, c1.y + 4, c2.x + 4, c2.y + 4);
            // Hilo rojo
            threadRed.lineBetween(c1.x, c1.y, c2.x, c2.y);
        }
    });
  }

  createHDPolaroid(clue, index) {
    const { width, height } = this.scale;
    const pW = 140;
    const pH = 165;
    const rotation = (index % 2 === 0 ? 1 : -1) * (Math.random() * 5);
    
    const container = this.add.container(clue.x, clue.y);
    container.setAngle(rotation);

    if (clue.unlocked) {
        // Papel Polaroid
        const paper = this.add.graphics();
        paper.fillStyle(0x000000, 0.2); // Sombra papel
        paper.fillRect(-pW/2 + 6, -pH/2 + 6, pW, pH);
        paper.fillStyle(0xf8f9fa, 1);
        paper.fillRect(-pW/2, -pH/2, pW, pH);
        
        // Área de foto
        paper.fillStyle(0x1a1a1a, 1);
        paper.fillRect(-pW/2 + 10, -pH/2 + 10, pW - 20, pH - 50);
        
        // Pin metálico HD
        const pin = this.add.graphics();
        pin.fillStyle(0x000000, 0.4);
        pin.fillCircle(4, -pH/2 + 9, 5); // Sombra pin
        pin.fillStyle(0xff3333, 1);
        pin.fillCircle(0, -pH/2 + 5, 5);
        pin.fillStyle(0xffffff, 0.3);
        pin.fillCircle(-1, -pH/2 + 4, 2); // Brillo pin

        const title = this.add.text(0, pH/2 - 25, clue.title, {
            fontFamily: 'Inter, Arial', fontSize: '11px', color: '#1a1a1a', fontStyle: 'bold'
        }).setOrigin(0.5);

        container.add([paper, pin, title]);

        // Interacción
        const zone = this.add.zone(0, 0, pW, pH).setInteractive({ useHandCursor: true });
        const descBox = this.add.container(width / 2, height - 100).setAlpha(0);
        
        const boxBg = this.add.graphics();
        boxBg.fillStyle(0x000000, 0.85);
        boxBg.lineStyle(1, 0xff3333, 0.5);
        boxBg.fillRect(-400, -40, 800, 80);
        boxBg.strokeRect(-400, -40, 800, 80);
        
        const descText = this.add.text(0, 0, clue.desc, {
            fontFamily: 'Inter, Arial', fontSize: '16px', color: '#ffffff', align: 'center', wordWrap: { width: 750 }
        }).setOrigin(0.5);
        
        descBox.add([boxBg, descText]);

        zone.on('pointerover', () => {
            this.tweens.add({ targets: container, scale: 1.05, duration: 200, ease: 'Back.easeOut' });
            this.tweens.add({ targets: descBox, alpha: 1, y: height - 120, duration: 300, ease: 'Power2.easeOut' });
        });
        zone.on('pointerout', () => {
            this.tweens.add({ targets: container, scale: 1, duration: 200, ease: 'Power2.easeIn' });
            this.tweens.add({ targets: descBox, alpha: 0, y: height - 100, duration: 200, ease: 'Power2.easeIn' });
        });
    } else {
        // Bloqueado
        const locked = this.add.graphics();
        locked.fillStyle(0x000000, 0.3);
        locked.fillCircle(0, 0, 40);
        const lockText = this.add.text(0, 0, 'S/D', { fontFamily: 'Outfit', fontSize: '20px', color: '#444' }).setOrigin(0.5);
        container.add([locked, lockText]);
    }
  }

  resumeGame() {
    this.scene.resume(this.parentSceneKey);
    this.scene.stop();
  }
}

export default MuralInvestigationScene;
