import Phaser from 'phaser';

class ClinicCorridorScene extends Phaser.Scene {
  constructor() {
    super({ key: 'ClinicCorridorScene' });
  }

  create() {
    console.log('ClinicCorridorScene: Nivel 6 - Corredor clínico (Marta Urrutia)');
    this.add.text(640, 360, 'NIVEL 6\nPróximamente', {
      fontFamily: 'Arial',
      fontSize: '32px',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);
  }
}

export default ClinicCorridorScene;
