import Phaser from 'phaser';

class IndustrialZoneScene extends Phaser.Scene {
  constructor() {
    super({ key: 'IndustrialZoneScene' });
  }

  create() {
    console.log('IndustrialZoneScene: Nivel 5 - Zona industrial (Camilo Cifuentes)');
    this.add.text(640, 360, 'NIVEL 5\nPróximamente', {
      fontFamily: 'Arial',
      fontSize: '32px',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);
  }
}

export default IndustrialZoneScene;
