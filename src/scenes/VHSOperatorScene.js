import Phaser from 'phaser';

class VHSOperatorScene extends Phaser.Scene {
  constructor() {
    super({ key: 'VHSOperatorScene' });
  }

  create() {
    console.log('VHSOperatorScene: Nivel 10 - VHS / Recuerdo 2 (El Operador)');
    this.add.text(640, 360, 'NIVEL 10\nPróximamente', {
      fontFamily: 'Arial',
      fontSize: '32px',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);
  }
}

export default VHSOperatorScene;
