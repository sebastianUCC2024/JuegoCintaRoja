import Phaser from 'phaser';

class VHSMemoryOneScene extends Phaser.Scene {
  constructor() {
    super({ key: 'VHSMemoryOneScene' });
  }

  create() {
    console.log('VHSMemoryOneScene: Nivel 7 - VHS / Recuerdo 1');
    this.add.text(640, 360, 'NIVEL 7\nPróximamente', {
      fontFamily: 'Arial',
      fontSize: '32px',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);
  }
}

export default VHSMemoryOneScene;
