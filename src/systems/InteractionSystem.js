import Phaser from 'phaser';

/**
 * Sistema de interacción universal con objetos y zonas.
 * Controla el prompt de tecla [E] y el flujo de los mensajes contextuales.
 */
class InteractionSystem {
  constructor(scene, playerHitbox) {
    this.scene = scene;
    this.player = playerHitbox;
    this.zones = [];
    this.activeZone = null;

    // Crear el prompt gráfico flotante (HD)
    this.interactPrompt = this.scene.add.text(0, 0, '[ E ] INTERACTUAR', {
      fontFamily: 'Outfit, Arial',
      fontSize: '13px',
      color: '#ff3333',
      fontStyle: 'bold',
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      padding: { x: 8, y: 4 },
      letterSpacing: 2
    }).setOrigin(0.5, 1).setAlpha(0).setDepth(150);
    
    // Animación de flotar (Sutil)
    this.scene.tweens.add({
      targets: this.interactPrompt,
      y: '+=2',
      duration: 600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Mapear tecla de interacción
    this.interactKey = this.scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
    this.interactKey.on('down', this.handleInteraction, this);
  }

  /**
   * Añade una zona interactiva para el jugador.
   * @param {Object} config - { id, x, y, radius, message, promptText (str o func), callback }
   */
  addZone(config) {
    const zone = {
      promptText: '[ E ] INTERACTUAR',
      message: null,
      callback: null,
      disabled: false,
      ...config
    };
    this.zones.push(zone);
    return zone;
  }

  /**
   * Desactiva temporal o permanentemente una zona (para que no salga el prompt).
   */
  setZoneStatus(id, disabled) {
    const zone = this.zones.find(z => z.id === id);
    if (zone) zone.disabled = disabled;
  }

  update() {
    if (!this.player || !this.player.body) return;

    let closestZone = null;
    let closestDist = Infinity;

    // Escanear todas las zonas no desactivadas
    for (const zone of this.zones) {
      if (zone.disabled) continue;
      const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, zone.x, zone.y);
      if (dist <= zone.radius && dist < closestDist) {
        closestZone = zone;
        closestDist = dist;
      }
    }

    if (closestZone) {
      this.activeZone = closestZone;
      this.interactPrompt.setPosition(this.player.x, this.player.y - 35);
      
      const text = typeof closestZone.promptText === 'function' ? closestZone.promptText() : closestZone.promptText;
      this.interactPrompt.setText(text.toUpperCase());
      
      if (this.interactPrompt.alpha === 0) {
        this.scene.tweens.add({ targets: this.interactPrompt, alpha: 1, duration: 200 });
      }
    } else {
      this.activeZone = null;
      if (this.interactPrompt.alpha === 1) {
        this.scene.tweens.add({ targets: this.interactPrompt, alpha: 0, duration: 150 });
      }
    }
  }

  handleInteraction() {
    if (!this.activeZone || this.scene.isTransitioning) return;

    const zone = this.activeZone;

    if (zone.callback) {
      zone.callback(this.scene);
    } else if (zone.message) {
      this.showDialogMessage(zone.message);
    }
  }

  showDialogMessage(text) {
    if (this.currentDialog) this.currentDialog.destroy();
    if (this.dialogBg) this.dialogBg.destroy();

    const w = this.scene.scale.width;
    const h = this.scene.scale.height;

    // Caja cinematográfica HD
    this.dialogBg = this.scene.add.graphics();
    this.dialogBg.setDepth(199).setAlpha(0);
    this.dialogBg.fillStyle(0x000000, 0.85);
    this.dialogBg.lineStyle(1, 0xff3333, 0.5);
    this.dialogBg.fillRect(w/2 - 400, h - 130, 800, 70);
    this.dialogBg.strokeRect(w/2 - 400, h - 130, 800, 70);

    this.currentDialog = this.scene.add.text(w / 2, h - 95, text, {
      fontFamily: 'Inter, Arial',
      fontSize: '18px',
      color: '#ffffff',
      fontStyle: 'normal',
      align: 'center',
      wordWrap: { width: 750 }
    }).setOrigin(0.5).setDepth(200).setAlpha(0);

    // Animación de aparición
    this.scene.tweens.add({
      targets: [this.dialogBg, this.currentDialog],
      alpha: 1,
      y: '-=10', // Aparece subiendo levemente
      duration: 300,
      ease: 'Power2.easeOut'
    });

    // Destruir luego de 4 segundos con fadeout
    this.scene.time.delayedCall(4000, () => {
      if (this.currentDialog && this.currentDialog.active) {
        this.scene.tweens.add({
          targets: [this.currentDialog, this.dialogBg],
          alpha: 0,
          duration: 500,
          onComplete: () => {
            if (this.currentDialog) this.currentDialog.destroy();
            if (this.dialogBg) this.dialogBg.destroy();
          }
        });
      }
    });
  }

  destroy() {
    this.interactKey.off('down', this.handleInteraction, this);
    if (this.interactPrompt) this.interactPrompt.destroy();
    if (this.currentDialog) this.currentDialog.destroy();
    if (this.dialogBg) this.dialogBg.destroy();
  }
}

export default InteractionSystem;
