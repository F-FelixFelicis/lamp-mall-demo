const api = require('../../utils/api')

const FRIEND_SEARCH_URL = 'http://10.138.33.104:8000/api/friend-search'
const compressForSearch = (src) => new Promise((resolve) => {
  if (!wx.compressImage) return resolve(src)
  wx.compressImage({ src, quality: 55, compressedWidth: 320, success: (res) => resolve(res.tempFilePath || src), fail: () => resolve(src) })
})

Page({
  data: {
    preview: '',
    stage: 'idle',
    hits: [],
    products: [],
    error: '',
  },

  onShow() {
    if (!api.currentMerchant()) {
      wx.redirectTo({ url: '/pages/login/login' })
      return
    }
    this.loadProducts()
  },

  async loadProducts() {
    try {
      const products = await api.products()
      this.setData({ products: Array.isArray(products) ? products : [] })
    } catch (e) {
      this.setData({ error: e.message || '商品加载失败' })
    }
  },

  chooseImage() {
    const choose = wx.chooseMedia
      ? (opts) => wx.chooseMedia({ count: 1, mediaType: ['image'], sourceType: ['album', 'camera'], ...opts })
      : (opts) => wx.chooseImage({ count: 1, sourceType: ['album', 'camera'], ...opts })
    choose({
      success: (res) => {
        const file = wx.chooseMedia ? res.tempFiles && res.tempFiles[0] : null
        const path = wx.chooseMedia ? (file && file.tempFilePath) : (res.tempFilePaths && res.tempFilePaths[0])
        if (!path) return
        this.setData({ preview: path, hits: [], error: '', stage: 'searching' })
        this.search(path)
      },
    })
  },

  async search(path) {
    let imageBase64 = ''
    const smallPath = await compressForSearch(path)
    try {
      imageBase64 = await new Promise((resolve, reject) => {
        wx.getFileSystemManager().readFile({
          filePath: smallPath,
          encoding: 'base64',
          success: (res) => resolve(res.data || ''),
          fail: reject,
        })
      })
    } catch (e) {
      this.setData({ stage: 'idle', error: '图片读取失败' })
      return
    }
    try {
      const job = await api.submitImageSearch(imageBase64)
      const id = job && job.id
      if (!id) throw new Error('图搜任务提交失败')
      const started = Date.now()
      while (Date.now() - started < 45000) {
        await new Promise((resolve) => setTimeout(resolve, 700))
        const result = await api.getImageSearchResult(id)
        if (!result || result.status === 'pending' || result.status === 'processing') continue
        if (result.status === 'error') throw new Error(result.message || '搜图失败')
        if (result.status !== 'done') continue
        this.applyResults(result.results || [])
        return
      }
      throw new Error('图搜超时，请重试')
    } catch (e) {
      this.setData({ stage: 'idle', error: e.message || '图搜服务不可用' })
    }
  },

  applyResults(results) {
    const products = this.data.products || []
    const byId = {}
    products.forEach((p) => { byId[p.id] = p })
    const hits = []
    results.forEach((item, index) => {
      const match = /^SPU(\d+)_/i.exec(String(item.assetId || ''))
      const mappedId = item.spuId && String(item.spuId).indexOf('spu-') === 0
        ? String(item.spuId)
        : (match ? 'spu-f' + String(Number(match[1])).padStart(2, '0') : '')
      let product = mappedId ? byId[mappedId] : null
      if (!product) {
        const title = String(item.title || '')
        product = products.find((p) => p.title && (title.indexOf(p.title) >= 0 || p.title.indexOf(title) >= 0))
      }
      if (!product) return
      if (hits.some((h) => h.spuId === product.id)) return
      hits.push({
        key: item.assetId || ('hit-' + index),
        spuId: product.id,
        title: product.title,
        image: product.image,
        scoreText: Math.round(Number(item.score || 0) * 100) + '%',
        status: product.status,
        minPriceText: product.minPriceText,
      })
    })
    if (!hits.length) {
      this.setData({ stage: 'idle', error: '没有找到相似的在售灯具，请换一张图片试试' })
      return
    }
    this.setData({ hits, stage: 'done', error: '' })
  },

  goProduct(e) {
    wx.navigateTo({ url: '/pages/product/product?id=' + e.currentTarget.dataset.id })
  },
})
