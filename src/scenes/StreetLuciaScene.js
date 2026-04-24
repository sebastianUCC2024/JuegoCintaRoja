import Phaser from 'phaser';

class StreetLuciaScene extends Phaser.Scene {
  constructor() {
    super({ key: 'StreetLuciaScene' });
  }

  create() {
    console.log('StreetLuciaScene: Nivel 2 - Calle lluviosa (Lucía Torres)');
    this.add.text(640, 360, 'NIVEL 2\nPróximamente', {
      fontFamily: 'Arial',
      fontSize: '32px',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);
  }
}

export default StreetLuciaScene;
