import Phaser from 'phaser';

class HardwareStoreScene extends Phaser.Scene {
  constructor() {
    super({ key: 'HardwareStoreScene' });
  }

  create() {
    console.log('HardwareStoreScene: Nivel 3 - Ferretería (Jorge Eliécer Gaitán)');
    this.add.text(640, 360, 'NIVEL 3\nPróximamente', {
      fontFamily: 'Arial',
      fontSize: '32px',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);
  }
}

export default HardwareStoreScene;
