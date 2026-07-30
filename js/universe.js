/**
 * 思想星海 - 宇宙场景模块
 * 创建背景星空、星尘和银河效果
 */

import * as THREE from 'three';

export class Universe {
  constructor(scene) {
    this.scene = scene;
    this.backgroundStars = null;
    this.stardust = null;
    this.milkyWay = null;
    
    this._createBackgroundStars();
    this._createStardust();
    this._createMilkyWay();
  }

  /**
   * 创建背景星空
   */
  _createBackgroundStars() {
    const count = 8000;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      // 球形分布
      const radius = 300 + Math.random() * 500;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      
      sizes[i] = Math.random() * 2 + 0.5;
      phases[i] = Math.random() * Math.PI * 2;
    }
    
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('phase', new THREE.BufferAttribute(phases, 1));
    
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        pixelRatio: { value: Math.min(window.devicePixelRatio, 2) }
      },
      vertexShader: `
        attribute float size;
        attribute float phase;
        uniform float time;
        uniform float pixelRatio;
        varying float vBrightness;
        
        void main() {
          vBrightness = 0.5 + 0.5 * sin(time * 0.5 + phase);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * pixelRatio * (200.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying float vBrightness;
        
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float alpha = smoothstep(0.5, 0.0, dist) * vBrightness;
          gl_FragColor = vec4(0.9, 0.92, 1.0, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    
    this.backgroundStars = new THREE.Points(geometry, material);
    this.scene.add(this.backgroundStars);
  }

  /**
   * 创建星尘
   */
  _createStardust() {
    const count = 3000;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      // 较近的分布
      const radius = 50 + Math.random() * 200;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      
      sizes[i] = Math.random() * 1.5 + 0.3;
      phases[i] = Math.random() * Math.PI * 2;
      
      // 淡蓝/淡紫色
      const colorChoice = Math.random();
      if (colorChoice < 0.5) {
        colors[i * 3] = 0.6 + Math.random() * 0.2;
        colors[i * 3 + 1] = 0.7 + Math.random() * 0.2;
        colors[i * 3 + 2] = 1.0;
      } else {
        colors[i * 3] = 0.7 + Math.random() * 0.2;
        colors[i * 3 + 1] = 0.6 + Math.random() * 0.2;
        colors[i * 3 + 2] = 0.9 + Math.random() * 0.1;
      }
    }
    
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('phase', new THREE.BufferAttribute(phases, 1));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        pixelRatio: { value: Math.min(window.devicePixelRatio, 2) }
      },
      vertexShader: `
        attribute float size;
        attribute float phase;
        attribute vec3 color;
        uniform float time;
        uniform float pixelRatio;
        varying vec3 vColor;
        varying float vAlpha;
        
        void main() {
          vColor = color;
          float pulse = 0.3 + 0.7 * sin(time * 0.3 + phase);
          vAlpha = pulse * 0.6;
          
          // 轻微漂移
          vec3 pos = position;
          pos.x += sin(time * 0.05 + phase) * 2.0;
          pos.y += cos(time * 0.07 + phase * 1.3) * 1.5;
          
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = size * pulse * pixelRatio * (150.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          float alpha = smoothstep(0.5, 0.1, dist) * vAlpha;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    
    this.stardust = new THREE.Points(geometry, material);
    this.scene.add(this.stardust);
  }

  /**
   * 创建银河
   */
  _createMilkyWay() {
    const count = 5000;
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const colors = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      // 椭圆环形分布
      const angle = Math.random() * Math.PI * 2;
      const radius = 100 + Math.random() * 250;
      const spread = (Math.random() - 0.5) * 30;
      
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = spread * (1 - radius / 350);
      positions[i * 3 + 2] = Math.sin(angle) * radius * 0.4;
      
      sizes[i] = Math.random() * 1.5 + 0.5;
      phases[i] = Math.random() * Math.PI * 2;
      
      // 银河颜色：白/淡蓝/淡紫
      const t = Math.random();
      if (t < 0.4) {
        colors[i * 3] = 0.9;
        colors[i * 3 + 1] = 0.9;
        colors[i * 3 + 2] = 1.0;
      } else if (t < 0.7) {
        colors[i * 3] = 0.7;
        colors[i * 3 + 1] = 0.8;
        colors[i * 3 + 2] = 1.0;
      } else {
        colors[i * 3] = 0.8;
        colors[i * 3 + 1] = 0.7;
        colors[i * 3 + 2] = 0.95;
      }
    }
    
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('phase', new THREE.BufferAttribute(phases, 1));
    
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        pixelRatio: { value: Math.min(window.devicePixelRatio, 2) }
      },
      vertexShader: `
        attribute float size;
        attribute vec3 color;
        attribute float phase;
        uniform float time;
        uniform float pixelRatio;
        varying vec3 vColor;
        varying float vAlpha;
        
        void main() {
          vColor = color;
          float pulse = 0.6 + 0.4 * sin(time * 0.2 + phase);
          vAlpha = pulse * 0.4;
          
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * pixelRatio * (100.0 / -mvPosition.z);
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
    
    this.milkyWay = new THREE.Points(geometry, material);
    this.milkyWay.rotation.x = Math.PI * 0.15;
    this.milkyWay.rotation.z = Math.PI * 0.1;
    this.scene.add(this.milkyWay);
  }

  /**
   * 更新动画
   */
  update(time) {
    if (this.backgroundStars) {
      this.backgroundStars.material.uniforms.time.value = time;
    }
    if (this.stardust) {
      this.stardust.material.uniforms.time.value = time;
    }
    if (this.milkyWay) {
      this.milkyWay.material.uniforms.time.value = time;
      this.milkyWay.rotation.y = time * 0.01;
    }
  }
}
