/**
 * Efectos visuales reutilizables para CINTA ROJA
 * Terror psicológico + VHS + Glitch
 */

export class VisualEffects {
  
  // ═══════════════════════════════════════════════════
  // FUNCIONES EXISTENTES (conservadas tal cual)
  // ═══════════════════════════════════════════════════

  /**
   * Crear fondo oscuro atmosférico con gradiente procedural
   */
  static createDarkBackground(scene) {
    const { width, height } = scene.scale;
    
    // Capa base
    const bg1 = scene.add.rectangle(width / 2, height / 2, width, height, 0x000f14);
    bg1.setDepth(-100);
    
    // Gradiente simulado con capas
    const gradient = scene.add.graphics();
    gradient.setDepth(-99);
    
    // Gradiente vertical
    for (let i = 0; i < height; i += 4) {
      const alpha = 0.3 * (i / height);
      gradient.fillStyle(0x1a1f24, alpha);
      gradient.fillRect(0, i, width, 4);
    }
    
    // Viñeta oscura en bordes
    const vignette = scene.add.graphics();
    vignette.setDepth(-98);
    vignette.fillStyle(0x000000, 0);
    vignette.fillRect(0, 0, width, height);
    
    // Bordes oscuros
    vignette.fillStyle(0x000000, 0.6);
    vignette.fillRect(0, 0, width, 100); // Top
    vignette.fillRect(0, height - 100, width, 100); // Bottom
    vignette.fillRect(0, 0, 100, height); // Left
    vignette.fillRect(width - 100, 0, 100, height); // Right
    
    // Esquinas más oscuras
    vignette.fillStyle(0x000000, 0.4);
    vignette.fillCircle(0, 0, 150);
    vignette.fillCircle(width, 0, 150);
    vignette.fillCircle(0, height, 150);
    vignette.fillCircle(width, height, 150);
    
    return { bg1, gradient, vignette };
  }
  
  /**
   * Crear overlay VHS con scanlines y ruido
   */
  static createVhsOverlay(scene) {
    const { width, height } = scene.scale;
    
    // Scanlines
    const scanlines = scene.add.graphics();
    scanlines.setDepth(1000);
    scanlines.lineStyle(1, 0x000000, 0.15);
    
    for (let i = 0; i < height; i += 4) {
      scanlines.lineBetween(0, i, width, i);
    }
    
    // Animación de scanlines
    scene.tweens.add({
      targets: scanlines,
      y: 4,
      duration: 8000,
      repeat: -1,
      yoyo: false,
      onRepeat: () => {
        scanlines.y = 0;
      }
    });
    
    // Ruido VHS animado
    const noise = scene.add.graphics();
    noise.setDepth(1001);
    
    scene.time.addEvent({
      delay: 50,
      callback: () => {
        noise.clear();
        noise.fillStyle(0xffffff, Math.random() * 0.03);
        
        // Ruido aleatorio
        for (let i = 0; i < 25; i++) {
          const x = Math.random() * width;
          const y = Math.random() * height;
          const w = Math.random() * 80 + 20;
          const h = Math.random() * 2 + 1;
          noise.fillRect(x, y, w, h);
        }
        
        // Glitch ocasional
        if (Math.random() > 0.96) {
          const glitchY = Math.random() * height;
          noise.fillStyle(0xff0000, 0.08);
          noise.fillRect(0, glitchY, width, 3);
        }
      },
      loop: true
    });
    
    return { scanlines, noise };
  }
  
  /**
   * Crear texto con efecto glitch
   */
  static createGlitchText(scene, text, x, y, style = {}) {
    const defaultStyle = {
      fontFamily: 'Arial',
      fontSize: '32px',
      color: '#ff0000',
      stroke: '#000000',
      strokeThickness: 4,
      ...style
    };
    
    const mainText = scene.add.text(x, y, text, defaultStyle).setOrigin(0.5);
    
    // Sombra con glow
    mainText.setShadow(0, 0, '#ff0000', 15, true, true);
    
    // Efecto glitch periódico
    const glitchTimer = scene.time.addEvent({
      delay: 3000 + Math.random() * 2000,
      callback: () => {
        // Verificar que el texto sigue existiendo
        if (!mainText || !mainText.active) {
          glitchTimer.remove(false);
          return;
        }
        // Glitch rápido
        scene.tweens.add({
          targets: mainText,
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 4,
          duration: 50,
          yoyo: true,
          repeat: 1,
          onComplete: () => {
            if (mainText && mainText.active) {
              mainText.setPosition(x, y);
            }
          }
        });
        
        // Cambio de color temporal
        if (mainText && mainText.active) {
          const originalColor = mainText.style.color;
          mainText.setColor('#ff3838');
          scene.time.delayedCall(100, () => {
            if (mainText && mainText.active) {
              mainText.setColor(originalColor);
            }
          });
        }
      },
      loop: true
    });
    
    // Guardar referencia al timer para limpieza
    mainText._glitchTimer = glitchTimer;
    
    return mainText;
  }
  
  /**
   * Crear panel de instrucciones HD
   */
  static createInstructionPanel(scene, text, x, y, width = 450) {
    const container = scene.add.container(x, y).setDepth(100);

    // Fondo del panel con glassmorphism
    const panelBg = scene.add.graphics();
    panelBg.fillStyle(0x000000, 0.7);
    panelBg.lineStyle(1, 0xffffff, 0.1);
    panelBg.fillRect(-width / 2, -25, width, 50);
    panelBg.strokeRect(-width / 2, -25, width, 50);
    
    // Borde de acento rojo
    const accent = scene.add.graphics();
    accent.fillStyle(0xff3333, 0.8);
    accent.fillRect(-width / 2, 23, width, 2);

    // Texto HD
    const panelText = scene.add.text(0, 0, text.toUpperCase(), {
      fontFamily: 'Inter, Arial',
      fontSize: '13px',
      color: '#ffffff',
      letterSpacing: 3,
      align: 'center'
    }).setOrigin(0.5);
    
    container.add([panelBg, accent, panelText]);
    
    // Animación de entrada
    container.setAlpha(0);
    scene.tweens.add({
      targets: container,
      alpha: 1,
      y: '+=5',
      duration: 500,
      ease: 'Power2.easeOut'
    });

    return container;
  }
  
  /**
   * Crear sprite de personaje profesional (silueta humanoide top-down)
   * Colores visibles que destacan contra fondos oscuros
   */
  static createPlayerCharacter(scene, x, y) {
    const charGfx = scene.add.graphics();
    charGfx.setDepth(21);

    let walkAnimTime = 0;
    let isFacingLeft = false;

    const drawCharacter = (gfx, isWalking, timeDelta) => {
      if (isWalking) {
        walkAnimTime += timeDelta;
      } else {
        // Return to idle stance smoothly
        walkAnimTime += (0 - walkAnimTime) * 0.1; 
      }

      const legOffset = isWalking ? Math.sin(walkAnimTime * 0.015) * 4 : 0;
      const armOffset = isWalking ? Math.cos(walkAnimTime * 0.015) * 3 : 0;
      const bodyBounce = isWalking ? Math.abs(Math.sin(walkAnimTime * 0.015)) * 1.5 : 0;

      gfx.clear();
      
      // Sombra en el suelo (no rebota con el cuerpo)
      gfx.fillStyle(0x000000, 0.3);
      gfx.fillEllipse(0, 16, 22 + (isWalking ? 2 : 0), 6);
      
      // -- PIERNAS --
      // Pierna Izquierda y Zapato
      gfx.fillStyle(0x3a3a3a, 1);
      gfx.fillRect(-7, 3 + legOffset, 5, 9);
      gfx.fillStyle(0x333333, 1);
      gfx.fillRect(-7, 10 + legOffset, 5, 5);
      
      // Pierna Derecha y Zapato
      gfx.fillStyle(0x3a3a3a, 1);
      gfx.fillRect(2, 3 - legOffset, 5, 9);
      gfx.fillStyle(0x333333, 1);
      gfx.fillRect(2, 10 - legOffset, 5, 5);
      
      // -- CUERPO (rebota ligeramente) --
      const by = bodyBounce; // body y-offset
      
      // Torso
      gfx.fillStyle(0x5a5e64, 1);
      gfx.fillRoundedRect(-9, -10 + by, 18, 16, 2);
      gfx.lineStyle(1, 0x888888, 0.6);
      gfx.lineBetween(0, -8 + by, 0, 4 + by);
      // Bolsillo
      gfx.lineStyle(1, 0x484c52, 0.8);
      gfx.strokeRect(-7, -2 + by, 5, 4);
      
      // Brazos y Manos
      // Brazo izquierdo (mueve opuesto a pierna izquierda)
      gfx.fillStyle(0x5a5e64, 1);
      gfx.fillRect(-13, -8 + by + armOffset, 5, 13);
      gfx.fillStyle(0xd4a574, 1);
      gfx.fillRect(-13, 4 + by + armOffset, 5, 3);
      
      // CINTA ROJA en brazo izquierdo
      gfx.fillStyle(0xff0000, 1);
      gfx.fillRect(-14, -4 + by + armOffset, 6, 3);
      gfx.fillStyle(0xff3838, 0.6);
      gfx.fillRect(-14, -4 + by + armOffset, 6, 1);

      // Brazo derecho
      gfx.fillStyle(0x5a5e64, 1);
      gfx.fillRect(8, -8 + by - armOffset, 5, 13);
      gfx.fillStyle(0xd4a574, 1);
      gfx.fillRect(8, 4 + by - armOffset, 5, 3);
      
      // -- CABEZA --
      // Cuello
      gfx.fillStyle(0xd4a574, 1);
      gfx.fillRect(-3, -14 + by, 6, 5);
      // Cara
      gfx.fillStyle(0xd4a574, 1);
      gfx.fillCircle(0, -18 + by, 7);
      // Cabello
      gfx.fillStyle(0x2a2220, 1);
      gfx.fillEllipse(0, -22 + by, 14, 7);
      gfx.fillRect(-7, -22 + by, 14, 4);
      // Ojos
      gfx.fillStyle(0x1a1a1a, 1);
      gfx.fillCircle(isFacingLeft ? -5 : -3, -18 + by, 1.2);
      gfx.fillCircle(isFacingLeft ? -1 : 3, -18 + by, 1.2);
      
      // Contorno sutil
      gfx.lineStyle(1, 0xffffff, 0.08);
      gfx.strokeCircle(0, -18 + by, 8);
      gfx.strokeRoundedRect(-10, -11 + by, 20, 18, 2);
    };

    // Dibujado inicial
    drawCharacter(charGfx, false, 0);

    // Hitbox invisible para la física
    const hitbox = scene.add.rectangle(x, y, 18, 28, 0xff0000, 0);
    hitbox.setDepth(20);
    scene.physics.add.existing(hitbox);
    hitbox.body.setCollideWorldBounds(true);

    // Sincronizar posición y animar en cada frame
    const updateFn = (time, delta) => {
      if (hitbox && hitbox.body) {
        charGfx.setPosition(hitbox.x, hitbox.y);
        
        // Determinar si se está moviendo
        const vx = hitbox.body.velocity.x;
        const vy = hitbox.body.velocity.y;
        const speed = Math.sqrt(vx * vx + vy * vy);
        const isWalking = speed > 10;
        
        if (vx < -10) isFacingLeft = true;
        else if (vx > 10) isFacingLeft = false;

        drawCharacter(charGfx, isWalking, delta);
      }
    };
    
    scene.events.on('update', updateFn);
    scene.events.once('shutdown', () => {
      scene.events.off('update', updateFn);
    });

    return { hitbox, charGfx };
  }
  
