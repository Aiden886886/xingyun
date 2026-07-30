/**
 * 思想星海 - UI 管理模块
 * 处理所有 HTML UI 元素的交互
 */

export class UIManager {
  constructor() {
    // 加载画面
    this.loadingScreen = document.getElementById('loading-screen');
    this.loadingProgress = document.querySelector('.loading-progress');
    
    // HUD
    this.hudHint = document.getElementById('hud-hint');
    this.btnBack = document.getElementById('btn-back');
    this.btnCollection = document.getElementById('btn-collection');
    this.collectionCount = document.querySelector('.collection-count');
    
    // 文字卡片
    this.textCard = document.getElementById('text-card');
    this.cardText = this.textCard.querySelector('.card-text');
    this.cardAuthor = this.textCard.querySelector('.card-author');
    this.btnFavorite = document.getElementById('btn-favorite');
    this.btnCloseCard = document.getElementById('btn-close-card');
    
    // 收藏面板
    this.collectionPanel = document.getElementById('collection-panel');
    this.collectionList = document.getElementById('collection-list');
    this.btnClosePanel = document.getElementById('btn-close-panel');
    
    // 星云标签容器
    this.nebulaLabelsContainer = document.getElementById('nebula-labels');
    
    // 星云标题
    this.nebulaTitle = document.getElementById('nebula-title');
    this.nebulaTitleEmoji = this.nebulaTitle.querySelector('.nebula-title-emoji');
    this.nebulaTitleName = this.nebulaTitle.querySelector('.nebula-title-name');
    
    // 回调
    this.onFavoriteClick = null;
    this.onCloseCard = null;
    this.onBackClick = null;
    this.onCollectionOpen = null;
    this.onCollectionClose = null;
    this.onNebulaLabelClick = null;
    
    // 当前显示的卡片数据
    this.currentCardData = null;
    
    // 星云标签元素
    this.nebulaLabels = [];
    
    this._bindEvents();
  }

  _bindEvents() {
    this.btnCloseCard.addEventListener('click', () => {
      this.hideTextCard();
      if (this.onCloseCard) this.onCloseCard();
    });
    
    this.btnFavorite.addEventListener('click', () => {
      if (this.onFavoriteClick && this.currentCardData) {
        this.onFavoriteClick(this.currentCardData);
      }
    });
    
    this.btnBack.addEventListener('click', () => {
      if (this.onBackClick) this.onBackClick();
    });
    
    this.btnCollection.addEventListener('click', () => {
      if (this.collectionPanel.classList.contains('hidden')) {
        this.showCollectionPanel();
        if (this.onCollectionOpen) this.onCollectionOpen();
      } else {
        this.hideCollectionPanel();
        if (this.onCollectionClose) this.onCollectionClose();
      }
    });
    
    this.btnClosePanel.addEventListener('click', () => {
      this.hideCollectionPanel();
      if (this.onCollectionClose) this.onCollectionClose();
    });
  }

  /**
   * 更新加载进度
   */
  setLoadingProgress(progress) {
    this.loadingProgress.style.width = `${progress * 100}%`;
  }

  /**
   * 隐藏加载画面
   */
  hideLoading() {
    this.loadingScreen.classList.add('fade-out');
    setTimeout(() => {
      this.loadingScreen.style.display = 'none';
    }, 1500);
  }

  /**
   * 显示文字卡片
   */
  showTextCard(quote, nebulaId, isFavorited) {
    this.currentCardData = { quote, nebulaId };
    this.cardText.textContent = quote.text;
    
    // 构建作者信息
    let authorText = '';
    if (quote.author && quote.author !== '匿名' && quote.author !== '网络流传') {
      authorText = `—— ${quote.author}`;
      if (quote.work) {
        authorText += ` ${quote.work}`;
      }
    } else if (quote.source === '网络流传') {
      authorText = '—— 网络流传';
    } else {
      authorText = `—— ${quote.author || '佚名'}`;
    }
    
    this.cardAuthor.textContent = authorText;
    
    // 更新收藏按钮状态
    if (isFavorited) {
      this.btnFavorite.classList.add('favorited');
      this.btnFavorite.querySelector('span').textContent = '已收藏';
    } else {
      this.btnFavorite.classList.remove('favorited');
      this.btnFavorite.querySelector('span').textContent = '收藏';
    }
    
    this.textCard.classList.remove('hidden');
  }

