(() => {
  'use strict';

  // Configuration des couleurs (adaptées au thème du portfolio)
  const colors = {
    primary: '#4da3ff',
    secondary: '#2d7cff',
    accent: '#6bb8ff',
    dark: '#0c0e12',
    glow: 'rgba(77, 163, 255, 0.6)'
  };

  // Initialiser l'animation de fond
  const initBackgroundAnimation = () => {
    const canvas = document.createElement('canvas');
    canvas.id = 'background-animation';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.zIndex = '-1';
    canvas.style.pointerEvents = 'none';
    canvas.style.opacity = '0.8';
    
    // Insérer le canvas au début du body
    document.body.insertBefore(canvas, document.body.firstChild);
    
    const ctx = canvas.getContext('2d');
    let animationId;
    
    // Ajuster la taille du canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Sphère wireframe 3D
    class WireframeSphere {
      constructor(x, y, radius, segments) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.segments = segments;
        this.rotationX = 0;
        this.rotationY = 0;
        this.rotationSpeedX = 0.002;
        this.rotationSpeedY = 0.003;
      }
      
      update() {
        this.rotationX += this.rotationSpeedX;
        this.rotationY += this.rotationSpeedY;
      }
      
      draw(ctx) {
        ctx.strokeStyle = colors.primary;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.6;
        
        const points = [];
        
        // Générer les points de la sphère
        for (let lat = 0; lat <= this.segments; lat++) {
          const theta = (lat * Math.PI) / this.segments;
          const sinTheta = Math.sin(theta);
          const cosTheta = Math.cos(theta);
          
          for (let lon = 0; lon <= this.segments; lon++) {
            const phi = (lon * 2 * Math.PI) / this.segments;
            const sinPhi = Math.sin(phi);
            const cosPhi = Math.cos(phi);
            
            const x = this.radius * sinTheta * cosPhi;
            const y = this.radius * sinTheta * sinPhi;
            const z = this.radius * cosTheta;
            
            // Rotation
            const rotX = x * Math.cos(this.rotationY) - z * Math.sin(this.rotationY);
            const rotZ = x * Math.sin(this.rotationY) + z * Math.cos(this.rotationY);
            const rotY = rotX * Math.sin(this.rotationX) + y * Math.cos(this.rotationX);
            const finalZ = rotX * Math.cos(this.rotationX) - y * Math.sin(this.rotationX);
            
            points.push({
              x: this.x + rotX,
              y: this.y + rotY,
              z: finalZ
            });
          }
        }
        
        // Dessiner les lignes de latitude
        for (let lat = 0; lat <= this.segments; lat++) {
          ctx.beginPath();
          for (let lon = 0; lon <= this.segments; lon++) {
            const index = lat * (this.segments + 1) + lon;
            const point = points[index];
            if (lon === 0) {
              ctx.moveTo(point.x, point.y);
            } else {
              ctx.lineTo(point.x, point.y);
            }
          }
          ctx.stroke();
        }
        
        // Dessiner les lignes de longitude
        for (let lon = 0; lon <= this.segments; lon++) {
          ctx.beginPath();
          for (let lat = 0; lat <= this.segments; lat++) {
            const index = lat * (this.segments + 1) + lon;
            const point = points[index];
            if (lat === 0) {
              ctx.moveTo(point.x, point.y);
            } else {
              ctx.lineTo(point.x, point.y);
            }
          }
          ctx.stroke();
        }
      }
    }
    
    // Particules flottantes
    class Particle {
      constructor() {
        this.reset();
      }
      
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 3 + 2;
        this.opacity = Math.random() * 0.8 + 0.4;
      }
      
      update() {
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
      }
      
      draw(ctx) {
        ctx.fillStyle = colors.accent;
        ctx.globalAlpha = this.opacity;
        ctx.shadowBlur = 8;
        ctx.shadowColor = colors.glow;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }
    
    // Arcs énergétiques
    class EnergyArc {
      constructor() {
        this.reset();
      }
      
      reset() {
        this.startX = Math.random() * canvas.width;
        this.startY = Math.random() * canvas.height;
        this.endX = this.startX + (Math.random() - 0.5) * 400;
        this.endY = this.startY + (Math.random() - 0.5) * 400;
        this.controlX = (this.startX + this.endX) / 2 + (Math.random() - 0.5) * 200;
        this.controlY = (this.startY + this.endY) / 2 + (Math.random() - 0.5) * 200;
        this.opacity = Math.random() * 0.6 + 0.3;
        this.life = 0;
        this.maxLife = Math.random() * 200 + 100;
      }
      
      update() {
        this.life++;
        if (this.life > this.maxLife) {
          this.reset();
        }
      }
      
      draw(ctx) {
        ctx.strokeStyle = colors.secondary;
        ctx.lineWidth = 3;
        ctx.globalAlpha = this.opacity * (1 - this.life / this.maxLife);
        ctx.setLineDash([8, 4]);
        ctx.shadowBlur = 10;
        ctx.shadowColor = colors.glow;
        ctx.beginPath();
        ctx.moveTo(this.startX, this.startY);
        ctx.quadraticCurveTo(this.controlX, this.controlY, this.endX, this.endY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.shadowBlur = 0;
      }
    }
    
    // Rayons de lumière
    class LightBeam {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = -50;
        this.speed = Math.random() * 2 + 1;
        this.length = Math.random() * 150 + 100;
        this.opacity = Math.random() * 0.7 + 0.4;
      }
      
      update() {
        this.y += this.speed;
        if (this.y > canvas.height + 50) {
          this.y = -50;
          this.x = Math.random() * canvas.width;
        }
      }
      
      draw(ctx) {
        const gradient = ctx.createLinearGradient(this.x, this.y, this.x, this.y + this.length);
        gradient.addColorStop(0, colors.glow);
        gradient.addColorStop(0.5, colors.primary);
        gradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = gradient;
        ctx.globalAlpha = this.opacity;
        ctx.shadowBlur = 15;
        ctx.shadowColor = colors.glow;
        ctx.fillRect(this.x - 3, this.y, 6, this.length);
        ctx.shadowBlur = 0;
      }
    }
    
    // Initialiser les éléments
    const sphere = new WireframeSphere(canvas.width / 2, canvas.height / 2, 200, 16);
    const particles = Array.from({ length: 80 }, () => new Particle());
    const arcs = Array.from({ length: 12 }, () => new EnergyArc());
    const beams = Array.from({ length: 10 }, () => new LightBeam());
    
    // Boucle d'animation
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Dessiner les rayons de lumière
      beams.forEach(beam => {
        beam.update();
        beam.draw(ctx);
      });
      
      // Dessiner les arcs
      arcs.forEach(arc => {
        arc.update();
        arc.draw(ctx);
      });
      
      // Dessiner la sphère
      sphere.update();
      sphere.draw(ctx);
      
      // Dessiner les particules
      particles.forEach(particle => {
        particle.update();
        particle.draw(ctx);
      });
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
  };
  
  // Démarrer l'animation quand le DOM est prêt
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBackgroundAnimation);
  } else {
    initBackgroundAnimation();
  }
})();

