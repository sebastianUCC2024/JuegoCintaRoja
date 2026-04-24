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

    // Overlay oscuro
    const bg = this.add.graphics();
    bg.fillStyle(0x000000, 0.9);
    bg.fillRect(0, 0, width, height);

    // Tablero de Corcho
    const boardW = width * 0.8;
    const boardH = height * 0.8;
    const boardX = width * 0.1;
    const boardY = height * 0.1;

    const boardBg = this.add.graphics();
    boardBg.fillStyle(0x331a0a, 1);
    boardBg.fillRect(boardX, boardY, boardW, boardH);
    boardBg.lineStyle(8, 0x110502, 1);
    boardBg.strokeRect(boardX, boardY, boardW, boardH);

    // Título
    this.add.text(width / 2, boardY + 40, 'MURAL DE INVESTIGACIÓN', {
      fontFamily: 'Arial', fontSize: '32px', color: '#ffaaaa', fontStyle: 'bold', letterSpacing: 4
    }).setOrigin(0.5);

    this.add.text(width / 2, boardY + 80, 'Conexiones entre víctimas y locaciones ocultas.', {
      fontFamily: 'Arial', fontSize: '16px', color: '#aaaaaa'
    }).setOrigin(0.5);

    // Sistema de Pistas y Conexiones Falsas (Placeholder basado en GDD)
    const clues = [
      { id: 'tape1', x: width / 2 - 200, y: height / 2 - 50, title: 'Cinta: El Despertar', unlocked: this.saveSystem.getFlag('hasTape1'), desc: 'Encontrada en mi sala.\nQuien me graba sabe dónde vivo.' },
      { id: 'lucia', x: width / 2 + 200, y: height / 2 + 100, title: 'Lucía (Desaparecida)', unlocked: true, desc: 'Vista por última vez cerca del túnel.' },
      { id: 'orfeo', x: width / 2, y: height / 2 + 150, title: 'Edificio Orfeo', unlocked: this.saveSystem.getFlag('orfeoUnlocked'), desc: 'El nodo central.\nTodas las pistas conducen aquí.' }
    ];

    // Dibujar hilos rojos si ambos nodos están descubiertos
    const redThreadBg = this.add.graphics();
    redThreadBg.lineStyle(3, 0xff0000, 0.8);
    
    if (clues[0].unlocked && clues[1].unlocked) {
        redThreadBg.lineBetween(clues[0].x, clues[0].y, clues[1].x, clues[1].y);
    }
    if (clues[0].unlocked && clues[2].unlocked) {
        redThreadBg.lineBetween(clues[0].x, clues[0].y, clues[2].x, clues[2].y);
    }

    // Dibujar Clues
    clues.forEach(clue => {
      // Polaroid Bg
      const pW = 120;
      const pH = 140;
      
      const pinG = this.add.graphics();
      pinG.fillStyle(0xeeeeee, 1);
      
      // Rotación aleatoria
      const cx = clue.x;
      const cy = clue.y;
      
      if (clue.unlocked) {
          pinG.fillRect(cx - pW/2 + 5, cy - pH/2 + 5, pW, pH); // Sombra
          pinG.fillStyle(0xffffff, 1);
          pinG.fillRect(cx - pW/2, cy - pH/2, pW, pH); // Papel
          pinG.fillStyle(0x111111, 1);
          pinG.fillRect(cx - pW/2 + 10, cy - pH/2 + 10, pW - 20, pH - 50); // Foto interior
          
          // Pin amarillo
          pinG.fillStyle(0xffff00, 1);
          pinG.fillCircle(cx, cy - pH/2 + 5, 4);

          // Título de la pista
          this.add.text(cx, cy + pH/2 - 20, clue.title, {
            fontFamily: 'Arial', fontSize: '12px', color: '#000'
          }).setOrigin(0.5);

          // Zona interactiva para descripción
          const zone = this.add.zone(cx, cy, pW, pH).setInteractive({ useHandCursor: true });
          const descText = this.add.text(width / 2, height - 80, '', {
              fontFamily: 'Arial', fontSize: '20px', color: '#ffffff', backgroundColor: '#000000ee', padding: { x: 10, y: 10 }
          }).setOrigin(0.5).setAlpha(0);

          zone.on('pointerover', () => {
              descText.setText(clue.desc);
              descText.setAlpha(1);
          });
          zone.on('pointerout', () => {
              descText.setAlpha(0);
          });
      } else {
          // Si no está desbloqueada
          pinG.fillStyle(0x000000, 0.5);
          pinG.fillCircle(cx, cy, 30);
          this.add.text(cx, cy, '???', { fontFamily: 'Arial', fontSize: '20px', color: '#ffffff' }).setOrigin(0.5);
      }
    });

    // Botón Salir
    const exitText = this.add.text(width / 2, boardY + boardH - 40, '[ ESC ] CERRAR MURAL', {
        fontFamily: 'Arial', fontSize: '20px', color: '#aaaaaa'
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    
    exitText.on('pointerdown', () => this.resumeGame());
    this.input.keyboard.on('keydown-ESC', () => this.resumeGame());
  }

  resumeGame() {
    this.scene.resume(this.parentSceneKey);
    this.scene.stop();
  }
}

export default MuralInvestigationScene;
