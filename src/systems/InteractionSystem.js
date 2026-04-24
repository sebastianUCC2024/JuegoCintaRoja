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

    // Crear el prompt gráfico flotante (oculto por defecto)
    this.interactPrompt = this.scene.add.text(0, 0, '[ E ] Interactuar', {
      fontFamily: 'Arial',
      fontSize: '14px',
      color: '#ffffff',
      backgroundColor: '#00000088',
      padding: { x: 4, y: 2 }
    }).setOrigin(0.5, 1).setAlpha(0).setDepth(150);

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
      promptText: '[ E ] Interactuar',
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
      
      // Permitir texto dinámico basado en un getter/función (ej. puerta bloqueada / desbloqueada)
      const text = typeof closestZone.promptText === 'function' ? closestZone.promptText() : closestZone.promptText;
      this.interactPrompt.setText(text);
      this.interactPrompt.setAlpha(1);
    } else {
      this.activeZone = null;
      this.interactPrompt.setAlpha(0);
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

    const w = this.scene.scale.width;
    const h = this.scene.scale.height;

    this.currentDialog = this.scene.add.text(w / 2, h - 100, text, {
      fontFamily: 'Arial',
      fontSize: '20px',
      color: '#ff3838',
      backgroundColor: '#000000cc',
      padding: { x: 15, y: 10 },
      stroke: '#000000',
      strokeThickness: 2
    }).setOrigin(0.5).setDepth(200);

    // Destruir luego de 3 segundos con fadeout
    this.scene.time.delayedCall(3000, () => {
      if (this.currentDialog && this.currentDialog.active) {
        this.scene.tweens.add({
          targets: this.currentDialog,
          alpha: 0,
          duration: 500,
          onComplete: () => {
            if (this.currentDialog && this.currentDialog.active) {
              this.currentDialog.destroy();
            }
          }
        });
      }
    });
  }

  destroy() {
    this.interactKey.off('down', this.handleInteraction, this);
    if (this.interactPrompt) this.interactPrompt.destroy();
    if (this.currentDialog) this.currentDialog.destroy();
  }
}

export default InteractionSystem;