  /**
   * 隐藏文字卡片
   */
  hideTextCard() {
    this.textCard.classList.add('hidden');
    this.currentCardData = null;
  }

  /**
   * 更新收藏按钮状态
   */
  updateFavoriteButton(isFavorited) {
    if (isFavorited) {
      this.btnFavorite.classList.add('favorited');
      this.btnFavorite.querySelector('span').textContent = '已收藏';
    } else {
      this.btnFavorite.classList.remove('favorited');
      this.btnFavorite.querySelector('span').textContent = '收藏';
    }
  }

  /**
   * 显示收藏面板
   */
  showCollectionPanel() {
    this.collectionPanel.classList.remove('hidden');
  }

  /**
   * 隐藏收藏面板
   */
  hideCollectionPanel() {
    this.collectionPanel.classList.add('hidden');
  }

  /**
   * 切换搜索面板
   */
  toggleSearchPanel() {
    const panel = document.getElementById('search-panel');
    if (panel) {
      if (panel.classList.contains('hidden')) {
        panel.classList.remove('hidden');
        // 聚焦输入框
        setTimeout(() => {
          const input = document.getElementById('search-input');
          if (input) input.focus();
        }, 100);
      } else {
        panel.classList.add('hidden');
      }
    }
  }

  /**
   * 隐藏搜索面板
   */
  hideSearchPanel() {
    const panel = document.getElementById('search-panel');
    if (panel) {
      panel.classList.add('hidden');
    }
    // 清空搜索
    const input = document.getElementById('search-input');
    if (input) input.value = '';
  }

  /**
   * 更新搜索结果
   */
  updateSearchResults(results, onSelect) {
    const container = document.getElementById('search-results');
    if (!container) return;
    
    if (results.length === 0) {
      container.innerHTML = '<p class="search-empty">没有找到相关内容</p>';
      return;
    }
    
    // 显示结果数量
    let html = `<p class="search-result-count">找到 ${results.length} 颗星辰</p>`;
    
    // 只显示前20条结果
    const displayResults = results.slice(0, 20);
    
    displayResults.forEach(result => {
      html += `
        <div class="search-result-item" data-nebula-index="${result.nebulaIndex}">
          <p class="search-result-text">${this._escapeHtml(result.text)}</p>
          <p class="search-result-meta">${this._escapeHtml(result.nebula.name)} · ${this._escapeHtml(result.author)}</p>
        </div>
      `;
    });
    
    container.innerHTML = html;
    
    // 绑定点击事件
    container.querySelectorAll('.search-result-item').forEach((item, index) => {
      item.addEventListener('click', () => {
        if (onSelect) onSelect(displayResults[index]);
      });
    });
  }

  /**
   * 更新收藏列表
   */
  updateCollectionList(items, onRemove) {
    if (items.length === 0) {
      this.collectionList.innerHTML = '<p class="collection-empty">还没有收藏的星辰<br>点击星辰收藏你喜欢的文字</p>';
      return;
    }
    
    this.collectionList.innerHTML = '';
    items.forEach(item => {
      const el = document.createElement('div');
      el.className = 'collection-item';
      
      // 构建作者信息
      let authorText = '';
      if (item.author && item.author !== '匿名' && item.author !== '网络流传') {
        authorText = `—— ${item.author}`;
        if (item.work) {
          authorText += ` ${item.work}`;
        }
      } else if (item.source === '网络流传') {
        authorText = '—— 网络流传';
      } else {
        authorText = `—— ${item.author || '佚名'}`;
      }
      
      el.innerHTML = `
        <p class="collection-item-text">${this._escapeHtml(item.text)}</p>
        <p class="collection-item-author">${this._escapeHtml(authorText)}</p>
        <p class="collection-item-meta">${this._escapeHtml(item.nebula || '')}</p>
        <button class="collection-item-remove">移除</button>
      `;
      el.querySelector('.collection-item-remove').addEventListener('click', () => {
        onRemove(item.id);
      });
      this.collectionList.appendChild(el);
    });
  }