  /**
   * Mejorar jugador existente (agrega glow al player que ya tiene physics)
   */
  static enhancePlayer(scene, player) {
    // Agregar colisión con límites del mundo
    if (player.body) {
      player.body.setCollideWorldBounds(true);
    }

    // Glow rojo
    const glow = scene.add.graphics();
    glow.fillStyle(0xff0000, 0.15);
    glow.fillCircle(0, 0, 30);
    glow.fillStyle(0xff0000, 0.06);
    glow.fillCircle(0, 0, 50);
    glow.setDepth(player.depth - 1);
    
    // Actualizar posición del glow
    const updateFn = () => {
      if (player && player.x !== undefined) {
        glow.setPosition(player.x, player.y);
      }
    };
    scene.events.on('update', updateFn);
    scene.events.once('shutdown', () => {
      scene.events.off('update', updateFn);
    });
    
    // Animación idle (pulso)
    scene.tweens.add({
      targets: glow,
      scaleX: 1.15,
      scaleY: 1.15,
      alpha: 0.3,
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
    
    return glow;
  }
  
  /**
   * Crear título de nivel HD con efectos cinematográficos
   */
  static createLevelTitle(scene, title, subtitle = '') {
    const { width, height } = scene.scale;
    
    const container = scene.add.container(width / 2, height / 2).setDepth(200).setAlpha(0);

    // Título principal HD
    const titleText = scene.add.text(0, -40, title.toUpperCase(), {
      fontFamily: 'Outfit, Arial',
      fontSize: '48px',
      color: '#ffffff',
      fontStyle: '900',
      letterSpacing: 15
    }).setOrigin(0.5);
    
    titleText.setShadow(0, 0, 'rgba(255, 51, 51, 0.5)', 20, true, true);
    
    // Subtítulo HD
    let subtitleText = null;
    if (subtitle) {
      subtitleText = scene.add.text(0, 20, `― ${subtitle.toUpperCase()} ―`, {
        fontFamily: 'Inter, Arial',
        fontSize: '14px',
        color: '#ff3333',
        letterSpacing: 10
      }).setOrigin(0.5);
    }
    
    container.add([titleText]);
    if (subtitleText) container.add(subtitleText);

    // Fade in + Glitch inicial
    scene.tweens.add({
      targets: container,
      alpha: 1,
      duration: 1200,
      ease: 'Cubic.easeOut',
      onComplete: () => {
        // Mantener y luego Fade Out
        scene.time.delayedCall(2500, () => {
          scene.tweens.add({
            targets: container,
            alpha: 0,
            scale: 1.1,
            duration: 1000,
            ease: 'Power2.easeIn',
            onComplete: () => container.destroy()
          });
        });
      }
    });

    return container;
  }
  
  /**
   * Crear efecto de parpadeo rojo (flash)
   */
  static createRedFlash(scene, duration = 100) {
    const { width, height } = scene.scale;
    
    const flash = scene.add.rectangle(width / 2, height / 2, width, height, 0xff0000, 0);
    flash.setDepth(2000);
    
    scene.tweens.add({
      targets: flash,
      alpha: 0.3,
      duration: duration / 2,
      yoyo: true,
      onComplete: () => {
        flash.destroy();
      }
    });
  }
  
  /**
   * Crear efecto de shake en cámara
   */
  static cameraShake(scene, intensity = 0.005, duration = 200) {
    scene.cameras.main.shake(duration, intensity);
  }
  
  /**
   * Crear partículas rojas sutiles
   */
  static createRedParticles(scene) {
    const { width, height } = scene.scale;
    
    const particles = scene.add.graphics();
    particles.setDepth(50);
    
    const particleData = [];
    for (let i = 0; i < 15; i++) {
      particleData.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        alpha: Math.random() * 0.3
      });
    }
    
    scene.time.addEvent({
      delay: 50,
      callback: () => {
        particles.clear();
        
        particleData.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;
          
          // Wrap around
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
          
          particles.fillStyle(0xff0000, p.alpha);
          particles.fillCircle(p.x, p.y, p.size);
        });
      },
      loop: true
    });
    
    return particles;
  }

  // ═══════════════════════════════════════════════════
  // NUEVAS FUNCIONES PROCEDURALES
  // ═══════════════════════════════════════════════════

  /**
   * Viñeta circular premium con gradientes radiales simulados
   */
  static createDarkVignette(scene) {
    const { width, height } = scene.scale;
    const vignette = scene.add.graphics();
    vignette.setDepth(900);

    const cx = width / 2;
    const cy = height / 2;
    const maxRadius = Math.sqrt(cx * cx + cy * cy);
    const rings = 30;

    for (let i = rings; i >= 0; i--) {
      const ratio = i / rings;
      const radius = maxRadius * ratio;
      const alpha = Math.pow(1 - ratio, 2.5) * 0.85;
      vignette.fillStyle(0x000000, alpha);
      vignette.fillCircle(cx, cy, radius);
    }

    return vignette;
  }

  /**
   * Lluvia procedural con gotas y charcos
   */
  static createProceduralRain(scene, intensity = 1) {
    const { width, height } = scene.scale;
    const rainGfx = scene.add.graphics();
    rainGfx.setDepth(800);

    const dropCount = Math.floor(80 * intensity);
    const drops = [];
    for (let i = 0; i < dropCount; i++) {
      drops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        speed: 4 + Math.random() * 6,
        len: 8 + Math.random() * 16,
        alpha: 0.1 + Math.random() * 0.25
      });
    }

    // Charcos estáticos
    const puddles = scene.add.graphics();
    puddles.setDepth(- 90);
    const puddleCount = 4 + Math.floor(Math.random() * 4);
    for (let i = 0; i < puddleCount; i++) {
      const px = 100 + Math.random() * (width - 200);
      const py = height - 80 + Math.random() * 40;
      const pw = 40 + Math.random() * 80;
      const ph = 4 + Math.random() * 6;
      puddles.fillStyle(0x1a1f24, 0.5);
      puddles.fillEllipse(px, py, pw, ph);
      puddles.fillStyle(0x666a6f, 0.15);
      puddles.fillEllipse(px, py - 1, pw * 0.7, ph * 0.5);
    }

    // Animación de gotas
    scene.time.addEvent({
      delay: 30,
      callback: () => {
        rainGfx.clear();
        drops.forEach(d => {
          d.y += d.speed;
          d.x -= d.speed * 0.15;
          if (d.y > height) {
            d.y = -d.len;
            d.x = Math.random() * (width + 100);
          }
          if (d.x < -20) {
            d.x = width + 20;
          }
          rainGfx.lineStyle(1, 0x666a6f, d.alpha);
          rainGfx.lineBetween(d.x, d.y, d.x - d.speed * 0.15 * 2, d.y - d.len);
        });
      },
      loop: true
    });

    return { rainGfx, puddles };
  }

  /**
   * Niebla animada con capas
   */
  static createProceduralFog(scene, color = 0x1a1f24, alpha = 0.15) {
    const { width, height } = scene.scale;
    const fogLayers = [];

    for (let i = 0; i < 3; i++) {
      const fog = scene.add.graphics();
      fog.setDepth(700 + i);
      fog.fillStyle(color, alpha * (1 - i * 0.3));

      const yBase = height * 0.4 + i * 80;
      for (let x = 0; x < width; x += 60) {
        const fh = 40 + Math.random() * 60;
        fog.fillEllipse(x + Math.random() * 30, yBase + Math.random() * 40, 120 + Math.random() * 80, fh);
      }

      fog.setAlpha(0.6 + i * 0.15);
      
      scene.tweens.add({
        targets: fog,
        x: 30 + i * 15,
        alpha: 0.3 + i * 0.1,
        duration: 6000 + i * 2000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
      fogLayers.push(fog);
    }

    return fogLayers;
  }

  /**
   * Apartamento top-down: cama, escritorio, TV, mural, caja de cintas
   */
  static createProceduralApartment(scene) {
    const { width, height } = scene.scale;
    const g = scene.add.graphics();
    g.setDepth(-80);

    // Vignette / Sombras de esquina (Ambiente claustrofóbico)
    const bgGfx = scene.add.graphics();
    bgGfx.setDepth(-81);
    bgGfx.fillStyle(0x050607, 1);
    bgGfx.fillRect(0, 0, width, height);
    
    // Piso del apartamento (madera detallada)
    g.fillStyle(0x0a0c0e, 1);
    g.fillRect(100, 60, width - 200, height - 120);
    g.lineStyle(1, 0x050607, 0.8);
    for (let x = 100; x < width - 100; x += 24) {
      g.lineBetween(x, 60, x, height - 60);
    }
    for (let i = 0; i < 80; i++) {
        const rx = 100 + Math.random() * (width - 200);
        const ry = 60 + Math.random() * (height - 120);
        g.lineBetween(rx, ry, rx + 24, ry);
    }

    // Viñeta interior (sombras hacia el centro)
    g.fillStyle(0x000000, 0.4);
    g.fillEllipse(0, 0, 400, 400);
    g.fillEllipse(width, 0, 400, 400);
    g.fillEllipse(0, height, 400, 400);
    g.fillEllipse(width, height, 400, 400);

    // Alfombra con patrón texturizado
    g.fillStyle(0x1a0606, 0.7);
    g.fillRect(width / 2 - 120, height / 2 - 80, 240, 160);
    g.lineStyle(2, 0x0f0303, 1);
    g.strokeRect(width / 2 - 120, height / 2 - 80, 240, 160);
    g.fillStyle(0x2a0a0a, 0.6);
    for(let k=0; k<15; k++) {
        g.fillRect(width / 2 - 110 + Math.random() * 220, height / 2 - 70 + Math.random() * 140, Math.random() * 30, Math.random() * 15);
    }

    // Paredes perimetrales (Burdeos oscuro con bisel)
    const wallG = scene.add.graphics();
    wallG.setDepth(-70);
    wallG.fillStyle(0x0a0303, 1); // Más oscuro
    wallG.fillRect(80, 40, width - 160, 20); // Top
    wallG.fillRect(80, height - 60, width - 160, 20); // Bottom
    wallG.fillRect(80, 40, 20, height - 80); // Left
    wallG.fillRect(width - 100, 40, 20, height - 80); // Right
    wallG.lineStyle(2, 0x1f0606, 0.8);
    wallG.strokeRect(100, 60, width - 200, height - 120);

    // Puerta
    const doorG = scene.add.graphics();
    doorG.setDepth(-65);
    doorG.fillStyle(0x050607, 1);
    doorG.fillRect(width / 2 - 40, height - 60, 80, 20);
    doorG.fillStyle(0x222222, 1);
    doorG.fillCircle(width / 2 + 25, height - 50, 4); 

    // Helper de sombras
    const dropShadow = (gfx, x, y, w, h, radius = 0) => {
        gfx.fillStyle(0x000000, 0.6);
        gfx.fillRect(x + 5, y + 5, w, h);
    };

    // --- Cama Realista ---
    const bedG = scene.add.graphics();
    bedG.setDepth(-60);
    dropShadow(bedG, 110, 70, 140, 220); // Sombra cama
    bedG.fillStyle(0x1a0505, 1); // Sábana base
    bedG.fillRect(110, 70, 140, 220);
    // Rayas de sábana
    bedG.lineStyle(2, 0x240a0a, 0.5);
    for(let i = 150; i < 280; i+=10) {
        bedG.lineBetween(110, i, 250, i);
    }
    // Almohada más curva
    bedG.fillStyle(0x000000, 0.3); // Sombra almohada
    bedG.fillEllipse(185, 95, 105, 45); 
    bedG.fillStyle(0x0a0c0e, 1); 
    bedG.fillEllipse(180, 90, 105, 45);
    
    // --- Escritorio Detallado ---
    const deskG = scene.add.graphics();
    deskG.setDepth(-60);
    dropShadow(deskG, width - 280, 70, 170, 90);
    deskG.fillStyle(0x0f1114, 1); // Madera mesa
    deskG.fillRect(width - 280, 70, 170, 90);
    // Base monitor
    deskG.fillStyle(0x050505, 1);
    deskG.fillRect(width - 215, 110, 10, 10);
    deskG.fillCircle(width - 210, 120, 15);
    // Monitor
    deskG.fillStyle(0x000000, 1);
    deskG.fillRect(width - 240, 80, 60, 40);
    // Pantalla de monitor brillante
    deskG.fillStyle(0x052205, 0.9);
    deskG.fillRect(width - 235, 85, 50, 30);
    deskG.fillStyle(0x00ff00, 0.3); // Brillo verde
    deskG.lineBetween(width - 230, 90, width - 215, 90);
    deskG.lineBetween(width - 230, 95, width - 220, 95);
    // Teclado
    deskG.fillStyle(0x050505, 1);
    deskG.fillRect(width - 235, 130, 60, 18);
    deskG.fillStyle(0x222222, 1);
    for(let bx=width-232; bx<width-178; bx+=6) {
        for(let by=132; by<146; by+=6) {
            deskG.fillRect(bx, by, 4, 4); // Teclas individuales
        }
    }
    // MousePad y Mouse
    deskG.fillStyle(0x1a1a1a, 1);
    deskG.fillRect(width - 160, 125, 30, 30);
    deskG.fillStyle(0xff0000, 0.4); // Luz del mouse optical
    deskG.fillEllipse(width - 145, 140, 8, 12);
    deskG.fillStyle(0x050505, 1);
    deskG.fillEllipse(width - 145, 140, 10, 15);
    // Silla Ergonomica
    deskG.fillStyle(0x000000, 0.4); // Sombra silla
    deskG.fillEllipse(width - 200, 185, 30, 30);
    deskG.fillStyle(0x080808, 1);
    deskG.fillEllipse(width - 205, 180, 25, 25);
    deskG.fillStyle(0x111111, 1); // Respaldo
    deskG.fillRect(width - 190, 168, 10, 24);

    // --- Mural de Investigación Detallado ---
    const muralG = scene.add.graphics();
    muralG.setDepth(-60);
    muralG.fillStyle(0x331a0a, 1); // Tablero corcho
    muralG.fillRect(width - 110, 220, 20, 200);
    muralG.fillStyle(0x110502, 1); // Borde
    muralG.fillRect(width - 110, 220, 5, 200);
    // Hilos rojos con pines (chinchetas)
    muralG.lineStyle(1.5, 0xff0000, 0.9);
    muralG.lineBetween(width - 105, 250, width - 102, 300);
    muralG.lineBetween(width - 105, 280, width - 108, 380);
    muralG.fillStyle(0xffff00, 1); // Pines dorados
    muralG.fillCircle(width - 105, 250, 2);
    muralG.fillCircle(width - 102, 300, 2);
    muralG.fillCircle(width - 108, 380, 2);
    // Documentos/Fotos
    muralG.fillStyle(0xeeeeee, 0.9);
    muralG.fillRect(width - 108, 240, 6, 8);
    muralG.fillRect(width - 104, 296, 8, 10);
    muralG.fillRect(width - 108, 376, 5, 8);
    muralG.fillStyle(0x222222, 1);
    muralG.fillRect(width - 108, 241, 6, 4);

    // --- TV Antigua de Tubo ---
    const tvG = scene.add.graphics();
    tvG.setDepth(-60);
    dropShadow(tvG, width / 2 - 60, 60, 120, 75);
    tvG.fillStyle(0x1a1a1a, 1); // Carcasa
    tvG.fillRect(width / 2 - 60, 60, 120, 80);
    tvG.fillStyle(0x0a0c0e, 1); // Marco Interior
    tvG.fillRect(width / 2 - 55, 65, 90, 70);
    // Panel de botones y ranuras laterales
    tvG.fillStyle(0x222222, 1);
    tvG.fillRect(width / 2 + 40, 65, 15, 70);
    tvG.fillStyle(0x111111, 1);
    for(let ty=70; ty<90; ty+=4) tvG.fillRect(width / 2 + 42, ty, 10, 2); // Ventilador
    tvG.fillCircle(width / 2 + 47, 105, 4); // Perilla de volumen
    tvG.fillCircle(width / 2 + 47, 120, 4); // Perilla de volumen
    // Antenas V
    tvG.lineStyle(2, 0xaaaaaa, 0.9);
    tvG.lineBetween(width / 2 - 10, 60, width / 2 - 35, 20);
    tvG.lineBetween(width / 2 - 10, 60, width / 2 + 25, 10);

    // Pantalla de TV Dinámica
    const tvScreenGfx = scene.add.graphics();
    tvScreenGfx.setDepth(-59);
    scene.time.addEvent({
      delay: 50,
      callback: () => {
        tvScreenGfx.clear();
        tvScreenGfx.fillStyle(0x050a14, 1);
        tvScreenGfx.fillEllipse(width / 2 - 10, 100, 80, 60); // CRT Redondeado
        // Capas de estática
        for (let i = 0; i < 50; i++) {
          tvScreenGfx.fillStyle(Math.random() > 0.5 ? 0xffffff : 0x222222, Math.random() * 0.5);
          tvScreenGfx.fillRect(width / 2 - 45 + Math.random() * 70, 75 + Math.random() * 50, Math.random() * 10, Math.random() * 3);
        }
        // Scanlines del TV
        tvScreenGfx.fillStyle(0x000000, 0.4);
        for(let l=75; l<125; l+=4) tvScreenGfx.fillRect(width / 2 - 45, l, 70, 2);
      },
      loop: true
    });

    // --- Caja de cintas y Glow Escalofriante ---
    const boxG = scene.add.graphics();
    boxG.setDepth(-60);
    // Glow ambiental
    boxG.fillStyle(0xff0000, 0.15);
    boxG.fillEllipse(width / 2, height / 2 + 80, 100, 60);
    // Caja Cartón Oscuro
    dropShadow(boxG, width / 2 - 30, height / 2 + 60, 60, 50);
    boxG.fillStyle(0x141010, 1); 
    boxG.fillRect(width / 2 - 30, height / 2 + 60, 60, 50);
    // Solapas de cartón abriéndose
    boxG.fillStyle(0x1a1212, 1);
    boxG.fillTriangle(width / 2 - 30, height / 2 + 60, width / 2 - 45, height / 2 + 50, width / 2 - 30, height / 2 + 110);
    boxG.fillTriangle(width / 2 + 30, height / 2 + 60, width / 2 + 45, height / 2 + 50, width / 2 + 30, height / 2 + 110);
    // Cintas adentro
    boxG.fillStyle(0xff0000, 0.9);
    boxG.fillRect(width / 2 - 20, height / 2 + 65, 8, 30);
    boxG.fillStyle(0xbb0000, 0.9);
    boxG.fillRect(width / 2 - 5, height / 2 + 68, 8, 27);
    boxG.fillStyle(0xdd0000, 1);
    boxG.fillRect(width / 2 + 10, height / 2 + 65, 8, 30);
    
    return { g, wallG, bedG, deskG, tvG, tvScreenGfx, muralG, boxG, doorG };
  }

  /**
   * Calles oscuras: asfalto, faroles, charcos, autos, callejones
   */
  static createProceduralStreet(scene) {
    const { width, height } = scene.scale;
    const g = scene.add.graphics();
    g.setDepth(-80);

    // Cielo nocturno
    g.fillStyle(0x000f14, 1);
    g.fillRect(0, 0, width, height * 0.35);

    // Asfalto
    g.fillStyle(0x1a1f24, 1);
    g.fillRect(0, height * 0.35, width, height * 0.65);

    // Grietas en asfalto
    g.lineStyle(1, 0x000f14, 0.5);
    for (let i = 0; i < 12; i++) {
      const cx = Math.random() * width;
      const cy = height * 0.5 + Math.random() * (height * 0.4);
      const len = 20 + Math.random() * 60;
      const angle = Math.random() * Math.PI;
      g.lineBetween(cx, cy, cx + Math.cos(angle) * len, cy + Math.sin(angle) * len);
    }

    // Línea central de la calle
    const lineG = scene.add.graphics();
    lineG.setDepth(-79);
    lineG.lineStyle(3, 0x666a6f, 0.3);
    for (let x = 0; x < width; x += 50) {
      lineG.lineBetween(x, height * 0.55, x + 30, height * 0.55);
    }

    // Vereda/acera
    g.fillStyle(0x666a6f, 0.15);
    g.fillRect(0, height * 0.35, width, 30);
    g.fillRect(0, height * 0.75, width, 30);

    // --- Edificios de fondo (siluetas) ---
    const bldgG = scene.add.graphics();
    bldgG.setDepth(-85);
    const buildingData = [
      { x: 30, w: 120, h: 200 },
      { x: 170, w: 100, h: 160 },
      { x: 290, w: 80, h: 220 },
      { x: 400, w: 130, h: 180 },
      { x: 560, w: 90, h: 240 },
      { x: 680, w: 140, h: 190 },
      { x: 850, w: 110, h: 210 },
      { x: 990, w: 100, h: 170 },
      { x: 1110, w: 120, h: 230 }
    ];
    buildingData.forEach(b => {
      const by = height * 0.35 - b.h;
      bldgG.fillStyle(0x000f14, 0.9);
      bldgG.fillRect(b.x, by, b.w, b.h + 5);
      bldgG.lineStyle(1, 0x1a1f24, 0.4);
      bldgG.strokeRect(b.x, by, b.w, b.h + 5);
      // Ventanas
      for (let wy = by + 20; wy < by + b.h - 20; wy += 30) {
        for (let wx = b.x + 15; wx < b.x + b.w - 15; wx += 25) {
          const lit = Math.random() > 0.7;
          bldgG.fillStyle(lit ? 0xff3838 : 0x1a1f24, lit ? 0.3 : 0.5);
          bldgG.fillRect(wx, wy, 12, 10);
        }
      }
    });

    // --- Faroles ---
    const lampG = scene.add.graphics();
    lampG.setDepth(-70);
    const lampPositions = [200, 550, 900];
    lampPositions.forEach(lx => {
      // Poste
      lampG.lineStyle(3, 0x666a6f, 0.6);
      lampG.lineBetween(lx, height * 0.35, lx, height * 0.2);
      // Brazo
      lampG.lineBetween(lx, height * 0.2, lx + 15, height * 0.18);
      // Luz (halo)
      lampG.fillStyle(0xff3838, 0.06);
      lampG.fillCircle(lx + 15, height * 0.18, 60);
      lampG.fillStyle(0xff3838, 0.12);
      lampG.fillCircle(lx + 15, height * 0.18, 30);
      lampG.fillStyle(0xffffff, 0.2);
      lampG.fillCircle(lx + 15, height * 0.18, 5);
    });

    // Animación de parpadeo de faroles
    scene.time.addEvent({
      delay: 3000 + Math.random() * 4000,
      callback: () => {
        lampG.setAlpha(0.4);
        scene.time.delayedCall(100, () => lampG.setAlpha(1));
      },
      loop: true
    });

    // --- Autos estacionados ---
    const carG = scene.add.graphics();
    carG.setDepth(-75);
    const carPositions = [
      { x: 100, y: height * 0.62 },
      { x: 700, y: height * 0.62 },
      { x: 1050, y: height * 0.48 }
    ];
    carPositions.forEach(c => {
      // Cuerpo del auto
      carG.fillStyle(0x1a1f24, 0.9);
      carG.fillRect(c.x, c.y, 80, 35);
      // Techo
      carG.fillStyle(0x000f14, 0.9);
      carG.fillRect(c.x + 15, c.y - 15, 50, 18);
      // Ventanas
      carG.fillStyle(0x1a1f24, 0.6);
      carG.fillRect(c.x + 18, c.y - 12, 20, 12);
      carG.fillRect(c.x + 42, c.y - 12, 20, 12);
      // Ruedas
      carG.fillStyle(0x000f14, 1);
      carG.fillCircle(c.x + 15, c.y + 35, 6);
      carG.fillCircle(c.x + 65, c.y + 35, 6);
      // Luces traseras rojas
      carG.fillStyle(0xff0000, 0.4);
      carG.fillRect(c.x, c.y + 5, 4, 8);
    });

    // --- Callejón oscuro ---
    const alleyG = scene.add.graphics();
    alleyG.setDepth(-82);
    alleyG.fillStyle(0x000000, 0.8);
    alleyG.fillRect(380, height * 0.35 - 180, 40, 180);
    alleyG.fillStyle(0x2a0000, 0.2);
    alleyG.fillRect(385, height * 0.35 - 100, 30, 100);

    return { g, lineG, bldgG, lampG, carG, alleyG };
  }

  /**
   * Ferretería: estantes, herramientas, caja registradora, puerta trasera
   */
  static createProceduralHardwareStore(scene) {
    const { width, height } = scene.scale;
    const g = scene.add.graphics();
    g.setDepth(-80);

    // Piso de baldosas (patrón ajedrez)
    for (let y = 0; y < height; y += 40) {
      for (let x = 0; x < width; x += 40) {
        const dark = ((x / 40) + (y / 40)) % 2 === 0;
        g.fillStyle(dark ? 0x1a1f24 : 0x000f14, 1);
        g.fillRect(x, y, 40, 40);
      }
    }

    // Paredes
    g.fillStyle(0x2a0000, 0.4);
    g.fillRect(0, 0, width, 80);
    g.fillRect(0, 0, 20, height);
    g.fillRect(width - 20, 0, 20, height);
    g.lineStyle(2, 0x666a6f, 0.3);
    g.strokeRect(20, 80, width - 40, height - 80);

    // --- Estantes (izquierda y derecha) ---
    const shelfG = scene.add.graphics();
    shelfG.setDepth(-75);
    const shelves = [
      { x: 50, y: 100, w: 150, h: 500 },
      { x: 250, y: 130, w: 120, h: 470 },
      { x: width - 200, y: 100, w: 150, h: 500 },
      { x: width - 350, y: 150, w: 120, h: 450 }
    ];
    shelves.forEach(s => {
      shelfG.fillStyle(0x1a1f24, 0.9);
      shelfG.fillRect(s.x, s.y, s.w, s.h);
      shelfG.lineStyle(1, 0x666a6f, 0.5);
      shelfG.strokeRect(s.x, s.y, s.w, s.h);
      // Repisas horizontales
      for (let sy = s.y + 60; sy < s.y + s.h; sy += 70) {
        shelfG.lineStyle(2, 0x666a6f, 0.4);
        shelfG.lineBetween(s.x, sy, s.x + s.w, sy);
        // Objetos en repisas
        for (let ox = s.x + 10; ox < s.x + s.w - 20; ox += 25) {
          if (Math.random() > 0.3) {
            const objH = 10 + Math.random() * 25;
            const objColor = Math.random() > 0.7 ? 0xff0000 : 0x666a6f;
            shelfG.fillStyle(objColor, 0.4);
            shelfG.fillRect(ox, sy - objH, 15, objH);
          }
        }
      }
    });

    // --- Mostrador central ---
    const counterG = scene.add.graphics();
    counterG.setDepth(-74);
    const counterX = width / 2 - 120;
    const counterY = height - 200;
    counterG.fillStyle(0x1a1f24, 1);
    counterG.fillRect(counterX, counterY, 240, 60);
    counterG.lineStyle(2, 0x666a6f, 0.6);
    counterG.strokeRect(counterX, counterY, 240, 60);

    // Caja registradora
    counterG.fillStyle(0x000f14, 1);
    counterG.fillRect(counterX + 80, counterY - 35, 80, 35);
    counterG.lineStyle(1, 0x666a6f, 0.5);
    counterG.strokeRect(counterX + 80, counterY - 35, 80, 35);
    // Pantallita
    counterG.fillStyle(0x2a0000, 0.6);
    counterG.fillRect(counterX + 90, counterY - 30, 40, 15);
    // Teclas
    counterG.fillStyle(0x666a6f, 0.3);
    for (let kx = 0; kx < 4; kx++) {
      for (let ky = 0; ky < 2; ky++) {
        counterG.fillRect(counterX + 90 + kx * 10, counterY - 12 + ky * 6, 6, 4);
      }
    }

    // --- Herramientas en la pared superior ---
    const toolG = scene.add.graphics();
    toolG.setDepth(-76);
    // Tablero pegboard
    toolG.fillStyle(0x1a1f24, 0.8);
    toolG.fillRect(430, 10, 400, 65);
    toolG.lineStyle(1, 0x666a6f, 0.3);
    toolG.strokeRect(430, 10, 400, 65);
    // Herramientas colgadas (siluetas)
    // Martillo
    toolG.lineStyle(3, 0x666a6f, 0.6);
    toolG.lineBetween(470, 20, 470, 55);
    toolG.fillStyle(0x666a6f, 0.5);
    toolG.fillRect(460, 15, 20, 10);
    // Llave
    toolG.lineStyle(2, 0x666a6f, 0.5);
    toolG.lineBetween(530, 20, 530, 60);
    toolG.fillCircle(530, 18, 6);
    // Sierra
    toolG.lineStyle(2, 0x666a6f, 0.5);
    toolG.lineBetween(590, 25, 650, 25);
    toolG.lineBetween(590, 25, 590, 60);
    // Destornillador
    toolG.lineStyle(3, 0xff0000, 0.3);
    toolG.lineBetween(710, 20, 710, 60);
    toolG.fillStyle(0xff0000, 0.4);
    toolG.fillRect(705, 15, 10, 12);

    // --- Puerta trasera ---
    const doorG = scene.add.graphics();
    doorG.setDepth(-77);
    doorG.fillStyle(0x000f14, 0.9);
    doorG.fillRect(width / 2 - 35, height - 20, 70, 20);
    doorG.lineStyle(2, 0x666a6f, 0.6);
    doorG.strokeRect(width / 2 - 35, height - 20, 70, 20);
    // "SALIDA" text
    scene.add.text(width / 2, height - 10, 'SALIDA', {
      fontFamily: 'Arial', fontSize: '9px', color: '#ff3838'
    }).setOrigin(0.5).setDepth(-76).setAlpha(0.6);

    // Lámpara fluorescente (parpadeo)
    const fluoro = scene.add.graphics();
    fluoro.setDepth(-65);
    scene.time.addEvent({
      delay: 4000,
      callback: () => {
        fluoro.clear();
        fluoro.fillStyle(0xffffff, 0.04);
        fluoro.fillRect(0, 0, width, height);
        scene.time.delayedCall(80, () => fluoro.clear());
        scene.time.delayedCall(150, () => {
          fluoro.fillStyle(0xffffff, 0.03);
          fluoro.fillRect(0, 0, width, height);
          scene.time.delayedCall(50, () => fluoro.clear());
        });
      },
      loop: true
    });

    return { g, shelfG, counterG, toolG, doorG, fluoro };
  }

  /**
   * Puente peatonal: barandas, carretera debajo, neones lejanos
   */
  static createProceduralBridge(scene) {
    const { width, height } = scene.scale;
    const g = scene.add.graphics();
    g.setDepth(-80);

    // Cielo nocturno
    g.fillStyle(0x000f14, 1);
    g.fillRect(0, 0, width, height);

    // Ciudad lejana (siluetas)
    const cityG = scene.add.graphics();
    cityG.setDepth(-85);
    for (let i = 0; i < 20; i++) {
      const bx = i * 70 + Math.random() * 20;
      const bh = 60 + Math.random() * 120;
      cityG.fillStyle(0x1a1f24, 0.5);
      cityG.fillRect(bx, height * 0.3 - bh, 50 + Math.random() * 30, bh);
      // Ventanitas lejanas
      for (let wy = height * 0.3 - bh + 10; wy < height * 0.3 - 10; wy += 15) {
        for (let wx = bx + 5; wx < bx + 50; wx += 12) {
          if (Math.random() > 0.6) {
            cityG.fillStyle(0xff3838, 0.15);
            cityG.fillRect(wx, wy, 4, 4);
          }
        }
      }
    }

    // Neones lejanos
    const neonG = scene.add.graphics();
    neonG.setDepth(-84);
    const neonColors = [0xff0000, 0xff3838];
    for (let i = 0; i < 5; i++) {
      const nx = 100 + Math.random() * (width - 200);
      const ny = height * 0.15 + Math.random() * (height * 0.15);
      const nc = neonColors[Math.floor(Math.random() * neonColors.length)];
      neonG.fillStyle(nc, 0.08);
      neonG.fillCircle(nx, ny, 20 + Math.random() * 15);
      neonG.fillStyle(nc, 0.2);
      neonG.fillCircle(nx, ny, 5);
    }
    scene.tweens.add({
      targets: neonG,
      alpha: 0.5,
      duration: 2000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Carretera debajo
    const roadG = scene.add.graphics();
    roadG.setDepth(-82);
    roadG.fillStyle(0x1a1f24, 0.8);
    roadG.fillRect(0, height * 0.55, width, 120);
    roadG.lineStyle(2, 0x666a6f, 0.2);
    for (let x = 0; x < width; x += 60) {
      roadG.lineBetween(x, height * 0.61, x + 35, height * 0.61);
    }

    // Autos pasando (animados)
    const carLight = scene.add.graphics();
    carLight.setDepth(-81);
    const cars = [];
    for (let i = 0; i < 4; i++) {
      cars.push({
        x: Math.random() * width,
        y: height * 0.57 + Math.random() * 30,
        speed: 1 + Math.random() * 2,
        dir: Math.random() > 0.5 ? 1 : -1
      });
    }
    scene.time.addEvent({
      delay: 40,
      callback: () => {
        carLight.clear();
        cars.forEach(c => {
          c.x += c.speed * c.dir;
          if (c.x > width + 50) c.x = -50;
          if (c.x < -50) c.x = width + 50;
          // Luces de auto
          const headColor = c.dir > 0 ? 0xffffff : 0xff0000;
          carLight.fillStyle(headColor, 0.4);
          carLight.fillCircle(c.x, c.y, 3);
          carLight.fillStyle(headColor, 0.08);
          carLight.fillCircle(c.x, c.y, 15);
        });
      },
      loop: true
    });

    // --- Puente (plataforma) ---
    const bridgeG = scene.add.graphics();
    bridgeG.setDepth(-78);
    const bridgeY = height * 0.42;
    // Piso del puente
    bridgeG.fillStyle(0x1a1f24, 1);
    bridgeG.fillRect(0, bridgeY, width, 50);
    bridgeG.lineStyle(2, 0x666a6f, 0.5);
    bridgeG.strokeRect(0, bridgeY, width, 50);
    // Líneas del piso
    bridgeG.lineStyle(1, 0x666a6f, 0.2);
    for (let x = 0; x < width; x += 30) {
      bridgeG.lineBetween(x, bridgeY, x, bridgeY + 50);
    }

    // Barandas
    bridgeG.lineStyle(3, 0x666a6f, 0.7);
    bridgeG.lineBetween(0, bridgeY - 5, width, bridgeY - 5);
    bridgeG.lineBetween(0, bridgeY + 55, width, bridgeY + 55);
    // Postes baranda
    for (let x = 0; x < width; x += 60) {
      bridgeG.lineStyle(2, 0x666a6f, 0.5);
      bridgeG.lineBetween(x, bridgeY - 5, x, bridgeY - 35);
      bridgeG.lineBetween(x, bridgeY + 55, x, bridgeY + 85);
    }
    // Baranda superior
    bridgeG.lineStyle(2, 0x666a6f, 0.6);
    bridgeG.lineBetween(0, bridgeY - 35, width, bridgeY - 35);

    return { g, cityG, neonG, roadG, carLight, bridgeG };
  }

  /**
   * Zona industrial: contenedores, estacionamiento, reparto
   */
  static createProceduralIndustrialZone(scene) {
    const { width, height } = scene.scale;
    const g = scene.add.graphics();
    g.setDepth(-80);

    // Suelo industrial
    g.fillStyle(0x1a1f24, 1);
    g.fillRect(0, 0, width, height);
    // Manchas de aceite
    for (let i = 0; i < 8; i++) {
      g.fillStyle(0x000f14, 0.5);
      g.fillEllipse(Math.random() * width, Math.random() * height, 40 + Math.random() * 60, 15 + Math.random() * 20);
    }
    // Líneas del estacionamiento
    g.lineStyle(2, 0x666a6f, 0.2);
    for (let x = 100; x < width - 100; x += 100) {
      g.lineBetween(x, height - 200, x, height - 50);
    }

    // Cielo/fondo industrial
    const skyG = scene.add.graphics();
    skyG.setDepth(-85);
    skyG.fillStyle(0x000f14, 1);
    skyG.fillRect(0, 0, width, height * 0.3);
    // Chimeneas humeantes
    skyG.fillStyle(0x1a1f24, 0.8);
    skyG.fillRect(200, height * 0.1, 30, height * 0.2);
    skyG.fillRect(800, height * 0.05, 25, height * 0.25);
    // Humo
    const smokeG = scene.add.graphics();
    smokeG.setDepth(-83);
    const smokeParts = [];
    for (let i = 0; i < 10; i++) {
      smokeParts.push({
        x: 215 + Math.random() * 15,
        y: height * 0.1 - Math.random() * 40,
        size: 10 + Math.random() * 20,
        speed: 0.2 + Math.random() * 0.3
      });
      smokeParts.push({
        x: 812 + Math.random() * 15,
        y: height * 0.05 - Math.random() * 40,
        size: 10 + Math.random() * 20,
        speed: 0.2 + Math.random() * 0.3
      });
    }
    scene.time.addEvent({
      delay: 60,
      callback: () => {
        smokeG.clear();
        smokeParts.forEach(s => {
          s.y -= s.speed;
          s.x += Math.sin(s.y * 0.02) * 0.3;
          if (s.y < -30) s.y = height * 0.1;
          smokeG.fillStyle(0x666a6f, 0.1);
          smokeG.fillCircle(s.x, s.y, s.size);
        });
      },
      loop: true
    });

    // --- Contenedores de carga ---
    const contG = scene.add.graphics();
    contG.setDepth(-76);
    const containers = [
      { x: 50, y: height * 0.35, w: 160, h: 70, color: 0x2a0000 },
      { x: 50, y: height * 0.35 + 75, w: 160, h: 70, color: 0x1a1f24 },
      { x: width - 250, y: height * 0.4, w: 200, h: 80, color: 0x2a0000 },
      { x: width - 220, y: height * 0.4 + 85, w: 170, h: 70, color: 0x000f14 }
    ];
    containers.forEach(c => {
      contG.fillStyle(c.color, 0.8);
      contG.fillRect(c.x, c.y, c.w, c.h);
      contG.lineStyle(2, 0x666a6f, 0.4);
      contG.strokeRect(c.x, c.y, c.w, c.h);
      // Corrugado
      for (let lx = c.x + 10; lx < c.x + c.w; lx += 15) {
        contG.lineStyle(1, 0x666a6f, 0.15);
        contG.lineBetween(lx, c.y, lx, c.y + c.h);
      }
    });

    // --- Camión ---
    const truckG = scene.add.graphics();
    truckG.setDepth(-74);
    truckG.fillStyle(0x1a1f24, 0.9);
    truckG.fillRect(width / 2 - 80, height * 0.65, 200, 80);
    truckG.lineStyle(2, 0x666a6f, 0.5);
    truckG.strokeRect(width / 2 - 80, height * 0.65, 200, 80);
    // Cabina
    truckG.fillStyle(0x000f14, 1);
    truckG.fillRect(width / 2 + 100, height * 0.65 + 15, 50, 65);
    truckG.lineStyle(1, 0x666a6f, 0.6);
    truckG.strokeRect(width / 2 + 100, height * 0.65 + 15, 50, 65);
    // Ventana cabina
    truckG.fillStyle(0x1a1f24, 0.6);
    truckG.fillRect(width / 2 + 108, height * 0.65 + 20, 34, 25);
    // Ruedas
    truckG.fillStyle(0x000f14, 1);
    truckG.fillCircle(width / 2 - 50, height * 0.65 + 85, 10);
    truckG.fillCircle(width / 2 + 70, height * 0.65 + 85, 10);
    truckG.fillCircle(width / 2 + 130, height * 0.65 + 85, 10);

    // --- Alambrada (fondo) ---
    const fenceG = scene.add.graphics();
    fenceG.setDepth(-78);
    fenceG.lineStyle(1, 0x666a6f, 0.3);
    const fenceY = height * 0.3;
    fenceG.lineBetween(0, fenceY, width, fenceY);
    for (let fx = 0; fx < width; fx += 25) {
      fenceG.lineBetween(fx, fenceY - 15, fx, fenceY + 15);
      // Diamantes de alambre
      fenceG.lineBetween(fx, fenceY - 15, fx + 12, fenceY);
      fenceG.lineBetween(fx + 12, fenceY, fx, fenceY + 15);
    }

    return { g, skyG, smokeG, contG, truckG, fenceG };
  }

  /**
   * Corredor clínico: luz blanca fría, puertas, baldosas
   */
  static createProceduralClinicCorridor(scene) {
    const { width, height } = scene.scale;
    const g = scene.add.graphics();
    g.setDepth(-80);

    // Piso de baldosas clínicas (verde pálido/gris)
    for (let y = 0; y < height; y += 50) {
      for (let x = 0; x < width; x += 50) {
        const shade = ((x / 50) + (y / 50)) % 2 === 0;
        g.fillStyle(shade ? 0x1a1f24 : 0x000f14, shade ? 0.9 : 1);
        g.fillRect(x, y, 50, 50);
      }
    }
    // Juntas
    g.lineStyle(1, 0x666a6f, 0.1);
    for (let x = 0; x < width; x += 50) g.lineBetween(x, 0, x, height);
    for (let y = 0; y < height; y += 50) g.lineBetween(0, y, width, y);

    // Paredes del corredor (perspectiva top-down)
    const wallG = scene.add.graphics();
    wallG.setDepth(-79);
    wallG.fillStyle(0x1a1f24, 1);
    wallG.fillRect(0, 0, width, 100); // pared superior
    wallG.fillRect(0, height - 100, width, 100); // pared inferior
    wallG.lineStyle(2, 0x666a6f, 0.3);
    wallG.lineBetween(0, 100, width, 100);
    wallG.lineBetween(0, height - 100, width, height - 100);

    // Cenefa inferior (franja médica)
    wallG.fillStyle(0x2a0000, 0.3);
    wallG.fillRect(0, 90, width, 10);
    wallG.fillRect(0, height - 100, width, 10);

    // --- Puertas numeradas ---
    const doorG = scene.add.graphics();
    doorG.setDepth(-77);
    const doorPositions = [150, 350, 550, 750, 950, 1130];
    doorPositions.forEach((dx, i) => {
      // Puerta superior
      doorG.fillStyle(0x000f14, 0.9);
      doorG.fillRect(dx, 15, 60, 80);
      doorG.lineStyle(2, 0x666a6f, 0.5);
      doorG.strokeRect(dx, 15, 60, 80);
      doorG.fillStyle(0x666a6f, 0.5);
      doorG.fillCircle(dx + 50, 55, 3); // perilla
      // Número
      scene.add.text(dx + 30, 10, `${100 + i}`, {
        fontFamily: 'Arial', fontSize: '12px', color: '#666a6f'
      }).setOrigin(0.5).setDepth(-76);

      // Puerta inferior
      if (i < 5) {
        doorG.fillStyle(0x000f14, 0.9);
        doorG.fillRect(dx + 100, height - 95, 60, 80);
        doorG.lineStyle(2, 0x666a6f, 0.5);
        doorG.strokeRect(dx + 100, height - 95, 60, 80);
        doorG.fillStyle(0x666a6f, 0.5);
        doorG.fillCircle(dx + 110, height - 55, 3);
      }
    });

    // --- Señalización ---
    const signG = scene.add.graphics();
    signG.setDepth(-76);
    // Señal de emergencia
    signG.fillStyle(0xff0000, 0.5);
    signG.fillRect(width / 2 - 40, 25, 80, 20);
    scene.add.text(width / 2, 35, 'EMERGENCIA →', {
      fontFamily: 'Arial', fontSize: '10px', color: '#ffffff'
    }).setOrigin(0.5).setDepth(-75).setAlpha(0.8);

    // Cruz médica
    signG.fillStyle(0xff0000, 0.4);
    signG.fillRect(width / 2 - 60, 55, 20, 8);
    signG.fillRect(width / 2 - 54, 49, 8, 20);

    // --- Luz fluorescente fría (parpadeo) ---
    const lightG = scene.add.graphics();
    lightG.setDepth(-60);
    // Tubos de luz
    const lightPositions = [200, 450, 700, 950];
    lightPositions.forEach(lx => {
      lightG.fillStyle(0xffffff, 0.05);
      lightG.fillRect(lx, 100, 80, height - 200);
    });

    // Parpadeo frío
    scene.time.addEvent({
      delay: 5000 + Math.random() * 3000,
      callback: () => {
        lightG.setAlpha(0.3);
        scene.time.delayedCall(60, () => lightG.setAlpha(1));
        scene.time.delayedCall(120, () => lightG.setAlpha(0.5));
        scene.time.delayedCall(200, () => lightG.setAlpha(1));
      },
      loop: true
    });

    // Silla de ruedas abandonada
    const chairG = scene.add.graphics();
    chairG.setDepth(-74);
    chairG.lineStyle(2, 0x666a6f, 0.4);
    chairG.strokeCircle(900, height / 2, 10); // rueda
    chairG.strokeCircle(930, height / 2, 10);
    chairG.lineStyle(1, 0x666a6f, 0.3);
    chairG.lineBetween(900, height / 2 - 10, 930, height / 2 - 10);
    chairG.lineBetween(915, height / 2 - 10, 915, height / 2 - 30);
    chairG.lineBetween(905, height / 2 - 30, 925, height / 2 - 30);

    return { g, wallG, doorG, signG, lightG, chairG };
  }

  /**
   * Caseta vigilancia: monitores, cámaras, escritorio
   */
  static createProceduralNightWatch(scene) {
    const { width, height } = scene.scale;
    const g = scene.add.graphics();
    g.setDepth(-80);

    // Cuarto pequeño oscuro
    g.fillStyle(0x000f14, 1);
    g.fillRect(0, 0, width, height);
    // Paredes
    g.fillStyle(0x1a1f24, 0.8);
    g.fillRect(80, 50, width - 160, height - 100);
    g.lineStyle(2, 0x666a6f, 0.3);
    g.strokeRect(80, 50, width - 160, height - 100);
    // Piso
    g.fillStyle(0x1a1f24, 0.5);
    for (let y = height * 0.6; y < height - 50; y += 30) {
      for (let x = 80; x < width - 80; x += 30) {
        g.fillStyle(((x + y) / 30) % 2 === 0 ? 0x1a1f24 : 0x000f14, 0.6);
        g.fillRect(x, y, 30, 30);
      }
    }

    // --- Mesa grande de monitores ---
    const deskG = scene.add.graphics();
    deskG.setDepth(-75);
    const deskX = 150, deskY = 100;
    deskG.fillStyle(0x1a1f24, 1);
    deskG.fillRect(deskX, deskY, width - 300, 80);
    deskG.lineStyle(2, 0x666a6f, 0.5);
    deskG.strokeRect(deskX, deskY, width - 300, 80);
    // Patas
    deskG.lineStyle(3, 0x666a6f, 0.3);
    deskG.lineBetween(deskX + 20, deskY + 80, deskX + 20, deskY + 120);
    deskG.lineBetween(deskX + width - 320, deskY + 80, deskX + width - 320, deskY + 120);

    // --- Grid de monitores (2x4) ---
    const monG = scene.add.graphics();
    monG.setDepth(-73);
    const monitors = [];
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 4; col++) {
        const mx = 200 + col * 220;
        const my = 65 + row * 60 - 50;
        monitors.push({ x: mx, y: my, w: 180, h: 50 });
        // Marco del monitor
        monG.fillStyle(0x000f14, 1);
        monG.fillRect(mx, my, 180, 50);
        monG.lineStyle(2, 0x666a6f, 0.5);
        monG.strokeRect(mx, my, 180, 50);
      }
    }

    // Estática en monitores
    const staticG = scene.add.graphics();
    staticG.setDepth(-72);
    scene.time.addEvent({
      delay: 80,
      callback: () => {
        staticG.clear();
        monitors.forEach(m => {
          // Fondo pantalla
          staticG.fillStyle(0x000f14, 0.8);
          staticG.fillRect(m.x + 4, m.y + 4, m.w - 8, m.h - 8);
          // Estática
          for (let i = 0; i < 15; i++) {
            const sx = m.x + 4 + Math.random() * (m.w - 8);
            const sy = m.y + 4 + Math.random() * (m.h - 8);
            staticG.fillStyle(0x666a6f, Math.random() * 0.3);
            staticG.fillRect(sx, sy, Math.random() * 10 + 1, 1);
          }
          // Imagen de cámara (silueta)
          if (Math.random() > 0.5) {
            staticG.fillStyle(0x666a6f, 0.15);
            staticG.fillRect(m.x + m.w / 2 - 10, m.y + m.h - 20, 20, 15);
          }
        });
        // Uno aleatorio en rojo
        const ri = Math.floor(Math.random() * monitors.length);
        if (Math.random() > 0.8) {
          const rm = monitors[ri];
          staticG.fillStyle(0xff0000, 0.15);
          staticG.fillRect(rm.x + 4, rm.y + 4, rm.w - 8, rm.h - 8);
        }
      },
      loop: true
    });

    // --- Tablero de control ---
    const panelG = scene.add.graphics();
    panelG.setDepth(-74);
    panelG.fillStyle(0x1a1f24, 0.9);
    panelG.fillRect(width - 250, height * 0.4, 150, 200);
    panelG.lineStyle(1, 0x666a6f, 0.5);
    panelG.strokeRect(width - 250, height * 0.4, 150, 200);
    // Botones e indicadores
    for (let by = 0; by < 5; by++) {
      for (let bx = 0; bx < 3; bx++) {
        const isRed = Math.random() > 0.7;
        panelG.fillStyle(isRed ? 0xff0000 : 0x666a6f, isRed ? 0.6 : 0.3);
        panelG.fillCircle(width - 230 + bx * 40, height * 0.42 + 20 + by * 35, 6);
      }
    }
    // LED "REC"
    const recText = scene.add.text(width - 220, height * 0.4 + 180, '● REC', {
      fontFamily: 'Arial', fontSize: '12px', color: '#ff0000'
    }).setDepth(-73);
    scene.tweens.add({
      targets: recText,
      alpha: 0.2,
      duration: 800,
      yoyo: true,
      repeat: -1
    });

    // --- Silla ---
    const chairG = scene.add.graphics();
    chairG.setDepth(-74);
    chairG.fillStyle(0x1a1f24, 0.7);
    chairG.fillRect(width / 2 - 25, height * 0.55, 50, 50);
    chairG.lineStyle(2, 0x666a6f, 0.4);
    chairG.strokeRect(width / 2 - 25, height * 0.55, 50, 50);
    // Rueditas
    chairG.fillStyle(0x000f14, 0.8);
    chairG.fillCircle(width / 2 - 20, height * 0.55 + 55, 4);
    chairG.fillCircle(width / 2 + 20, height * 0.55 + 55, 4);

    // --- Taza de café ---
    const mugG = scene.add.graphics();
    mugG.setDepth(-72);
    mugG.fillStyle(0x666a6f, 0.4);
    mugG.fillCircle(160, deskY + 20, 8);
    mugG.lineStyle(1, 0x666a6f, 0.3);
    mugG.strokeCircle(160, deskY + 20, 8);
    // Vapor
    const steamG = scene.add.graphics();
    steamG.setDepth(-71);
    scene.tweens.add({
      targets: steamG,
      alpha: 0.3,
      duration: 1500,
      yoyo: true,
      repeat: -1
    });
    scene.time.addEvent({
      delay: 200,
      callback: () => {
        steamG.clear();
        steamG.lineStyle(1, 0x666a6f, 0.15);
        for (let i = 0; i < 3; i++) {
          const sx = 157 + i * 3;
          steamG.lineBetween(sx, deskY + 10, sx + Math.sin(Date.now() * 0.003 + i) * 3, deskY - 5);
        }
      },
      loop: true
    });

    return { g, deskG, monG, staticG, panelG, chairG, mugG, steamG };
  }

  /**
   * Carretera urbana: asfalto mojado, líneas, luces de auto
   */
  static createProceduralUrbanRoad(scene) {
    const { width, height } = scene.scale;
    const g = scene.add.graphics();
    g.setDepth(-80);

    // Cielo negro
    g.fillStyle(0x000f14, 1);
    g.fillRect(0, 0, width, height * 0.25);

    // Asfalto mojado
    g.fillStyle(0x1a1f24, 1);
    g.fillRect(0, height * 0.25, width, height * 0.75);
    // Reflejo mojado
    g.fillStyle(0x000f14, 0.3);
    for (let i = 0; i < 20; i++) {
      const rx = Math.random() * width;
      const ry = height * 0.3 + Math.random() * (height * 0.6);
      g.fillEllipse(rx, ry, 60 + Math.random() * 100, 3 + Math.random() * 5);
    }

    // Líneas de carretera (perspectiva)
    const lineG = scene.add.graphics();
    lineG.setDepth(-79);
    // Línea central amarilla/blanca
    lineG.lineStyle(3, 0x666a6f, 0.4);
    lineG.lineBetween(width / 2, height * 0.25, width / 2, height);
    // Líneas discontinuas
    for (let y = height * 0.3; y < height; y += 40) {
      lineG.lineStyle(2, 0xffffff, 0.15);
      lineG.lineBetween(width / 2 - 200, y, width / 2 - 200, y + 20);
      lineG.lineBetween(width / 2 + 200, y, width / 2 + 200, y + 20);
    }

    // Guardarraíl
    lineG.lineStyle(2, 0x666a6f, 0.3);
    lineG.lineBetween(50, height * 0.25, 50, height);
    lineG.lineBetween(width - 50, height * 0.25, width - 50, height);
    // Postes
    for (let y = height * 0.3; y < height; y += 80) {
      lineG.lineStyle(3, 0x666a6f, 0.4);
      lineG.lineBetween(50, y, 50, y + 20);
      lineG.lineBetween(width - 50, y, width - 50, y + 20);
    }

    // Postes de luz
    const poleG = scene.add.graphics();
    poleG.setDepth(-78);
    const polePositions = [150, 450, 750, 1050];
    polePositions.forEach(px => {
      poleG.lineStyle(3, 0x666a6f, 0.5);
      poleG.lineBetween(px, height * 0.25, px, height * 0.1);
      // Brazo de luz
      poleG.lineBetween(px, height * 0.12, px + 20, height * 0.1);
      // Halo
      poleG.fillStyle(0xffffff, 0.03);
      poleG.fillCircle(px + 20, height * 0.1, 50);
      poleG.fillStyle(0xff3838, 0.05);
      poleG.fillCircle(px + 20, height * 0.1, 25);
    });

    // Luces de autos viniendo (animadas)
    const autoG = scene.add.graphics();
    autoG.setDepth(-70);
    const headlights = [];
    for (let i = 0; i < 6; i++) {
      headlights.push({
        x: width / 2 - 150 + Math.random() * 100,
        y: height * 0.3 + Math.random() * (height * 0.6),
        speed: 0.5 + Math.random() * 1.5,
        bright: Math.random() * 0.3 + 0.1,
        size: 2 + Math.random() * 3
      });
    }
    // Autos en sentido contrario
    for (let i = 0; i < 4; i++) {
      headlights.push({
        x: width / 2 + 50 + Math.random() * 100,
        y: height + Math.random() * height,
        speed: -(0.5 + Math.random() * 1.5),
        bright: Math.random() * 0.2 + 0.1,
        size: 2 + Math.random() * 2,
        red: true
      });
    }

    scene.time.addEvent({
      delay: 40,
      callback: () => {
        autoG.clear();
        headlights.forEach(h => {
          h.y += h.speed;
          if (h.y > height + 20) h.y = height * 0.25;
          if (h.y < height * 0.2) h.y = height + 20;
          const color = h.red ? 0xff0000 : 0xffffff;
          autoG.fillStyle(color, h.bright);
          autoG.fillCircle(h.x, h.y, h.size);
          autoG.fillStyle(color, h.bright * 0.3);
          autoG.fillCircle(h.x, h.y, h.size * 4);
        });
      },
      loop: true
    });

    // Semáforo
    const semG = scene.add.graphics();
    semG.setDepth(-75);
    semG.fillStyle(0x000f14, 1);
    semG.fillRect(width - 120, height * 0.15, 20, 60);
    semG.lineStyle(1, 0x666a6f, 0.5);
    semG.strokeRect(width - 120, height * 0.15, 20, 60);
    // Luz roja
    semG.fillStyle(0xff0000, 0.7);
    semG.fillCircle(width - 110, height * 0.15 + 12, 6);
    // Glow
    semG.fillStyle(0xff0000, 0.1);
    semG.fillCircle(width - 110, height * 0.15 + 12, 25);
    // Parpadeo
    scene.tweens.add({
      targets: semG,
      alpha: 0.6,
      duration: 1000,
      yoyo: true,
      repeat: -1
    });

    return { g, lineG, poleG, autoG, semG };
  }

  /**
   * Edificio Orfeo exterior: silueta, ventanas rotas, rejas, cintas
   */
  static createProceduralOrfeoExterior(scene) {
    const { width, height } = scene.scale;
    const g = scene.add.graphics();
    g.setDepth(-80);

    // Cielo ominoso
    g.fillStyle(0x000f14, 1);
    g.fillRect(0, 0, width, height);
    // Nubes rojas
    g.fillStyle(0x2a0000, 0.15);
    for (let i = 0; i < 8; i++) {
      g.fillEllipse(Math.random() * width, 30 + Math.random() * 80, 200 + Math.random() * 150, 30 + Math.random() * 20);
    }

    // Suelo
    g.fillStyle(0x1a1f24, 0.8);
    g.fillRect(0, height * 0.75, width, height * 0.25);

    // --- Edificio Orfeo (gran silueta central) ---
    const bldgG = scene.add.graphics();
    bldgG.setDepth(-78);
    const bx = width / 2 - 200;
    const bw = 400;
    const bh = height * 0.6;
    const by = height * 0.75 - bh;

    bldgG.fillStyle(0x000f14, 0.95);
    bldgG.fillRect(bx, by, bw, bh);
    bldgG.lineStyle(2, 0x2a0000, 0.5);
    bldgG.strokeRect(bx, by, bw, bh);

    // Texto del edificio
    scene.add.text(width / 2, by + 25, 'ORFEO', {
      fontFamily: 'Arial', fontSize: '28px', color: '#ff0000',
      stroke: '#000000', strokeThickness: 3
    }).setOrigin(0.5).setDepth(-77).setAlpha(0.6);

    // Ventanas (algunas rotas)
    for (let wy = by + 50; wy < by + bh - 30; wy += 50) {
      for (let wx = bx + 30; wx < bx + bw - 30; wx += 55) {
        const broken = Math.random() > 0.6;
        bldgG.fillStyle(broken ? 0x000000 : 0x1a1f24, broken ? 1 : 0.6);
        bldgG.fillRect(wx, wy, 30, 25);
        bldgG.lineStyle(1, 0x666a6f, 0.3);
        bldgG.strokeRect(wx, wy, 30, 25);
        if (broken) {
          // Grietas en vidrio
          bldgG.lineStyle(1, 0x666a6f, 0.4);
          bldgG.lineBetween(wx, wy, wx + 30, wy + 25);
          bldgG.lineBetween(wx + 15, wy, wx + 10, wy + 25);
        }
        // Ventana con luz roja ocasional
        if (!broken && Math.random() > 0.85) {
          bldgG.fillStyle(0xff0000, 0.2);
          bldgG.fillRect(wx + 2, wy + 2, 26, 21);
        }
      }
    }

    // --- Rejas en la entrada ---
    const gateG = scene.add.graphics();
    gateG.setDepth(-76);
    gateG.lineStyle(2, 0x666a6f, 0.6);
    const gateX = width / 2 - 40;
    for (let gx = gateX; gx < gateX + 80; gx += 10) {
      gateG.lineBetween(gx, height * 0.75 - 60, gx, height * 0.75);
    }
    gateG.lineBetween(gateX, height * 0.75 - 60, gateX + 80, height * 0.75 - 60);
    gateG.lineBetween(gateX, height * 0.75 - 30, gateX + 80, height * 0.75 - 30);

    // --- Cintas policiales ---
    const tapeG = scene.add.graphics();
    tapeG.setDepth(-74);
    // Cinta 1 diagonal
    tapeG.lineStyle(4, 0xff0000, 0.5);
    tapeG.lineBetween(bx - 20, by + bh * 0.3, bx + bw + 20, by + bh * 0.6);
    // Cinta 2
    tapeG.lineStyle(4, 0xff0000, 0.4);
    tapeG.lineBetween(bx - 10, by + bh * 0.7, bx + bw + 10, by + bh * 0.5);
    // Texto en cinta
    scene.add.text(width / 2, by + bh * 0.45, 'NO PASAR', {
      fontFamily: 'Arial', fontSize: '14px', color: '#ff0000',
      stroke: '#000000', strokeThickness: 2
    }).setOrigin(0.5).setDepth(-73).setAlpha(0.7).setAngle(-8);

    // Escombros
    const debrisG = scene.add.graphics();
    debrisG.setDepth(-77);
    for (let i = 0; i < 15; i++) {
      const dx = bx - 50 + Math.random() * (bw + 100);
      const dy = height * 0.75 + Math.random() * 30;
      debrisG.fillStyle(0x1a1f24, 0.6);
      debrisG.fillRect(dx, dy, 5 + Math.random() * 15, 3 + Math.random() * 8);
    }

    return { g, bldgG, gateG, tapeG, debrisG };
  }

  /**
   * Interior Orfeo: pasillos quemados, TVs encendidos, humo, hollín
   */
  static createProceduralOrfeoInterior(scene) {
    const { width, height } = scene.scale;
    const g = scene.add.graphics();
    g.setDepth(-80);

    // Piso quemado
    g.fillStyle(0x000f14, 1);
    g.fillRect(0, 0, width, height);
    // Manchas de quemadura
    for (let i = 0; i < 30; i++) {
      g.fillStyle(0x2a0000, 0.2 + Math.random() * 0.2);
      g.fillEllipse(Math.random() * width, Math.random() * height, 30 + Math.random() * 80, 15 + Math.random() * 40);
    }

    // Paredes quemadas con hollín
    const wallG = scene.add.graphics();
    wallG.setDepth(-79);
    wallG.fillStyle(0x1a1f24, 0.7);
    wallG.fillRect(0, 0, width, 90);
    wallG.fillRect(0, height - 80, width, 80);
    // Hollín (como marcas de dedos/humo)
    for (let i = 0; i < 20; i++) {
      wallG.fillStyle(0x000000, 0.4);
      const hx = Math.random() * width;
      wallG.fillEllipse(hx, 50 + Math.random() * 30, 20 + Math.random() * 40, 30 + Math.random() * 50);
    }
    wallG.lineStyle(2, 0x2a0000, 0.4);
    wallG.lineBetween(0, 90, width, 90);

    // --- TVs viejos en el suelo (3 TVs) ---
    const tvG = scene.add.graphics();
    tvG.setDepth(-74);
    const tvStaticG = scene.add.graphics();
    tvStaticG.setDepth(-73);
    const tvs = [
      { x: 180, y: 200 },
      { x: width / 2 - 40, y: 350 },
      { x: width - 280, y: 250 }
    ];

    tvs.forEach(tv => {
      tvG.fillStyle(0x1a1f24, 0.9);
      tvG.fillRect(tv.x, tv.y, 80, 60);
      tvG.lineStyle(2, 0x666a6f, 0.5);
      tvG.strokeRect(tv.x, tv.y, 80, 60);
    });

    scene.time.addEvent({
      delay: 100,
      callback: () => {
        tvStaticG.clear();
        tvs.forEach(tv => {
          tvStaticG.fillStyle(0x000f14, 1);
          tvStaticG.fillRect(tv.x + 5, tv.y + 5, 70, 50);
          for (let i = 0; i < 25; i++) {
            const sx = tv.x + 5 + Math.random() * 70;
            const sy = tv.y + 5 + Math.random() * 50;
            tvStaticG.fillStyle(Math.random() > 0.5 ? 0xffffff : 0x666a6f, Math.random() * 0.3);
            tvStaticG.fillRect(sx, sy, Math.random() * 8 + 1, 1);
          }
          // Línea roja
          if (Math.random() > 0.6) {
            tvStaticG.fillStyle(0xff0000, 0.25);
            tvStaticG.fillRect(tv.x + 5, tv.y + 5 + Math.random() * 50, 70, 2);
          }
        });
      },
      loop: true
    });

    // --- Cables colgando ---
    const cableG = scene.add.graphics();
    cableG.setDepth(-76);
    cableG.lineStyle(2, 0x666a6f, 0.3);
    const cables = [
      { x1: 300, y1: 0, x2: 310, y2: 150 },
      { x1: 700, y1: 0, x2: 680, y2: 120 },
      { x1: 1000, y1: 0, x2: 1020, y2: 180 }
    ];
    cables.forEach(c => {
      cableG.lineBetween(c.x1, c.y1, (c.x1 + c.x2) / 2 + 15, (c.y1 + c.y2) / 2);
      cableG.lineBetween((c.x1 + c.x2) / 2 + 15, (c.y1 + c.y2) / 2, c.x2, c.y2);
    });

    // Humo procedural
    const smokeG = scene.add.graphics();
    smokeG.setDepth(600);
    const smokeParts = [];
    for (let i = 0; i < 20; i++) {
      smokeParts.push({
        x: Math.random() * width,
        y: height + Math.random() * 50,
        size: 30 + Math.random() * 60,
        speed: 0.3 + Math.random() * 0.5,
        drift: (Math.random() - 0.5) * 0.5
      });
    }

    scene.time.addEvent({
      delay: 50,
      callback: () => {
        smokeG.clear();
        smokeParts.forEach(s => {
          s.y -= s.speed;
          s.x += s.drift;
          if (s.y < -50) {
            s.y = height + 20;
            s.x = Math.random() * width;
          }
          smokeG.fillStyle(0x1a1f24, 0.08);
          smokeG.fillCircle(s.x, s.y, s.size);
        });
      },
      loop: true
    });

    // Escombros
    const debrisG = scene.add.graphics();
    debrisG.setDepth(-75);
    for (let i = 0; i < 25; i++) {
      debrisG.fillStyle(Math.random() > 0.5 ? 0x2a0000 : 0x1a1f24, 0.4);
      debrisG.fillRect(Math.random() * width, Math.random() * height, 5 + Math.random() * 20, 3 + Math.random() * 10);
    }

    return { g, wallG, tvG, tvStaticG, cableG, smokeG, debrisG };
  }

  /**
   * Nivel lateral VHS: plataformas, siluetas, glitch agresivo
   */
  static createProceduralMemorySideLevel(scene, intense = false) {
    const { width, height } = scene.scale;
    const g = scene.add.graphics();
    g.setDepth(-80);

    // Fondo VHS distorsionado
    g.fillStyle(0x000f14, 1);
    g.fillRect(0, 0, width, height);
    // Bandas de color VHS
    for (let y = 0; y < height; y += 60) {
      g.fillStyle(0x2a0000, 0.05 + Math.random() * 0.08);
      g.fillRect(0, y, width, 30);
    }

    // --- Plataformas flotantes ---
    const platG = scene.add.graphics();
    platG.setDepth(-75);
    const platforms = [
      { x: 100, y: height * 0.8, w: 180 },
      { x: 350, y: height * 0.65, w: 150 },
      { x: 600, y: height * 0.75, w: 200 },
      { x: 820, y: height * 0.55, w: 160 },
      { x: 1020, y: height * 0.7, w: 180 },
      { x: 200, y: height * 0.45, w: 120 },
      { x: 500, y: height * 0.35, w: 140 },
      { x: 780, y: height * 0.4, w: 130 }
    ];
    platforms.forEach(p => {
      platG.fillStyle(0x1a1f24, 0.9);
      platG.fillRect(p.x, p.y, p.w, 12);
      platG.lineStyle(2, intense ? 0xff0000 : 0x666a6f, intense ? 0.5 : 0.4);
      platG.strokeRect(p.x, p.y, p.w, 12);
      // Efecto scanline en plataforma
      platG.lineStyle(1, 0x000f14, 0.3);
      for (let py = p.y + 3; py < p.y + 12; py += 3) {
        platG.lineBetween(p.x, py, p.x + p.w, py);
      }
    });

    // --- Siluetas humanas (figuras estáticas de memoria) ---
    const silG = scene.add.graphics();
    silG.setDepth(-72);
    const silhouettes = [
      { x: 450, y: height * 0.63 },
      { x: 900, y: height * 0.53 },
      { x: 250, y: height * 0.43 }
    ];
    silhouettes.forEach(s => {
      // Cuerpo
      silG.fillStyle(intense ? 0xff0000 : 0x2a0000, intense ? 0.3 : 0.2);
      silG.fillRect(s.x - 8, s.y - 40, 16, 40);
      // Cabeza
      silG.fillCircle(s.x, s.y - 48, 8);
      // Glow inquietante
      silG.fillStyle(0xff0000, 0.05);
      silG.fillCircle(s.x, s.y - 30, 30);
    });

    // Glitch agresivo
    const glitchG = scene.add.graphics();
    glitchG.setDepth(850);
    const glitchFreq = intense ? 30 : 80;

    scene.time.addEvent({
      delay: glitchFreq,
      callback: () => {
        glitchG.clear();
        // Barras de glitch horizontal
        const barCount = intense ? 8 : 3;
        for (let i = 0; i < barCount; i++) {
          if (Math.random() > (intense ? 0.4 : 0.7)) {
            const gy = Math.random() * height;
            const gh = 1 + Math.random() * (intense ? 6 : 3);
            const gx = Math.random() * 20 - 10;
            glitchG.fillStyle(Math.random() > 0.5 ? 0xff0000 : 0xff3838, 0.1 + Math.random() * 0.15);
            glitchG.fillRect(gx, gy, width, gh);
          }
        }
        // Bloques de distorsión
        if (Math.random() > (intense ? 0.6 : 0.85)) {
          const bx = Math.random() * width;
          const by = Math.random() * height;
          glitchG.fillStyle(0x000f14, 0.5);
          glitchG.fillRect(bx, by, 50 + Math.random() * 100, 10 + Math.random() * 30);
        }
      },
      loop: true
    });

    // Texto VHS timestamp
    const timestamp = scene.add.text(50, 30, 'PLAY ►', {
      fontFamily: 'Arial', fontSize: '16px', color: '#ffffff'
    }).setDepth(860).setAlpha(0.6);
    scene.tweens.add({
      targets: timestamp,
      alpha: 0.2,
      duration: 500,
      yoyo: true,
      repeat: -1
    });

    // Tracking lines (bordes VHS)
    const trackG = scene.add.graphics();
    trackG.setDepth(855);
    trackG.fillStyle(0xffffff, 0.02);
    trackG.fillRect(0, 0, width, 20);
    trackG.fillRect(0, height - 20, width, 20);
    // Borde rojo
    trackG.lineStyle(1, 0xff0000, 0.15);
    trackG.lineBetween(0, 15, width, 15);
    trackG.lineBetween(0, height - 15, width, height - 15);

    return { g, platG, silG, glitchG, timestamp, trackG };
  }

  /**
   * Pasillo de fuego: llamas, humo, puerta deformada
   */
  static createProceduralFireHallway(scene) {
    const { width, height } = scene.scale;
    const g = scene.add.graphics();
    g.setDepth(-60);

    // Pasillo (perspectiva top-down, parte inferior de la pantalla)
    const hallY = height * 0.55;
    g.fillStyle(0x2a0000, 0.4);
    g.fillRect(width * 0.2, hallY, width * 0.6, height - hallY);
    g.lineStyle(2, 0xff0000, 0.3);
    g.strokeRect(width * 0.2, hallY, width * 0.6, height - hallY);

    // Paredes del pasillo
    g.fillStyle(0x1a1f24, 0.8);
    g.fillRect(width * 0.2, hallY, 20, height - hallY);
    g.fillRect(width * 0.8 - 20, hallY, 20, height - hallY);

    // --- Llamas procedurales ---
    const fireG = scene.add.graphics();
    fireG.setDepth(-55);
    const flames = [];
    const flamePositions = [
      width * 0.25, width * 0.35, width * 0.5, width * 0.65, width * 0.75
    ];
    flamePositions.forEach(fx => {
      for (let i = 0; i < 5; i++) {
        flames.push({
          x: fx + (Math.random() - 0.5) * 30,
          baseY: hallY + 20 + Math.random() * (height - hallY - 50),
          y: 0,
          h: 15 + Math.random() * 30,
          w: 5 + Math.random() * 10,
          speed: 0.5 + Math.random() * 1,
          phase: Math.random() * Math.PI * 2
        });
      }
    });

    scene.time.addEvent({
      delay: 40,
      callback: () => {
        fireG.clear();
        const time = Date.now() * 0.005;
        flames.forEach(f => {
          const flicker = Math.sin(time + f.phase) * 5;
          const fh = f.h + flicker;
          // Llama exterior (rojo oscuro)
          fireG.fillStyle(0x2a0000, 0.5);
          fireG.fillTriangle(
            f.x - f.w, f.baseY,
            f.x + f.w, f.baseY,
            f.x + Math.sin(time * 2 + f.phase) * 3, f.baseY - fh
          );
          // Llama interior (rojo brillante)
          fireG.fillStyle(0xff0000, 0.3);
          fireG.fillTriangle(
            f.x - f.w * 0.5, f.baseY,
            f.x + f.w * 0.5, f.baseY,
            f.x + Math.sin(time * 3 + f.phase) * 2, f.baseY - fh * 0.7
          );
          // Núcleo (blanco/amarillo)
          fireG.fillStyle(0xff3838, 0.4);
          fireG.fillTriangle(
            f.x - f.w * 0.2, f.baseY,
            f.x + f.w * 0.2, f.baseY,
            f.x, f.baseY - fh * 0.4
          );
        });
      },
      loop: true
    });

    // Humo denso
    const smokeG = scene.add.graphics();
    smokeG.setDepth(500);
    const smokeParts = [];
    for (let i = 0; i < 15; i++) {
      smokeParts.push({
        x: width * 0.2 + Math.random() * width * 0.6,
        y: hallY + Math.random() * 30,
        size: 40 + Math.random() * 80,
        drift: (Math.random() - 0.5) * 0.8,
        rise: 0.2 + Math.random() * 0.4
      });
    }
    scene.time.addEvent({
      delay: 50,
      callback: () => {
        smokeG.clear();
        smokeParts.forEach(s => {
          s.y -= s.rise;
          s.x += s.drift;
          if (s.y < hallY - 100) {
            s.y = hallY + height * 0.3;
            s.x = width * 0.2 + Math.random() * width * 0.6;
          }
          smokeG.fillStyle(0x1a1f24, 0.06);
          smokeG.fillCircle(s.x, s.y, s.size);
        });
      },
      loop: true
    });

    // --- Puerta deformada al final ---
    const doorG = scene.add.graphics();
    doorG.setDepth(-58);
    const doorX = width / 2 - 30;
    const doorY = height - 60;
    doorG.fillStyle(0x1a1f24, 0.9);
    // Puerta torcida
    doorG.beginPath();
    doorG.moveTo(doorX - 5, doorY + 50);
    doorG.lineTo(doorX + 3, doorY);
    doorG.lineTo(doorX + 63, doorY + 5);
    doorG.lineTo(doorX + 60, doorY + 50);
    doorG.closePath();
    doorG.fillPath();
    doorG.lineStyle(2, 0xff0000, 0.4);
    doorG.strokePath();
    // Perilla derretida
    doorG.fillStyle(0x666a6f, 0.5);
    doorG.fillEllipse(doorX + 50, doorY + 30, 6, 8);

    // Glow de fuego general
    const fireGlow = scene.add.graphics();
    fireGlow.setDepth(-62);
    fireGlow.fillStyle(0xff0000, 0.04);
    fireGlow.fillRect(width * 0.2, hallY, width * 0.6, height - hallY);
    scene.tweens.add({
      targets: fireGlow,
      alpha: 0.3,
      duration: 500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    return { g, fireG, smokeG, doorG, fireGlow };
  }

  /**
   * Paso subterráneo: túnel, humedad, eco visual
   */
  static createProceduralSubway(scene) {
    const { width, height } = scene.scale;
    const g = scene.add.graphics();
    g.setDepth(-80);

    // Fondo negro total
    g.fillStyle(0x000f14, 1);
    g.fillRect(0, 0, width, height);

    // Túnel (forma trapezoidal)
    const tunnelG = scene.add.graphics();
    tunnelG.setDepth(-78);
    tunnelG.fillStyle(0x1a1f24, 0.6);
    tunnelG.beginPath();
    tunnelG.moveTo(0, 0);
    tunnelG.lineTo(width, 0);
    tunnelG.lineTo(width * 0.8, height);
    tunnelG.lineTo(width * 0.2, height);
    tunnelG.closePath();
    tunnelG.fillPath();

    // Paredes del túnel con humedad
    tunnelG.lineStyle(2, 0x666a6f, 0.3);
    tunnelG.lineBetween(width * 0.15, 0, width * 0.2, height);
    tunnelG.lineBetween(width * 0.85, 0, width * 0.8, height);

    // Manchas de humedad
    const dampG = scene.add.graphics();
    dampG.setDepth(-77);
    for (let i = 0; i < 15; i++) {
      const dx = width * 0.15 + Math.random() * width * 0.7;
      const dy = Math.random() * height;
      dampG.fillStyle(0x1a1f24, 0.3);
      dampG.fillEllipse(dx, dy, 10 + Math.random() * 30, 20 + Math.random() * 60);
    }
    // Gotas cayendo
    const dripG = scene.add.graphics();
    dripG.setDepth(-76);
    const drips = [];
    for (let i = 0; i < 8; i++) {
      drips.push({
        x: width * 0.2 + Math.random() * width * 0.6,
        y: Math.random() * height * 0.3,
        speed: 1 + Math.random() * 2,
        delay: Math.random() * 100
      });
    }
    scene.time.addEvent({
      delay: 40,
      callback: () => {
        dripG.clear();
        drips.forEach(d => {
          d.delay--;
          if (d.delay > 0) return;
          d.y += d.speed;
          if (d.y > height) {
            d.y = 0;
            d.delay = 30 + Math.random() * 60;
          }
          dripG.fillStyle(0x666a6f, 0.4);
          dripG.fillCircle(d.x, d.y, 2);
          // Trail
          dripG.fillStyle(0x666a6f, 0.1);
          dripG.fillRect(d.x - 0.5, d.y - 10, 1, 10);
        });
      },
      loop: true
    });

    // Piso con charcos
    const floorG = scene.add.graphics();
    floorG.setDepth(-79);
    floorG.fillStyle(0x000f14, 0.5);
    floorG.fillRect(width * 0.2, height - 60, width * 0.6, 60);
    // Charcos
    for (let i = 0; i < 5; i++) {
      floorG.fillStyle(0x1a1f24, 0.4);
      floorG.fillEllipse(width * 0.25 + Math.random() * width * 0.5, height - 30 + Math.random() * 20, 40 + Math.random() * 60, 5 + Math.random() * 8);
    }

    // Luces titilantes en el techo
    const lightG = scene.add.graphics();
    lightG.setDepth(-65);
    const lights = [width * 0.3, width * 0.5, width * 0.7];
    lights.forEach(lx => {
      lightG.fillStyle(0xffffff, 0.04);
      lightG.fillRect(lx - 30, 0, 60, height);
      lightG.fillStyle(0xffffff, 0.1);
      lightG.fillRect(lx - 5, 10, 10, 3);
    });

    scene.time.addEvent({
      delay: 3000 + Math.random() * 4000,
      callback: () => {
        lightG.setAlpha(0.2);
        scene.time.delayedCall(50, () => lightG.setAlpha(1));
        scene.time.delayedCall(130, () => lightG.setAlpha(0.3));
        scene.time.delayedCall(200, () => lightG.setAlpha(1));
      },
      loop: true
    });

    // Grafiti rojo
    const grafG = scene.add.graphics();
    grafG.setDepth(-74);
    grafG.lineStyle(3, 0xff0000, 0.2);
    // Símbolo abstracto
    grafG.lineBetween(width * 0.18, height * 0.3, width * 0.22, height * 0.5);
    grafG.lineBetween(width * 0.22, height * 0.5, width * 0.18, height * 0.7);
    grafG.strokeCircle(width * 0.2, height * 0.5, 15);

    return { g, tunnelG, dampG, dripG, floorG, lightG, grafG };
  }

  // ═══════════════════════════════════════════════════
  // MOTOR DE TERROR Y ANOMALÍAS
  // ═══════════════════════════════════════════════════

  /**
   * Jumpscare sutil de la entidad "El Operador" (1 frame flash)
   */
  static triggerOperatorFlash(scene) {
    const { width, height } = scene.scale;
    
    // Silueta negra distorsionada
    const op = scene.add.graphics();
    op.setDepth(950); // Casi al frente
    op.fillStyle(0x000000, 1);
    
    // Dibujar figura alta y delgada aleatoria
    const tx = width / 2 + (Math.random() * 200 - 100);
    const ty = height / 2 + (Math.random() * 50 - 25);
    
    op.fillRect(tx - 15, ty - 80, 30, 160);
    op.fillRect(tx - 25, ty - 60, 50, 10);
    op.fillCircle(tx, ty - 90, 15);
    
    // Estática blanca/glitch en el operador
    for (let i = 0; i < 20; i++) {
        op.fillStyle(Math.random() > 0.5 ? 0xffffff : 0xff0000, 0.8);
        op.fillRect(tx - 20 + Math.random() * 40, ty - 100 + Math.random() * 180, Math.random() * 20, 2);
    }
    
    // Sonido sutil (simulado con shake en este caso)
    scene.cameras.main.shake(100, 0.015);
    
    // Destruir en menos de 100ms
    scene.time.delayedCall(80, () => {
        op.destroy();
    });
  }

  /**
   * Transición brusca a un nivel tipo VHS (Persecución/Memoria)
   */
  static transitionToVHS(scene, nextSceneKey) {
    // Apagar la música/sonidos aquí si los hubiera
    
    // Flash rojo cegador
    this.createRedFlash(scene, 100);
    
    // Añadir estática intensa
    const staticGfx = scene.add.graphics();
    staticGfx.setDepth(1000);
    
    const glitchEvent = scene.time.addEvent({
      delay: 50,
      callback: () => {
        staticGfx.clear();
        for (let i = 0; i < 60; i++) {
          const sx = Math.random() * scene.scale.width;
          const sy = Math.random() * scene.scale.height;
          staticGfx.fillStyle(0xffffff, Math.random() * 0.5);
          staticGfx.fillRect(sx, sy, Math.random() * 100, Math.random() * 5);
        }
      },
      loop: true
    });
    
    // Shake violento
    scene.cameras.main.shake(800, 0.03);
    
    // Ir al siguiente nivel después de la estática
    scene.time.delayedCall(800, () => {
      glitchEvent.remove(false);
      scene.scene.start(nextSceneKey, { saveData: scene.saveData });
    });
  }

  // ═══════════════════════════════════════════════════
  // HELPER: Aplicar efectos globales a una escena
  // ═══════════════════════════════════════════════════

  /**
   * Aplica un filtro de Post-Procesado a la cámara para simular una resolución retro
   * de 64x64 reduciendo fuertemente la calidad (pixel art style)
   */
  static createPixelArtEffect(scene) {
    const { width, height } = scene.scale;
    const gridGfx = scene.add.graphics();
    gridGfx.setDepth(80); // Behind UI but above environment (player is 21)
    
    // Draw a subtle 4x4 pixel grid to simulate a retro low-res monitor
    gridGfx.lineStyle(1, 0x000000, 0.25);
    
    // Horizontal grid lines
    for (let y = 0; y < height; y += 4) {
      gridGfx.lineBetween(0, y, width, y);
    }
    
    // Vertical grid lines
    for (let x = 0; x < width; x += 4) {
      gridGfx.lineBetween(x, 0, x, height);
    }
  }

  // ═══════════════════════════════════════════════════
  // SISTEMA LATERAL (Plataformas y Gravedad)
  // ═══════════════════════════════════════════════════

  /**
   * Crea un jugador con físicas laterales (gravedad, saltos).
   */
  static createLateralPlayerCharacter(scene, x, y) {
    // 1. Hitbox físico (Bloque lateral)
    const hitbox = scene.physics.add.sprite(x, y, null);
    hitbox.setSize(20, 50); // Caja de colisión alta
    hitbox.setCollideWorldBounds(true);
    hitbox.setVisible(false);
    // IMPORTANTE: Le damos gravedad solo a este jugador, aunque globalmente sea 0
    hitbox.body.setGravityY(scene.physics.world.gravity.y);

    // 2. Gráficos dibujados (Perfil lateral)
    const charGfx = scene.add.graphics();
    charGfx.setDepth(20);

    // Función auxiliar para repintar al jugador 2D lateral
    const drawLateralPlayer = () => {
      charGfx.clear();
      const px = hitbox.x;
      const py = hitbox.y;
      
      // Sombra
      charGfx.fillStyle(0x000000, 0.4);
      charGfx.fillEllipse(px, py + 25, 24, 8);

      // Chaqueta
      charGfx.fillStyle(0x555555, 1);
      charGfx.fillRect(px - 8, py - 10, 16, 20);

      // Pantalones (Piernas)
      charGfx.fillStyle(0x222222, 1);
      // Animación de correr súper simple si se mueve
      if (Math.abs(hitbox.body.velocity.x) > 10) {
        const timeOffset = scene.time.now / 100;
        const legOffset = Math.sin(timeOffset) * 8;
        charGfx.fillRect(px - 6 + legOffset, py + 10, 6, 15);
        charGfx.fillRect(px + legOffset * -1, py + 10, 6, 15);
      } else {
        charGfx.fillRect(px - 5, py + 10, 4, 15);
        charGfx.fillRect(px + 1, py + 10, 4, 15);
      }

      // Cuello/Cabeza (Mirando hacia la derecha)
      charGfx.fillStyle(0xffccaa, 1);
      charGfx.fillRect(px - 6, py - 20, 12, 10);
      
      // Pelo
      charGfx.fillStyle(0x1a1a1a, 1);
      charGfx.fillRect(px - 7, py - 22, 14, 5);

      // Brazalete Rojo (Lateral)
      charGfx.fillStyle(0xff0000, 0.8);
      charGfx.fillRect(px - 2, py - 4, 4, 10); // Brazo visible
    };

    // Actualizar visual matchando hitbox
    scene.events.on('update', drawLateralPlayer);

    return { hitbox, charGfx, drawRoutine: drawLateralPlayer };
  }

  /**
   * Crea un terreno infinito falso o estático lateral usando arcade StaticGroup
   */
  static createProceduralMemorySideLevel(scene) {
    const { width, height } = scene.scale;
    const staticPlatforms = scene.physics.add.staticGroup();

    // Suelo base (muy abstracto)
    const ground = scene.add.graphics();
    ground.fillStyle(0x111111, 1);
    ground.fillRect(0, height - 80, width * 3, 80); // Suelo extra largo
    ground.lineStyle(2, 0xff3333, 0.4);
    ground.lineBetween(0, height - 80, width * 3, height - 80);

    // Crear el bloque físico de piso
    const floorBlock = staticPlatforms.create(width * 1.5, height - 40, null);
    floorBlock.setSize(width * 3, 80);
    floorBlock.setVisible(false);

    // Obstáculos (Cubos distorsionados flotantes para saltar)
    for(let i=0; i<10; i++) {
        const ox = 600 + (i * 300) + Math.random() * 100;
        const oy = height - 120 - Math.random() * 80;
        
        const obsG = scene.add.graphics();
        obsG.fillStyle(0x220505, 1);
        obsG.fillRect(ox, oy, 80, 20);
        obsG.lineStyle(1, 0xff0000, 0.5);
        obsG.strokeRect(ox, oy, 80, 20);

        const plat = staticPlatforms.create(ox + 40, oy + 10, null);
        plat.setSize(80, 20);
        plat.setVisible(false);
    }

    return staticPlatforms;
  }

  /**
   * Aplica el set completo de efectos globales a una escena
   */
  static applyGlobalEffects(scene) {
    this.createDarkBackground(scene);
    this.createPixelArtEffect(scene);
    this.createVhsOverlay(scene);
    this.createRedParticles(scene);
  }
}
