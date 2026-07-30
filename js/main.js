/**
 * 思想星海 - Sea of Thoughts
 * 主入口文件
 * 
 * 一个收录人类经典文字、名人名言、文学句子的互动宇宙
 */

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

import { Universe } from './universe.js';
import { NebulaSystem } from './nebula.js';
import { CameraController } from './camera.js';
import { UIManager } from './ui.js';
import { CollectionManager } from './collection.js';
import { SearchManager } from './search.js';
import { PerformanceManager } from './performance.js';

class ThoughtSea {
  constructor() {
    // 核心组件
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.composer = null;
    
    // 系统模块
    this.universe = null;
    this.nebulaSystem = null;
    this.cameraController = null;
    this.uiManager = null;
    this.collectionManager = null;
    
    // 交互状态
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.isNebulaMode = false;
    this.currentNebulaIndex = -1;
    
    // 时间
    this.clock = new THREE.Clock();
    this.elapsedTime = 0;
    
    // 设备检测
    this.isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    // 初始化
    this.init();
  }

  async init() {
    try {
      this.uiManager = new UIManager();
      this.uiManager.setLoadingProgress(0.1);
      
      this._setupRenderer();
      this.uiManager.setLoadingProgress(0.2);
      
      this._setupScene();
      this.uiManager.setLoadingProgress(0.3);
      
      this._setupCamera();
      this.uiManager.setLoadingProgress(0.4);
      
      this._setupPostProcessing();
      this.uiManager.setLoadingProgress(0.5);
      
      // 加载数据
      const data = await this._loadData();
      this.uiManager.setLoadingProgress(0.7);
      
      this._createUniverse();
      this.uiManager.setLoadingProgress(0.8);
      
      this._createNebulae(data);
      this.uiManager.setLoadingProgress(0.9);
      
      this._setupCollection();
      this._setupInteraction();
      this._setupEventListeners();
      
      this.uiManager.setLoadingProgress(1.0);
      
      // 隐藏加载画面
      setTimeout(() => {
        this.uiManager.hideLoading();
      }, 500);
      
      // 启动渲染循环
      this._animate();
      
    } catch (error) {
      console.error('Initialization failed:', error);
      
      // 显示错误信息
      const loadingSubtitle = document.querySelector('.loading-subtitle');
      if (loadingSubtitle) {
        loadingSubtitle.textContent = '加载失败';
        loadingSubtitle.style.color = '#ff4466';
      }
      
      // 添加错误详情
      const loadingContent = document.querySelector('.loading-content');
      if (loadingContent) {
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = 'margin-top: 20px; font-size: 0.85rem; color: rgba(232,232,240,0.6); line-height: 1.6;';
        errorDiv.innerHTML = `
          <p style="margin-bottom: 10px;">请确保通过 HTTP 服务器访问此页面</p>
          <p style="margin-bottom: 10px;">不能直接双击打开 HTML 文件</p>
          <p style="margin-top: 20px; color: rgba(232,232,240,0.4);">
            Windows: 双击 start.bat<br>
            Mac/Linux: 运行 ./start.sh<br>
            或执行: python -m http.server 8000
          </p>
          <p style="margin-top: 15px; font-size: 0.75rem; color: rgba(232,232,240,0.3);">
            错误详情: ${error.message}
          </p>
        `;
        loadingContent.appendChild(errorDiv);
      }
      
      // 停止加载动画
      const loadingRing = document.querySelector('.loading-ring');
      if (loadingRing) {
        loadingRing.style.animationPlayState = 'paused';
        loadingRing.style.borderColor = 'rgba(255, 68, 102, 0.3)';
        loadingRing.style.borderTopColor = '#ff4466';
      }
    }
  }

