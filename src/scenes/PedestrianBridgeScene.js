import Phaser from 'phaser';

class PedestrianBridgeScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PedestrianBridgeScene' });
  }

  create() {
    console.log('PedestrianBridgeScene: Nivel 4 - Puente peatonal (Marina Leal)');
    this.add.text(640, 360, 'NIVEL 4\nPróximamente', {
      fontFamily: 'Arial',
      fontSize: '32px',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);
  }
}

export default PedestrianBridgeScene;
