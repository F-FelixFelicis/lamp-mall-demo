const api = require('../../utils/api')
const cloud = require('../../utils/cloud')

Page({
  data: {
    merchant: null,
    needLogin: false,
  },

  onShow() {
    const cached = api.currentMerchant()
    if (!cached) {
      this.setData({ merchant: null, needLogin: true })
      return
    }
    const name = cached.profileName || cached.merchantName || '店'
    this.setData({
      merchant: Object.assign({}, cached, { avatarText: name.charAt(0), avatarUrl: cached.avatarUrl || '' }),
      needLogin: false,
    })
    api
      .qualification()
      .then(async (fresh) => {
        const displayName = fresh.profileName || fresh.shopName || fresh.brand || name
        const cachedAvatar = cached.avatar && (cached.avatar.indexOf('cloud://') === 0 || /^https?:\/\//.test(cached.avatar)) ? cached.avatar : ''
        const avatar = fresh.avatar || cachedAvatar
        const avatarUrl = await this.resolveAvatar(avatar)
        const merchant = Object.assign({}, cached, {
          merchantName: displayName,
          profileName: fresh.profileName || '',
          brand: fresh.brand || cached.brand,
          contactName: fresh.legalPerson || fresh.contactName || cached.contactName,
          status: fresh.status || cached.status,
          avatar,
          avatarUrl,
          avatarText: displayName.charAt(0),
        })
        cloud.updateMerchantCache({
          merchantName: merchant.merchantName,
          profileName: merchant.profileName,
          brand: merchant.brand,
          contactName: merchant.contactName,
          status: merchant.status,
          avatar: merchant.avatar,
          avatarUrl: merchant.avatarUrl,
        })
        this.setData({ merchant })
      })
      .catch(() => {})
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

  goProfile() {
    wx.navigateTo({ url: '/pages/profile-edit/profile-edit' })
  },

  goLogin() {
    wx.navigateTo({ url: '/pages/login/login' })
  },

  goNotifications() {
    wx.navigateTo({ url: '/pages/notifications/notifications' })
  },

  goReviews() {
    wx.navigateTo({ url: '/pages/reviews/reviews' })
  },

  goOffers() {
    wx.navigateTo({ url: '/pages/offers/offers' })
  },

  goQualification() {
    wx.navigateTo({ url: '/pages/qualification/qualification' })
  },

  goProducts() {
    wx.switchTab({ url: '/pages/products/products' })
  },

  goOrders() {
    wx.switchTab({ url: '/pages/orders/orders' })
  },

  logout() {
    wx.showModal({
      title: '退出商家工作台？',
      content: '退出后需要重新用商家手机号登录。',
      success: (res) => {
        if (!res.confirm) return
        api.logout().then(() => {
          this.setData({ merchant: null, needLogin: true })
          wx.showToast({ title: '已退出登录', icon: 'none' })
          setTimeout(() => wx.navigateTo({ url: '/pages/login/login' }), 400)
        })
      },
    })
  },
})
