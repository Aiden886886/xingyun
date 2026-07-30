/**
 * 思想星海 - 星云和星辰系统模块
 * 创建主题星云和可交互的星辰
 */

import * as THREE from 'three';

/**
 * 单个星云类
 */
export class Nebula {
  constructor(data, index) {
    this.data = data;
    this.index = index;
    this.group = new THREE.Group();
    this.stars = [];
    this.isVisible = false;
    this.starMesh = null;
    
    // 设置位置
    this.position = new THREE.Vector3(
      data.position[0],
      data.position[1],
      data.position[2]
    );
    this.group.position.copy(this.position);
    
    // 颜色
    this.color = new THREE.Color(data.color);
    this.glowColor = new THREE.Color(data.glowColor || data.color);
    
    this._createNebulaParticles();
    this._createGlow();
    this._createStars();
  }

  /**
   * 创建星云粒子
   */
  _createNebulaParticles() {
    const layers = [
      { count: 800, sizeRange: [1, 3], radius: 8, alpha: 0.6 },
      { count: 500, sizeRange: [2, 5], radius: 10, alpha: 0.4 },
      { count: 200, sizeRange: [4, 8], radius: 12, alpha: 0.2 }
    ];
    
    layers.forEach(layer => {
      const positions = new Float32Array(layer.count * 3);
      const sizes = new Float32Array(layer.count);
      const phases = new Float32Array(layer.count);
      const alphas = new Float32Array(layer.count);
      const colors = new Float32Array(layer.count * 3);
      
      for (let i = 0; i < layer.count; i++) {
        // 球形分布，中心密集
        const radius = Math.pow(Math.random(), 0.5) * layer.radius;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
        positions[i * 3 + 2] = radius * Math.cos(phi);
        
        sizes[i] = layer.sizeRange[0] + Math.random() * (layer.sizeRange[1] - layer.sizeRange[0]);
        phases[i] = Math.random() * Math.PI * 2;
        alphas[i] = layer.alpha * (0.5 + Math.random() * 0.5);
        
        // 颜色变化
        const colorVar = 0.15;
        colors[i * 3] = this.color.r + (Math.random() - 0.5) * colorVar;
        colors[i * 3 + 1] = this.color.g + (Math.random() - 0.5) * colorVar;
        colors[i * 3 + 2] = this.color.b + (Math.random() - 0.5) * colorVar;
      }
      
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
      geometry.setAttribute('phase', new THREE.BufferAttribute(phases, 1));
      geometry.setAttribute('alpha', new THREE.BufferAttribute(alphas, 1));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      
      const material = new THREE.ShaderMaterial({
        uniforms: {
          time: { value: 0 },
          pixelRatio: { value: Math.min(window.devicePixelRatio, 2) }
        },
        vertexShader: `
          attribute float size;
          attribute float phase;
          attribute float alpha;
          attribute vec3 color;
          uniform float time;
          uniform float pixelRatio;
          varying vec3 vColor;
          varying float vAlpha;
          
          void main() {
            vColor = color;
            float pulse = 0.7 + 0.3 * sin(time * 0.4 + phase);
            vAlpha = alpha * pulse;
            
            vec3 pos = position;
            pos.x += sin(time * 0.1 + phase) * 0.3;
            pos.y += cos(time * 0.15 + phase * 1.3) * 0.2;
            pos.z += sin(time * 0.12 + phase * 0.7) * 0.25;
            
            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = size * pulse * pixelRatio * (200.0 / -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vAlpha;
          
          void main() {
            float dist = length(gl_PointCoord - vec2(0.5));
            if (dist > 0.5) discard;
            float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
            gl_FragColor = vec4(vColor, alpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      
      const points = new THREE.Points(geometry, material);
      this.group.add(points);
    });
  }

  /**
   * 创建光晕（使用圆形渐变纹理）
   */
  _createGlow() {
    // 创建圆形渐变纹理
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    
    const gradient = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2);
    gradient.addColorStop(0, 'rgba(255,255,255,0.8)');
    gradient.addColorStop(0.3, 'rgba(255,255,255,0.3)');
    gradient.addColorStop(0.7, 'rgba(255,255,255,0.1)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    
    const texture = new THREE.CanvasTexture(canvas);
    
    // 外层光晕
    const spriteMaterial = new THREE.SpriteMaterial({
      map: texture,
      color: this.glowColor,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    
    const sprite = new THREE.Sprite(spriteMaterial);
    sprite.scale.set(25, 25, 1);
    this.group.add(sprite);
    
    // 内部核心
    const coreMaterial = new THREE.SpriteMaterial({
      map: texture,
      color: this.color,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    
    const core = new THREE.Sprite(coreMaterial);
    core.scale.set(10, 10, 1);
    this.group.add(core);
  }

  /**
   * 创建星辰（进入星云后可见）
   */
  _createStars() {
    const quotes = this.data.quotes;
    const count = quotes.length;
    
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      // 在星云内部球形分布
      const radius = 3 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      
      sizes[i] = 3 + Math.random() * 2;
      phases[i] = Math.random() * Math.PI * 2;
      
      // 星辰颜色：白色带一点星云色调
      colors[i * 3] = 0.9 + this.color.r * 0.1;
      colors[i * 3 + 1] = 0.9 + this.color.g * 0.1;
      colors[i * 3 + 2] = 1.0;
      
      this.stars.push({
        index: i,
        quote: quotes[i],
        position: new THREE.Vector3(
          positions[i * 3],
          positions[i * 3 + 1],
          positions[i * 3 + 2]
        )
      });
    }
    
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('phase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        pixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
        visible: { value: 0.0 }
      },
      vertexShader: `
        attribute float size;
        attribute float phase;
        attribute vec3 color;
        uniform float time;
        uniform float pixelRatio;
        uniform float visible;
        varying vec3 vColor;
        varying float vAlpha;
        
        void main() {
          vColor = color;
          float pulse = 0.6 + 0.4 * sin(time * 1.5 + phase);
          vAlpha = pulse * visible;
          
          vec3 pos = position;
          pos.x += sin(time * 0.3 + phase) * 0.1;
          pos.y += cos(time * 0.4 + phase * 1.2) * 0.08;
          
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = size * pulse * visible * pixelRatio * (150.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          
          // 星芒效果
          float core = smoothstep(0.5, 0.0, dist);
          float spike = pow(core, 3.0);
          float alpha = (core * 0.5 + spike * 0.5) * vAlpha;
          
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    
    this.starMesh = new THREE.Points(geometry, material);
    this.group.add(this.starMesh);
  }

  /**
   * 显示星辰
   */
  showStars() {
    this.isVisible = true;
  }

  /**
   * 隐藏星辰
   */
  hideStars() {
    this.isVisible = false;
  }

  /**
   * 更新动画
   */
  update(time, deltaTime) {
    // 更新星云粒子
    this.group.children.forEach(child => {
      if (child.material && child.material.uniforms && child.material.uniforms.time) {
        child.material.uniforms.time.value = time;
      }
    });
    
    // 更新星辰可见度
    if (this.starMesh && this.starMesh.material.uniforms.visible !== undefined) {
      const target = this.isVisible ? 1.0 : 0.0;
      const current = this.starMesh.material.uniforms.visible.value;
      this.starMesh.material.uniforms.visible.value += (target - current) * deltaTime * 2;
    }
    
    // 星云轻微旋转
    this.group.rotation.y = Math.sin(time * 0.1) * 0.1;
  }

  /**
   * 获取世界位置
   */
  getWorldPosition() {
    return this.position.clone();
  }

  /**
   * 射线检测星辰
   */
  raycastStars(raycaster, camera) {
    if (!this.isVisible || !this.starMesh) return null;
    
    // 设置射线检测阈值（增大点击区域，方便移动端）
    const threshold = 2.0;
    raycaster.params.Points.threshold = threshold;
    
    const intersects = raycaster.intersectObject(this.starMesh);
    
    if (intersects.length > 0) {
      const index = intersects[0].index;
      return this.stars[index] || null;
    }
    
    return null;
  }

  /**
   * 创建点击粒子爆炸效果
   */
  createExplosion(position) {
    const count = 30;
    const positions = new Float32Array(count * 3);
    const velocities = [];
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = position.x;
      positions[i * 3 + 1] = position.y;
      positions[i * 3 + 2] = position.z;
      
      // 随机速度
      velocities.push({
        x: (Math.random() - 0.5) * 0.3,
        y: (Math.random() - 0.5) * 0.3,
        z: (Math.random() - 0.5) * 0.3
      });
    }
    
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const material = new THREE.PointsMaterial({
      color: this.color,
      size: 0.3,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    
    const particles = new THREE.Points(geometry, material);
    this.group.add(particles);
    
    // 动画
    let frame = 0;
    const animate = () => {
      frame++;
      const posAttr = particles.geometry.attributes.position;
      
      for (let i = 0; i < count; i++) {
        posAttr.array[i * 3] += velocities[i].x;
        posAttr.array[i * 3 + 1] += velocities[i].y;
        posAttr.array[i * 3 + 2] += velocities[i].z;
      }
      
      posAttr.needsUpdate = true;
      material.opacity = 1 - (frame / 60);
      
      if (frame < 60) {
        requestAnimationFrame(animate);
      } else {
        this.group.remove(particles);
        geometry.dispose();
        material.dispose();
      }
    };
    
    animate();
  }
}

/**
 * 星云系统管理类
 */
export class NebulaSystem {
  constructor(scene, data) {
    this.scene = scene;
    this.nebulae = [];
    this.activeNebula = null;
    
    this._createNebulae(data);
  }

  _createNebulae(data) {
    data.nebulae.forEach((nebulaData, index) => {
      const nebula = new Nebula(nebulaData, index);
      this.nebulae.push(nebula);
      this.scene.add(nebula.group);
    });
  }

  /**
   * 获取星云列表
   */
  getNebulae() {
    return this.nebulae;
  }

  /**
   * 获取星云数据
   */
  getNebulaData(index) {
    return this.nebulae[index]?.data;
  }

  /**
   * 获取星云位置
   */
  getNebulaPosition(index) {
    return this.nebulae[index]?.getWorldPosition();
  }

  /**
   * 进入星云
   */
  enterNebula(index) {
    if (this.activeNebula !== null) {
      this.nebulae[this.activeNebula].hideStars();
    }
    this.activeNebula = index;
    this.nebulae[index].showStars();
    return this.nebulae[index];
  }

  /**
   * 离开星云
   */
  leaveNebula() {
    if (this.activeNebula !== null) {
      this.nebulae[this.activeNebula].hideStars();
      this.activeNebula = null;
    }
  }

  /**
   * 射线检测
   */
  raycast(raycaster, camera, isNebulaMode) {
    if (isNebulaMode && this.activeNebula !== null) {
      // 在星云内部，检测星辰
      return this.nebulae[this.activeNebula].raycastStars(raycaster, camera);
    } else {
      // 在宇宙视角，检测星云（通过距离）
      const ray = raycaster.ray;
      let closest = null;
      let minDist = Infinity;
      
      this.nebulae.forEach((nebula, index) => {
        const pos = nebula.getWorldPosition();
        const dist = ray.distanceToPoint(pos);
        const camDist = camera.position.distanceTo(pos);
        
        // 星云碰撞半径
        if (dist < 8 && camDist < 100 && dist < minDist) {
          minDist = dist;
          closest = index;
        }
      });
      
      return closest !== null ? { type: 'nebula', index: closest } : null;
    }
  }

  /**
   * 更新动画
   */
  update(time, deltaTime) {
    this.nebulae.forEach(nebula => {
      nebula.update(time, deltaTime);
    });
  }
}
