import Phaser from 'phaser';

class NightWatchScene extends Phaser.Scene {
  constructor() {
    super({ key: 'NightWatchScene' });
  }

  create() {
    console.log('NightWatchScene: Nivel 8 - Vigilancia nocturna (Héctor Salinas)');
    this.add.text(640, 360, 'NIVEL 8\nPróximamente', {
      fontFamily: 'Arial',
      fontSize: '32px',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);
  }
}

export default NightWatchScene;