  /**
   * 设置渲染器
   */
  _setupRenderer() {
    const canvas = document.getElementById('universe-canvas');
    
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !this.isMobile,
      alpha: false,
      powerPreference: 'high-performance'
    });
    
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000008, 1);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
  }

  /**
   * 设置场景
   */
  _setupScene() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x000008, 0.002);
  }

  /**
   * 设置相机
   */
  _setupCamera() {
    this.camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );
    
    this.cameraController = new CameraController(this.camera, this.renderer);
  }

  /**
   * 设置后处理
   */
  _setupPostProcessing() {
    this.composer = new EffectComposer(this.renderer);
    
    const renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(renderPass);
    
    // 泛光效果
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      1.2,   // 强度
      0.4,   // 半径
      0.85   // 阈值
    );
    this.composer.addPass(bloomPass);
    
    this.bloomPass = bloomPass;
  }

  /**
   * 加载数据
   */
  async _loadData() {
    try {
      const response = await fetch('data/quotes.json');
      if (!response.ok) throw new Error('Failed to load data');
      const data = await response.json();
      
      // 验证数据结构
      if (!data.nebulae || !Array.isArray(data.nebulae)) {
        throw new Error('Invalid data structure');
      }
      
      console.log(`Loaded ${data.nebulae.length} nebulae`);
      data.nebulae.forEach(nebula => {
        console.log(`  - ${nebula.name}: ${nebula.quotes.length} quotes`);
      });
      
      return data;
    } catch (error) {
      console.error('Data load error:', error);
      // 返回默认数据
      return {
        nebulae: [
          {
            id: 'default',
            name: '思想星云',
            emoji: '✨',
            theme: '思想',
            color: '#6ea8ff',
            glowColor: '#4488ff',
            position: [0, 0, 0],
            quotes: [
              { 
                id: 1,
                nebula: '思想星云',
                category: '思想',
                type: '名人名言',
                text: '思想是光的种子，在宇宙中永恒闪耀。', 
                author: '佚名',
                source: '网络流传',
                work: '',
                language: '中文'
              }
            ]
          }
        ]
      };
    }
  }

  /**
   * 创建宇宙场景
   */
  _createUniverse() {
    this.universe = new Universe(this.scene);
  }

  /**
   * 创建星云系统
   */
  _createNebulae(data) {
    this.nebulaSystem = new NebulaSystem(this.scene, data);
    
    // 创建星云标签
    const nebulae = this.nebulaSystem.getNebulae();
    this.uiManager.createNebulaLabels(nebulae.map(n => n.data));
  }

  /**
   * 设置收藏系统
   */
  _setupCollection() {
    this.collectionManager = new CollectionManager();
    
    // 更新UI
    this.uiManager.updateCollectionCount(this.collectionManager.count());
    
    // 监听变化
    this.collectionManager.onChange((items) => {
      this.uiManager.updateCollectionCount(items.length);
      this.uiManager.updateCollectionList(items, (id) => {
        this.collectionManager.remove(id);
      });
      
      // 如果当前卡片显示中，更新收藏按钮状态
      if (this.uiManager.currentCardData) {
        const { quote, nebulaId } = this.uiManager.currentCardData;
        const isFav = this.collectionManager.has(quote, nebulaId);
        this.uiManager.updateFavoriteButton(isFav);
      }
    });
    
    // 初始化收藏列表
    this.uiManager.updateCollectionList(this.collectionManager.getAll(), (id) => {
      this.collectionManager.remove(id);
    });
  }

  /**
   * 设置搜索系统
   */
  _setupSearch() {
    this.searchManager = new SearchManager(this.nebulaSystem);
    
    // 搜索按钮
    const btnSearch = document.getElementById('btn-search');
    if (btnSearch) {
      btnSearch.addEventListener('click', () => {
        this.uiManager.toggleSearchPanel();
      });
    }
    
    // 搜索输入
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this._handleSearch(e.target.value);
      });
    }
    
    // 关闭搜索
    const btnCloseSearch = document.getElementById('btn-close-search');
    if (btnCloseSearch) {
      btnCloseSearch.addEventListener('click', () => {
        this.uiManager.hideSearchPanel();
      });
    }
  }

  /**
   * 处理搜索
   */
  _handleSearch(keyword) {
    const results = this.searchManager.search(keyword);
    this.uiManager.updateSearchResults(results, (result) => {
      // 点击搜索结果，飞向对应星云
      this._enterNebula(result.nebulaIndex);
      this.uiManager.hideSearchPanel();
    });
  }

  /**
   * 设置交互
   */
  _setupInteraction() {
    // UI 回调
    this.uiManager.onNebulaLabelClick = (index) => {
      this._enterNebula(index);
    };
    
    this.uiManager.onBackClick = () => {
      this._exitNebula();
    };
    
    this.uiManager.onFavoriteClick = (data) => {
      const { quote, nebulaId } = data;
      if (this.collectionManager.has(quote, nebulaId)) {
        // 取消收藏
        const id = `${nebulaId}::${quote.text}`;
        this.collectionManager.remove(id);
      } else {
        // 添加收藏
        this.collectionManager.add(quote, nebulaId);
      }
    };
    
    this.uiManager.onCloseCard = () => {
      // 卡片关闭后的处理
    };
  }

  /**
   * 设置事件监听
   */
  _setupEventListeners() {
    // 窗口大小变化
    window.addEventListener('resize', () => this._onResize());
    
    // 鼠标/触摸事件
    const canvas = this.renderer.domElement;
    
    canvas.addEventListener('click', (e) => this._onClick(e));
    canvas.addEventListener('touchend', (e) => this._onTouchEnd(e));
    
    // 鼠标移动（悬停效果）
    canvas.addEventListener('mousemove', (e) => this._onMouseMove(e));
  }

  /**
   * 窗口大小变化
   */
  _onResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    
    this.renderer.setSize(width, height);
    this.composer.setSize(width, height);
    
    // 更新像素比
    const pixelRatio = Math.min(window.devicePixelRatio, 2);
    this.renderer.setPixelRatio(pixelRatio);
    
    if (this.bloomPass) {
      this.bloomPass.resolution.set(width, height);
    }
  }

  /**
   * 鼠标点击
   */
  _onClick(event) {
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    
    this._handleClick();
  }

  /**
   * 触摸结束
   */
  _onTouchEnd(event) {
    if (event.changedTouches.length === 0) return;
    
    const touch = event.changedTouches[0];
    this.mouse.x = (touch.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(touch.clientY / window.innerHeight) * 2 + 1;
    
    this._handleClick();
  }

  /**
   * 处理点击
   */
  _handleClick() {
    // 如果正在动画或卡片显示中，不处理
    if (this.cameraController.isAnimating) return;
    if (!this.uiManager.textCard.classList.contains('hidden')) return;
    
    this.raycaster.setFromCamera(this.mouse, this.camera);
    
    const result = this.nebulaSystem.raycast(
      this.raycaster,
      this.camera,
      this.isNebulaMode
    );
    
    if (result) {
      if (this.isNebulaMode) {
        // 点击了星辰
        this._showQuote(result);
      } else if (result.type === 'nebula') {
        // 点击了星云
        this._enterNebula(result.index);
      }
    }
  }

  /**
   * 鼠标移动
   */
  _onMouseMove(event) {
    // 可以在这里添加悬停效果
  }

  /**
   * 进入星云
   */
  _enterNebula(index) {
    if (this.isNebulaMode) return;
    
    const nebula = this.nebulaSystem.getNebulae()[index];
    if (!nebula) return;
    
    this.currentNebulaIndex = index;
    
    // 相机飞入
    this.cameraController.flyToNebula(nebula.getWorldPosition(), () => {
      this.isNebulaMode = true;
      this.nebulaSystem.enterNebula(index);
      this.uiManager.setNebulaMode(nebula.data);
    });
  }

  /**
   * 离开星云
   */
  _exitNebula() {
    if (!this.isNebulaMode) return;
    
    // 隐藏卡片
    this.uiManager.hideTextCard();
    
    // 相机返回
    this.cameraController.flyToHome(() => {
      this.isNebulaMode = false;
      this.nebulaSystem.leaveNebula();
      this.uiManager.setUniverseMode();
      this.currentNebulaIndex = -1;
    });
  }

  /**
   * 显示文字卡片
   */
  _showQuote(star) {
    const nebula = this.nebulaSystem.getNebulae()[this.currentNebulaIndex];
    const nebulaId = nebula.data.id;
    const isFavorited = this.collectionManager.has(star.quote, nebulaId);
    
    // 触发粒子爆炸效果
    if (nebula.createExplosion) {
      nebula.createExplosion(star.position);
    }
    
    // 传递完整的 quote 数据
    this.uiManager.showTextCard(star.quote, nebulaId, isFavorited);
  }

  /**
   * 动画循环
   */
  _animate() {
    requestAnimationFrame(() => this._animate());
    
    const deltaTime = this.clock.getDelta();
    this.elapsedTime += deltaTime;
    
    // 更新相机
    this.cameraController.update(deltaTime);
    
    // 更新宇宙场景
    if (this.universe) {
      this.universe.update(this.elapsedTime);
    }
    
    // 更新星云系统
    if (this.nebulaSystem) {
      this.nebulaSystem.update(this.elapsedTime, deltaTime);
    }
    
    // 更新星云标签位置
    if (!this.isNebulaMode) {
      const nebulaPositions = this.nebulaSystem.getNebulae().map(n => n.getWorldPosition());
      this.uiManager.updateNebulaLabelPositions(nebulaPositions, this.camera, this.renderer);
    }
    
    // 渲染
    this.composer.render();
  }
}

// 启动应用
window.addEventListener('DOMContentLoaded', () => {
  new ThoughtSea();
});
