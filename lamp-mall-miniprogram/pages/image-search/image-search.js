const api = require('../../utils/api')
const navTitle = require('../../utils/nav-title')
const { featureFromPixels, compare } = require('../../utils/image-features')
const { localizeTitle } = require('../../utils/content-i18n')

const FRIEND_SEARCH_URL = 'http://10.138.33.104:8000/api/friend-search'
const FRIEND_IMAGE_BASE = 'http://10.138.33.104:8000'
const compressForSearch = (src) => new Promise((resolve) => {
  if (!wx.compressImage) return resolve(src)
  wx.compressImage({ src, quality: 55, compressedWidth: 320, success: (res) => resolve(res.tempFilePath || src), fail: () => resolve(src) })
})

Page({
  data: {
    preview: '',
    stage: 'idle',
    hits: [],
    error: '',
    lang: 'zh',
    samples: [
      { label: '锥形吊灯', labelEn: 'Cone pendant', path: '/assets/products/pendant-cone.jpg' },
      { label: '蘑菇台灯', labelEn: 'Mushroom table lamp', path: '/assets/products/table-mushroom.jpg' },
      { label: '弧形落地灯', labelEn: 'Arc floor lamp', path: '/assets/products/floor-arc.jpg' },
    ],
  },

  onLoad() {
    this.setData({ lang: wx.getStorageSync('lumina.lang') || 'zh' })
  },

  chooseImage() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      sizeType: ['compressed'],
      success: (res) => {
        const file = res.tempFiles && res.tempFiles[0]
        if (file) this.start(file.tempFilePath)
      },
    })
  },

  useSample(e) {
    this.start(e.currentTarget.dataset.path)
  },

  start(path) {
    this.setData({ preview: path, stage: 'searching', hits: [], error: '' })
    this.searchWithFriend(path).catch((err) => {
      const message = (err && err.message) || (this.data.lang === 'en' ? 'Image search service is unavailable. Check the network and try again.' : '图搜服务不可用，请检查网络后重试')
      this.setData({ stage: 'idle', error: message })
      wx.showToast({ title: message, icon: 'none' })
    })
  },

  async searchWithFriend(path) {
    const smallPath = await compressForSearch(path)
    return new Promise((resolve, reject) => {
      wx.getFileSystemManager().readFile({
        filePath: smallPath,
        encoding: 'base64',
        success: (file) => {
          wx.request({
            url: FRIEND_SEARCH_URL,
            method: 'POST',
            header: { 'content-type': 'application/json' },
            data: { imageBase64: file.data || '' },
            success: async (res) => {
              try {
                const payload = res.data || {}
                if (payload.code !== 200 || !payload.data) throw new Error(payload.message || '搜图服务返回异常')
                const candidates = (payload.data.results || []).map((item, index) => {
                  const match = /^SPU(\d+)_/i.exec(String(item.assetId || ''))
                  const mappedId = item.spuId && String(item.spuId).indexOf('spu-') === 0
                    ? String(item.spuId)
                    : (match ? 'spu-f' + String(Number(match[1])).padStart(2, '0') : '')
                  return {
                    key: item.assetId || ('image-' + index),
                    spuId: mappedId,
                    score: item.score,
                    scoreText: Math.round(Number(item.score || 0) * 100) + '%',
                    image: item.mallImage || (item.mainImage && item.mainImage.indexOf('/') === 0 ? FRIEND_IMAGE_BASE + item.mainImage : item.mainImage),
                    title: item.title,
                  }
                }).filter((item) => item.spuId)
                const hits = []
                for (const item of candidates) {
                  if (hits.length >= 8) break
                  let product = null
                  try {
                    product = await api.getProduct(item.spuId)
                  } catch (e) {
                    product = null
                  }
                  if (!product) continue
                  hits.push({
                    key: item.key,
                    spuId: item.spuId,
                    title: product.title || item.title,
                    image: (product.images && product.images[0]) || item.image,
                    score: item.score,
                    scoreText: item.scoreText,
                    reason: this.data.lang === 'en' ? 'AI visual similarity' : 'AI 视觉相似度',
                    external: false,
                    skuCount: (product.skus || []).length,
                  })
                }
                if (!hits.length) {
                  this.setData({ stage: 'idle', error: this.data.lang === 'en' ? 'No similar on-sale lamps found. Try another photo.' : '没有找到相似的在售灯具，请换一张图片试试' })
                  resolve([])
                  return
                }
                this.setData({ hits, stage: 'done', error: '' })
                resolve(hits)
              } catch (err) {
                this.setData({ stage: 'idle', error: err.message || '搜图失败' })
                reject(err)
              }
            },
            fail: (err) => {
              this.setData({ stage: 'idle', error: (err && err.errMsg) || '搜图服务不可用' })
              reject(err)
            },
          })
        },
        fail: (err) => reject(err),
      })
    })
  },

  extract(path) {
    return new Promise((resolve, reject) => {
      wx.createSelectorQuery()
        .select('#featureCanvas')
        .fields({ node: true, size: true })
        .exec((res) => {
          if (!res || !res[0] || !res[0].node) {
            reject(new Error(this.data.lang === 'en' ? 'Local image analysis is not supported here.' : '当前环境不支持本地图片分析'))
            return
          }
          const canvas = res[0].node
          canvas.width = 48
          canvas.height = 48
          const ctx = canvas.getContext('2d')
          const img = canvas.createImage()
          img.onload = () => {
            try {
              ctx.drawImage(img, 0, 0, 48, 48)
              const data = ctx.getImageData(0, 0, 48, 48).data
              resolve(featureFromPixels(data))
            } catch (e) {
              reject(new Error(this.data.lang === 'en' ? 'Could not read the image. Try another one.' : '图片读取失败，请换一张'))
            }
          }
          img.onerror = () => reject(new Error(this.data.lang === 'en' ? 'Could not decode the image. Try another one.' : '图片解码失败，请换一张'))
          img.src = path
        })
    })
  },

  onShow() {
    navTitle.apply(wx.getStorageSync('lumina.lang') || 'zh')
    const lang = wx.getStorageSync('lumina.lang') || 'zh'
    if (lang === this.data.lang) return
    this.setData({ lang }, () => {
      if (this.lastQuery && this.data.stage === 'done') this.search(this.lastQuery)
    })
  },

  async search(query) {
    this.lastQuery = query
    try {
      const candidates = await api.getImageCandidates()
      const scored = (candidates || [])
        .map((c) => {
          const result = compare(query, c.feature)
          return Object.assign({}, c, result)
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, 5)

      const raw = scored.map((s) => s.score)
      const min = Math.min.apply(null, raw)
      const max = Math.max.apply(null, raw)
      const hits = scored.map((h) => {
        const score = max > min ? 0.45 + (0.55 * (h.score - min)) / (max - min) : 0.6
        return Object.assign({}, h, {
          score: score,
          scoreText: Math.round(score * 100) + '%',
          title: localizeTitle(h.title, this.data.lang),
          reason: this.data.lang === 'en' ? 'Visual match by color and outline' : '按颜色与轮廓匹配的相似款',
        })
      })
      this.setData({ hits, stage: 'done' })
    } catch (e) {
      const fallback = this.data.lang === 'en' ? 'Search failed. Please try again.' : '检索失败'
      this.setData({ stage: 'idle', error: e.message || fallback })
      wx.showToast({ title: e.message || fallback, icon: 'none' })
    }
  },

  reset() {
    this.setData({ preview: '', stage: 'idle', hits: [], error: '' })
  },

  goSearch() {
    wx.navigateTo({ url: '/pages/search/search' })
  },

  goProduct(e) {
    const id = e.currentTarget.dataset.id
    if (!id) {
      wx.showToast({ title: this.data.lang === 'en' ? 'Reference image, not a mall product' : '这是参考图库图片，未关联商城商品', icon: 'none' })
      return
    }
    wx.navigateTo({ url: '/pages/product/product?id=' + id })
  },
})
