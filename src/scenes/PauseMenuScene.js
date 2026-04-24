import Phaser from 'phaser';

class PauseMenuScene extends Phaser.Scene {
  constructor() {
    super('PauseMenuScene');
  }

  init(data) {
    this.parentSceneKey = data.parentScene;
  }

  create() {
    const { width, height } = this.scale;

    // Overlay con gradiente y blur
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x000000, 0x000000, 0x0a0c10, 0x0a0c10, 0.9, 0.9, 0.95, 0.95);
    bg.fillRect(0, 0, width, height);
    
    // Ruido estático cinematográfico
    this.createCinematicNoise(width, height);
    
    // Viñeta animada
    this.vignette = this.add.graphics();
    this.drawVignette(width, height);

    // Contenedor del menú
    const menuContainer = this.add.container(width / 2, height / 2);

    // Título de pausa HD
    const title = this.add.text(0, -120, 'PAUSA', {
      fontFamily: 'Outfit, Arial',
      fontSize: '84px',
      color: '#ff3333',
      fontStyle: '900',
      letterSpacing: 20
    }).setOrigin(0.5);
    
    // Glow sutil al título
    title.setPostPipeline('Phaser.Renderer.WebGL.Pipelines.PostFXPipeline'); // Si estuviera disponible
    
    const subtitle = this.add.text(0, -60, '― JUEGO EN SUSPENSO ―', {
      fontFamily: 'Inter, Arial',
      fontSize: '14px',
      color: '#666a6f',
      letterSpacing: 8
    }).setOrigin(0.5);

    menuContainer.add([title, subtitle]);

    // Opciones del menú
    this.createHDButton(menuContainer, 0, 40, 'REANUDAR JUEGO', () => this.resumeGame());
    this.createHDButton(menuContainer, 0, 110, 'ABANDONAR MISIÓN', () => this.quitGame());

    // Tecla ESC para reanudar rápido
    this.input.keyboard.on('keydown-ESC', () => this.resumeGame());
    
    // Animación de entrada
    menuContainer.setAlpha(0);
    this.tweens.add({
      targets: menuContainer,
      alpha: 1,
      y: height / 2 - 20,
      duration: 500,
      ease: 'Power2.easeOut'
    });
  }

  drawVignette(width, height) {
    this.vignette.clear();
    this.vignette.fillStyle(0x000000, 0.4);
    this.vignette.fillEllipse(width / 2, height / 2, width * 1.2, height * 1.2);
    this.vignette.setAlpha(0.6);
  }

  createHDButton(container, x, y, text, callback) {
    const btnGroup = this.add.container(x, y);
    
    const bg = this.add.graphics();
    bg.fillStyle(0xffffff, 0.05);
    bg.lineStyle(1, 0xffffff, 0.1);
    bg.strokeRect(-160, -25, 320, 50);
    bg.fillRect(-160, -25, 320, 50);
    
    const btnText = this.add.text(0, 0, text, {
      fontFamily: 'Outfit, Arial',
      fontSize: '18px',
      color: '#aaaaaa',
      letterSpacing: 4
    }).setOrigin(0.5);

    const line = this.add.graphics();
    line.fillStyle(0xff3333, 1);
    line.fillRect(-160, 24, 0, 2);

    btnGroup.add([bg, btnText, line]);
    container.add(btnGroup);

    const hitArea = new Phaser.Geom.Rectangle(-160, -25, 320, 50);
    btnGroup.setInteractive(hitArea, Phaser.Geom.Rectangle.Contains);

    btnGroup.on('pointerover', () => {
      this.tweens.add({ targets: btnText, color: '#ffffff', duration: 200 });
      this.tweens.add({ targets: bg, alpha: 0.1, duration: 200 });
      this.tweens.add({ targets: line, width: 320, duration: 300, ease: 'Power2.easeOut', 
        onUpdate: (tween) => {
          line.clear();
          line.fillStyle(0xff3333, 1);
          line.fillRect(-160, 24, tween.getValue() * 320, 2);
        }
      });
      btnText.setColor('#ffffff');
    });

    btnGroup.on('pointerout', () => {
      this.tweens.add({ targets: btnText, color: '#aaaaaa', duration: 200 });
      this.tweens.add({ targets: bg, alpha: 0.05, duration: 200 });
      this.tweens.add({ targets: line, width: 0, duration: 300, ease: 'Power2.easeIn',
        onUpdate: (tween) => {
          line.clear();
          line.fillStyle(0xff3333, 1);
          line.fillRect(-160, 24, (1 - tween.getValue()) * 320, 2);
        }
      });
      btnText.setColor('#aaaaaa');
    });

    btnGroup.on('pointerdown', () => {
      btnText.setScale(0.95);
      callback();
    });
  }

  resumeGame() {
    this.scene.resume(this.parentSceneKey);
    this.scene.stop();
  }

  quitGame() {
    this.scene.stop(this.parentSceneKey);
    this.scene.stop();
    // Restablecer UI DOM
    document.getElementById('game-container').classList.remove('active');
    document.getElementById('menu-container').style.display = 'flex';
  }

  createCinematicNoise(width, height) {
    const noiseGfx = this.add.graphics();
    noiseGfx.setAlpha(0.08);
    
    this.time.addEvent({
      delay: 40,
      callback: () => {
        noiseGfx.clear();
        noiseGfx.fillStyle(0xffffff, 0.4);
        for (let i = 0; i < 60; i++) {
          noiseGfx.fillRect(Math.random() * width, Math.random() * height, 2, 1);
        }
        // Líneas de glitch ocasionales
        if (Math.random() > 0.95) {
          noiseGfx.fillStyle(0xff3333, 0.2);
          noiseGfx.fillRect(0, Math.random() * height, width, 1);
        }
      },
      loop: true
    });
  }
}

export default PauseMenuScene;
