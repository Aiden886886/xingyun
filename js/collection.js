/**
 * 思想星海 - 收藏管理模块
 * 使用 localStorage 持久化收藏数据
 */

export class CollectionManager {
  constructor() {
    this.storageKey = 'thought-sea-collection';
    this.items = this._load();
    this.listeners = [];
  }

  _load() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.warn('Failed to load collection:', e);
      return [];
    }
  }

  _save() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.items));
    } catch (e) {
      console.warn('Failed to save collection:', e);
    }
  }

  _notify() {
    this.listeners.forEach(fn => fn(this.items));
  }

  onChange(fn) {
    this.listeners.push(fn);
  }

  add(quote, nebulaId) {
    const id = `${nebulaId}::${quote.id}`;
    if (this.items.some(item => item.id === id)) return false;
    
    this.items.unshift({
      id,
      quoteId: quote.id,
      text: quote.text,
      author: quote.author,
      work: quote.work || '',
      category: quote.category,
      nebula: quote.nebula,
      source: quote.source,
      nebulaId,
      timestamp: Date.now()
    });
    this._save();
    this._notify();
    return true;
  }

  remove(id) {
    this.items = this.items.filter(item => item.id !== id);
    this._save();
    this._notify();
  }

  has(quote, nebulaId) {
    const id = `${nebulaId}::${quote.id}`;
    return this.items.some(item => item.id === id);
  }

  getAll() {
    return [...this.items];
  }

  count() {
    return this.items.length;
  }
}
