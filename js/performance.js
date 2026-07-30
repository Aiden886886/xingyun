// 思想星海 - 移动端检测与性能优化模块

export class PerformanceManager {
  constructor() {
    this.isMobile = this._detectMobile();
    this.isLowEnd = this._detectLowEnd();
    this.config = this._getConfig();
  }

  _detectMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) 
      || window.innerWidth < 768;
  }

  _detectLowEnd() {
    // 检测硬件并发数（CPU核心数）
    const cores = navigator.hardwareConcurrency || 2;
    // 检测设备内存（如果支持）
    const memory = navigator.deviceMemory || 4;
    // 检测GPU信息
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl');
    let gpuName = '';
    if (gl) {
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
      if (debugInfo) {
        gpuName = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
      }
    }
    
    // 低性能设备判断
    return cores <= 2 || memory <= 2 || gpuName.includes('Mali-4') || gpuName.includes('Adreno 3');
  }

  _getConfig() {
    if (this.isLowEnd) {
      return {
        // 低性能设备
        starCount: 3000,        // 背景星数量（原8000）
        stardustCount: 1000,    // 星尘数量（原3000）
        milkyWayCount: 2000,    // 银河数量（原5000）
        nebulaParticles: 500,   // 星云粒子（原1500）
        pixelRatio: 1,          // 像素比
        bloomStrength: 0.8,     // 泛光强度
        bloomRadius: 0.3,       // 泛光半径
        shadowMap: false,       // 阴影
        antialias: false        // 抗锯齿
      };
    } else if (this.isMobile) {
      return {
        // 普通移动设备
        starCount: 5000,
        stardustCount: 2000,
        milkyWayCount: 3500,
        nebulaParticles: 1000,
        pixelRatio: Math.min(window.devicePixelRatio, 1.5),
        bloomStrength: 1.0,
        bloomRadius: 0.35,
        shadowMap: false,
        antialias: false
      };
    } else {
      return {
        // 高性能桌面设备
        starCount: 8000,
        stardustCount: 3000,
        milkyWayCount: 5000,
        nebulaParticles: 1500,
        pixelRatio: Math.min(window.devicePixelRatio, 2),
        bloomStrength: 1.2,
        bloomRadius: 0.4,
        shadowMap: true,
        antialias: true
      };
    }
  }

  getInfo() {
    return {
      isMobile: this.isMobile,
      isLowEnd: this.isLowEnd,
      config: this.config
    };
  }
}
