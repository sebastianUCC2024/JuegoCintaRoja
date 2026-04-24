import Phaser from 'phaser';

class UrbanRoadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'UrbanRoadScene' });
  }

  create() {
    console.log('UrbanRoadScene: Nivel 9 - Carretera urbana (Tomás Vera)');
    this.add.text(640, 360, 'NIVEL 9\nPróximamente', {
      fontFamily: 'Arial',
      fontSize: '32px',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);
  }
}

export default UrbanRoadScene;
