/**
 * 思想星海 - 搜索模块
 * 搜索星辰并定位
 */

export class SearchManager {
  constructor(nebulaSystem) {
    this.nebulaSystem = nebulaSystem;
    this.allQuotes = this._flattenQuotes();
  }

  /**
   * 扁平化所有星辰数据
   */
  _flattenQuotes() {
    const quotes = [];
    const nebulae = this.nebulaSystem.getNebulae();
    
    nebulae.forEach((nebula, nebulaIndex) => {
      nebula.data.quotes.forEach((quote, quoteIndex) => {
        quotes.push({
          ...quote,
          nebulaIndex,
          quoteIndex,
          nebula: nebula.data
        });
      });
    });
    
    return quotes;
  }

  /**
   * 搜索关键词
   */
  search(keyword) {
    if (!keyword || keyword.trim() === '') return [];
    
    const kw = keyword.toLowerCase().trim();
    
    return this.allQuotes.filter(q => {
      return q.text.toLowerCase().includes(kw)
        || q.author.toLowerCase().includes(kw)
        || q.nebula.name.toLowerCase().includes(kw)
        || q.category.toLowerCase().includes(kw);
    });
  }

  /**
   * 获取搜索结果数量
   */
  count(keyword) {
    return this.search(keyword).length;
  }

  /**
   * 获取所有星云名称（用于自动补全）
   */
  getAllNebulaNames() {
    return this.nebulaSystem.getNebulae().map(n => n.data.name);
  }

  /**
   * 获取所有分类
   */
  getAllCategories() {
    const cats = new Set();
    this.allQuotes.forEach(q => cats.add(q.category));
    return [...cats];
  }
}