  /**
   * 更新收藏计数
   */
  updateCollectionCount(count) {
    this.collectionCount.textContent = count;
  }

  /**
   * 切换到宇宙模式
   */
  setUniverseMode() {
    this.btnBack.style.display = 'none';
    this.hudHint.textContent = '拖动旋转 · 滚轮缩放 · 点击星云探索';
    this.nebulaTitle.classList.add('hidden');
    this.showNebulaLabels();
  }

  /**
   * 切换到星云模式
   */
  setNebulaMode(nebulaData) {
    this.btnBack.style.display = 'flex';
    this.hudHint.textContent = '点击星辰查看文字';
    this.hideNebulaLabels();
    
    // 显示星云标题动画
    this.nebulaTitleEmoji.textContent = nebulaData.emoji;
    this.nebulaTitleName.textContent = nebulaData.name;
    this.nebulaTitle.style.color = nebulaData.color;
    this.nebulaTitle.classList.remove('hidden');
    this.nebulaTitle.classList.add('show');
    
    // 2秒后隐藏标题
    setTimeout(() => {
      this.nebulaTitle.classList.remove('show');
      this.nebulaTitle.classList.add('hide');
      setTimeout(() => {
        this.nebulaTitle.classList.add('hidden');
        this.nebulaTitle.classList.remove('hide');
      }, 1000);
    }, 2500);
  }

  /**
   * 创建星云标签
   */
  createNebulaLabels(nebulae) {
    this.nebulaLabels = [];
    nebulae.forEach((nebula, index) => {
      const label = document.createElement('div');
      label.className = 'nebula-label';
      label.style.color = nebula.color;
      label.innerHTML = `
        <span class="nebula-label-name">${nebula.name}</span>
      `;
      label.addEventListener('click', () => {
        if (this.onNebulaLabelClick) {
          this.onNebulaLabelClick(index);
        }
      });
      this.nebulaLabelsContainer.appendChild(label);
      this.nebulaLabels.push({
        element: label,
        nebulaIndex: index
      });
    });
  }

  /**
   * 更新星云标签位置
   */
  updateNebulaLabelPositions(nebulaPositions, camera, renderer) {
    const width = renderer.domElement.clientWidth;
    const height = renderer.domElement.clientHeight;
    
    this.nebulaLabels.forEach((labelData, i) => {
      const pos = nebulaPositions[i].clone();
      pos.project(camera);
      
      const x = (pos.x * 0.5 + 0.5) * width;
      const y = (-pos.y * 0.5 + 0.5) * height;
      
      const label = labelData.element;
      label.style.left = `${x}px`;
      label.style.top = `${y}px`;
      
      // 如果在相机后面，隐藏
      if (pos.z > 1) {
        label.style.opacity = '0';
      } else {
        // 根据距离调整透明度
        const dist = camera.position.distanceTo(nebulaPositions[i]);
        const opacity = Math.max(0, Math.min(1, (dist - 10) / 30));
        label.style.opacity = opacity.toString();
      }
    });
  }

  /**
   * 显示星云标签
   */
  showNebulaLabels() {
    this.nebulaLabelsContainer.style.display = 'block';
  }

  /**
   * 隐藏星云标签
   */
  hideNebulaLabels() {
    this.nebulaLabelsContainer.style.display = 'none';
  }

  /**
   * HTML 转义
   */
  _escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}
