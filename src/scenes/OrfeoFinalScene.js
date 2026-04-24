import Phaser from 'phaser';

class OrfeoFinalScene extends Phaser.Scene {
  constructor() {
    super({ key: 'OrfeoFinalScene' });
  }

  create() {
    console.log('OrfeoFinalScene: Nivel 11 - Edificio Orfeo / Incendio final');
    this.add.text(640, 360, 'NIVEL 11\nPróximamente', {
      fontFamily: 'Arial',
      fontSize: '32px',
      color: '#ffffff',
      align: 'center'
    }).setOrigin(0.5);
  }
}

export default OrfeoFinalScene;
