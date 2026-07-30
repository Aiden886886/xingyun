/**
 * 思想星海 - 相机控制模块
 * 处理相机动画和状态切换
 */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class CameraController {
  constructor(camera, renderer) {
    this.camera = camera;
    this.renderer = renderer;
    
    // 状态: 'universe' | 'transitioning' | 'nebula'
    this.state = 'universe';
    
    // 初始相机位置
    this.homePosition = new THREE.Vector3(0, 15, 80);
    this.homeTarget = new THREE.Vector3(0, 0, 0);
    
    // 动画参数
    this.isAnimating = false;
    this.animProgress = 0;
    this.animDuration = 2.0; // 秒
    this.animFrom = { pos: new THREE.Vector3(), target: new THREE.Vector3() };
    this.animTo = { pos: new THREE.Vector3(), target: new THREE.Vector3() };
    this.animCallback = null;
    
    // OrbitControls
    this.controls = new OrbitControls(camera, renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.rotateSpeed = 0.5;
    this.controls.zoomSpeed = 0.8;
    this.controls.minDistance = 30;
    this.controls.maxDistance = 200;
    this.controls.enablePan = false;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.3;
    
    // 设置初始位置
    camera.position.copy(this.homePosition);
    this.controls.target.copy(this.homeTarget);
    this.controls.update();
  }

  /**
   * 飞入星云
   */
  flyToNebula(nebulaPosition, onComplete) {
    if (this.isAnimating) return;
    
    this.state = 'transitioning';
    this.isAnimating = true;
    this.animProgress = 0;
    this.controls.enabled = false;
    this.controls.autoRotate = false;
    
    // 保存当前位置
    this.animFrom.pos.copy(this.camera.position);
    this.animFrom.target.copy(this.controls.target);
    
    // 目标位置：星云前方一定距离
    const dir = new THREE.Vector3()
      .subVectors(nebulaPosition, new THREE.Vector3(0, 0, 0))
      .normalize();
    
    const offset = dir.clone().multiplyScalar(-12);
    this.animTo.pos.copy(nebulaPosition).add(offset);
    this.animTo.pos.y += 2;
    this.animTo.target.copy(nebulaPosition);
    
    this.animCallback = () => {
      this.state = 'nebula';
      this.controls.minDistance = 3;
      this.controls.maxDistance = 20;
      this.controls.enabled = true;
      this.controls.autoRotate = false;
      this.isAnimating = false;
      if (onComplete) onComplete();
    };
  }

  /**
   * 返回宇宙视角
   */
  flyToHome(onComplete) {
    if (this.isAnimating) return;
    
    this.state = 'transitioning';
    this.isAnimating = true;
    this.animProgress = 0;
    this.controls.enabled = false;
    
    // 保存当前位置
    this.animFrom.pos.copy(this.camera.position);
    this.animFrom.target.copy(this.controls.target);
    
    // 目标位置
    this.animTo.pos.copy(this.homePosition);
    this.animTo.target.copy(this.homeTarget);
    
    this.animCallback = () => {
      this.state = 'universe';
      this.controls.minDistance = 30;
      this.controls.maxDistance = 200;
      this.controls.enabled = true;
      this.controls.autoRotate = true;
      this.isAnimating = false;
      if (onComplete) onComplete();
    };
  }

  /**
   * 缓动函数
   */
  easeInOutCubic(t) {
    return t < 0.5 
      ? 4 * t * t * t 
      : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  /**
   * 更新相机动画
   */
  update(deltaTime) {
    if (this.isAnimating) {
      this.animProgress += deltaTime / this.animDuration;
      
      if (this.animProgress >= 1) {
        this.animProgress = 1;
        this.camera.position.copy(this.animTo.pos);
        this.controls.target.copy(this.animTo.target);
        this.controls.update();
        
        if (this.animCallback) {
          this.animCallback();
          this.animCallback = null;
        }
      } else {
        const t = this.easeInOutCubic(this.animProgress);
        
        this.camera.position.lerpVectors(this.animFrom.pos, this.animTo.pos, t);
        this.controls.target.lerpVectors(this.animFrom.target, this.animTo.target, t);
        this.controls.update();
      }
    } else {
      this.controls.update();
    }
  }

  /**
   * 获取当前状态
   */
  getState() {
    return this.state;
  }

  /**
   * 响应窗口大小变化
   */
  onResize() {
    // 相机宽高比在main.js中处理
  }
}
