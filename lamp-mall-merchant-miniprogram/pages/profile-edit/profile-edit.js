const api = require('../../utils/api')
const cloud = require('../../utils/cloud')

const firstChar = (name) => String(name || '店').charAt(0)

Page({
  data: {
    loading: true,
    name: '',
    initial: '店',
    avatarFile: '',
    avatarUrl: '',
    saving: false,
  },

  onLoad() {
    const cached = api.currentMerchant()
    if (cached) {
      const name = cached.profileName || cached.merchantName || ''
      this.setData({
        loading: false,
        name,
        initial: firstChar(name),
        avatarFile: cached.avatar || '',
        avatarUrl: cached.avatarUrl || '',
      })
    }
    this.load()
  },

  async load() {
    try {
      const fresh = await api.qualification()
      const name = fresh.profileName || fresh.shopName || fresh.brand || this.data.name || ''
      const avatarFile = fresh.avatar || this.data.avatarFile || ''
      this.setData({ loading: false, name, initial: firstChar(name), avatarFile })
      if (avatarFile) {
        const avatarUrl = await this.resolveAvatar(avatarFile)
        if (avatarUrl) this.setData({ avatarUrl })
      }
    } catch (e) {
      this.setData({ loading: false })
      wx.showToast({ title: e.message || '资料加载失败', icon: 'none' })
    }
  },

  async resolveAvatar(src) {
    if (!src) return ''
    if (/^https?:\/\//.test(src)) return src
    if (String(src).indexOf('cloud://') !== 0) return ''
    try {
      const instance = await cloud.init()
      const res = await instance.getTempFileURL({ fileList: [src] })
      const first = res.fileList && res.fileList[0]
      return (first && first.tempFileURL) || ''
    } catch (e) {
      return ''
    }
  },

  chooseAvatar() {
    const choose = wx.chooseMedia
      ? (opts) => wx.chooseMedia({ count: 1, mediaType: ['image'], sourceType: ['album', 'camera'], ...opts })
      : (opts) => wx.chooseImage({ count: 1, sourceType: ['album', 'camera'], ...opts })
    choose({
      success: (res) => {
        const file = wx.chooseMedia ? res.tempFiles && res.tempFiles[0] : null
        const path = wx.chooseMedia ? (file && file.tempFilePath) : (res.tempFilePaths && res.tempFilePaths[0])
        if (!path) return
        this.setData({ avatarFile: path, avatarUrl: path })
      },
    })
  },

  async save() {
    if (this.data.saving) return
    const avatar = this.data.avatarFile
    if (!avatar) {
      wx.showToast({ title: '请先选择头像', icon: 'none' })
      return
    }
    this.setData({ saving: true })
    try {
      let fileID = avatar
      if (fileID.indexOf('cloud://') !== 0 && !/^https?:\/\//.test(fileID)) {
        const instance = await cloud.init()
        const uploaded = await Promise.race([
          instance.uploadFile({
            cloudPath: 'merchant-avatars/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.jpg',
            filePath: fileID,
          }),
          new Promise((_, reject) => setTimeout(() => reject(new Error('头像上传超时，请重试')), 30000)),
        ])
        fileID = uploaded.fileID
      }
      const result = await api.updateProfile({ avatar: fileID || '' })
      const avatarUrl = await this.resolveAvatar(result.avatar || fileID || '')
      cloud.updateMerchantCache({
        avatar: result.avatar || fileID || '',
        avatarUrl,
      })
      wx.showToast({ title: '头像已保存', icon: 'success' })
      setTimeout(() => wx.navigateBack(), 600)
    } catch (e) {
      wx.showToast({ title: e.message || '保存失败', icon: 'none' })
    } finally {
      this.setData({ saving: false })
    }
  },
})
