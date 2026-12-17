import type { Merchant, Offer, Spu, User } from '../types'

export const friend3Merchants = [
  {
    "id": "m-f6",
    "brand": "台灯馆",
    "contactName": "林馆主",
    "contactPhone": "13900000016",
    "licenseNo": "91330106FRIEND30001",
    "licenseImage": "business-license",
    "categories": [
      "台灯"
    ],
    "status": "approved",
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z",
    "reviewNote": "朋友图库导入，资料齐全，准予入驻。",
    "history": [
      {
        "at": "2026-12-15T16:00:00.000Z",
        "action": "submit",
        "operator": "商家 · 林馆主",
        "note": "朋友图库导入"
      },
      {
        "at": "2026-12-15T16:00:00.000Z",
        "action": "approve",
        "operator": "平台审核员 · 周明",
        "note": "资料齐全，准予入驻。"
      }
    ]
  }
] as Merchant[]
export const friend3Users = [
  {
    "id": "u-f6",
    "name": "台灯馆",
    "phone": "13900000016",
    "role": "merchant",
    "merchantId": "m-f6"
  }
] as User[]
export const friend3Spus = [
  {
    "id": "spu-t01",
    "merchantId": "m-f6",
    "title": "现代简约台灯 01",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_001_1083124931196.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t01-sku-1",
        "spuId": "spu-t01",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 299
  },
  {
    "id": "spu-t02",
    "merchantId": "m-f6",
    "title": "现代简约台灯 02",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_002_991626521340.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t02-sku-1",
        "spuId": "spu-t02",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 299
  },
  {
    "id": "spu-t03",
    "merchantId": "m-f6",
    "title": "现代简约台灯 03",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_003_1013014981797.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t03-sku-1",
        "spuId": "spu-t03",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 299
  },
  {
    "id": "spu-t04",
    "merchantId": "m-f6",
    "title": "现代简约台灯 04",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_004_1065460724799.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t04-sku-1",
        "spuId": "spu-t04",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 299
  },
  {
    "id": "spu-t05",
    "merchantId": "m-f6",
    "title": "现代简约台灯 05",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_005_1070219711585.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t05-sku-1",
        "spuId": "spu-t05",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 299
  },
  {
    "id": "spu-t06",
    "merchantId": "m-f6",
    "title": "现代简约台灯 06",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_006_1103548617019.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t06-sku-1",
        "spuId": "spu-t06",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 299
  },
  {
    "id": "spu-t07",
    "merchantId": "m-f6",
    "title": "现代简约台灯 07",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_007_945731728123.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t07-sku-1",
        "spuId": "spu-t07",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 299
  },
  {
    "id": "spu-t08",
    "merchantId": "m-f6",
    "title": "现代简约台灯 08",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_008_653427546950.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t08-sku-1",
        "spuId": "spu-t08",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 299
  },
  {
    "id": "spu-t09",
    "merchantId": "m-f6",
    "title": "现代简约台灯 09",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_009_945721036443.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t09-sku-1",
        "spuId": "spu-t09",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 299
  },
  {
    "id": "spu-t10",
    "merchantId": "m-f6",
    "title": "现代简约台灯 10",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_010_1094512314962.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t10-sku-1",
        "spuId": "spu-t10",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 299
  },
  {
    "id": "spu-t11",
    "merchantId": "m-f6",
    "title": "现代简约台灯 11",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_011_1072425930539.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t11-sku-1",
        "spuId": "spu-t11",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 299
  },
  {
    "id": "spu-t12",
    "merchantId": "m-f6",
    "title": "现代简约台灯 12",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_012_1017761525622.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t12-sku-1",
        "spuId": "spu-t12",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 299
  },
  {
    "id": "spu-t13",
    "merchantId": "m-f6",
    "title": "现代简约台灯 13",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_013_1098212058004.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t13-sku-1",
        "spuId": "spu-t13",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 299
  },
  {
    "id": "spu-t14",
    "merchantId": "m-f6",
    "title": "现代简约台灯 14",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_014_1045493375610.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t14-sku-1",
        "spuId": "spu-t14",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 299
  },
  {
    "id": "spu-t15",
    "merchantId": "m-f6",
    "title": "现代简约台灯 15",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_015_996367344710.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t15-sku-1",
        "spuId": "spu-t15",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 299
  },
  {
    "id": "spu-t16",
    "merchantId": "m-f6",
    "title": "现代简约台灯 16",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_016_1078819673996.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t16-sku-1",
        "spuId": "spu-t16",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 299
  },
  {
    "id": "spu-t17",
    "merchantId": "m-f6",
    "title": "现代简约台灯 17",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_017_1053180391222.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t17-sku-1",
        "spuId": "spu-t17",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 299
  },
  {
    "id": "spu-t18",
    "merchantId": "m-f6",
    "title": "现代简约台灯 18",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_018_1094771129465.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t18-sku-1",
        "spuId": "spu-t18",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 299
  },
  {
    "id": "spu-t19",
    "merchantId": "m-f6",
    "title": "现代简约台灯 19",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_019_1076112212557.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t19-sku-1",
        "spuId": "spu-t19",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 299
  },
  {
    "id": "spu-t20",
    "merchantId": "m-f6",
    "title": "现代简约台灯 20",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_020_821101723733.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t20-sku-1",
        "spuId": "spu-t20",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 299
  },
  {
    "id": "spu-t21",
    "merchantId": "m-f6",
    "title": "现代简约台灯 21",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_021_1069863964708.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t21-sku-1",
        "spuId": "spu-t21",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 299
  },
  {
    "id": "spu-t22",
    "merchantId": "m-f6",
    "title": "现代简约台灯 22",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_022_996926322946.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t22-sku-1",
        "spuId": "spu-t22",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 299
  },
  {
    "id": "spu-t23",
    "merchantId": "m-f6",
    "title": "现代简约台灯 23",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_023_1053179235214.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t23-sku-1",
        "spuId": "spu-t23",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 299
  },
  {
    "id": "spu-t24",
    "merchantId": "m-f6",
    "title": "现代简约台灯 24",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_024_1079767721970.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t24-sku-1",
        "spuId": "spu-t24",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 299
  },
  {
    "id": "spu-t25",
    "merchantId": "m-f6",
    "title": "现代简约台灯 25",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_025_975794509816.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t25-sku-1",
        "spuId": "spu-t25",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 299
  },
  {
    "id": "spu-t26",
    "merchantId": "m-f6",
    "title": "现代简约台灯 26",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_026_1049983684632.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t26-sku-1",
        "spuId": "spu-t26",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 299
  },
  {
    "id": "spu-t27",
    "merchantId": "m-f6",
    "title": "现代简约台灯 27",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_027_953474398267.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t27-sku-1",
        "spuId": "spu-t27",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 299
  },
  {
    "id": "spu-t28",
    "merchantId": "m-f6",
    "title": "现代简约台灯 28",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_028_1069371682416.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t28-sku-1",
        "spuId": "spu-t28",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 299
  },
  {
    "id": "spu-t29",
    "merchantId": "m-f6",
    "title": "现代简约台灯 29",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_029_1090485634528.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t29-sku-1",
        "spuId": "spu-t29",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 299
  },
  {
    "id": "spu-t30",
    "merchantId": "m-f6",
    "title": "现代简约台灯 30",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_030_824954929098.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t30-sku-1",
        "spuId": "spu-t30",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 299
  },
  {
    "id": "spu-t31",
    "merchantId": "m-f6",
    "title": "现代简约台灯 31",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_031_1095420997591.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t31-sku-1",
        "spuId": "spu-t31",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 299
  },
  {
    "id": "spu-t32",
    "merchantId": "m-f6",
    "title": "现代简约台灯 32",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_032_1091233669790.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t32-sku-1",
        "spuId": "spu-t32",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 299
  },
  {
    "id": "spu-t33",
    "merchantId": "m-f6",
    "title": "现代简约台灯 33",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_033_1049092857522.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t33-sku-1",
        "spuId": "spu-t33",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 299
  },
  {
    "id": "spu-t34",
    "merchantId": "m-f6",
    "title": "现代简约台灯 34",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_034_798094617333.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t34-sku-1",
        "spuId": "spu-t34",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 299
  },
  {
    "id": "spu-t35",
    "merchantId": "m-f6",
    "title": "现代简约台灯 35",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_035_1069249674501.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t35-sku-1",
        "spuId": "spu-t35",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 299
  },
  {
    "id": "spu-t36",
    "merchantId": "m-f6",
    "title": "现代简约台灯 36",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_036_1053255761391.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t36-sku-1",
        "spuId": "spu-t36",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 299
  },
  {
    "id": "spu-t37",
    "merchantId": "m-f6",
    "title": "现代简约台灯 37",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_037_1054046190794.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t37-sku-1",
        "spuId": "spu-t37",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 299
  },
  {
    "id": "spu-t38",
    "merchantId": "m-f6",
    "title": "现代简约台灯 38",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_038_1016248843457.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t38-sku-1",
        "spuId": "spu-t38",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 299
  },
  {
    "id": "spu-t39",
    "merchantId": "m-f6",
    "title": "现代简约台灯 39",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_039_1092103293101.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t39-sku-1",
        "spuId": "spu-t39",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 299
  },
  {
    "id": "spu-t40",
    "merchantId": "m-f6",
    "title": "现代简约台灯 40",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_040_833692252309.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t40-sku-1",
        "spuId": "spu-t40",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 299
  },
  {
    "id": "spu-t41",
    "merchantId": "m-f6",
    "title": "现代简约台灯 41",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_041_1086803500282.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t41-sku-1",
        "spuId": "spu-t41",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 299
  },
  {
    "id": "spu-t42",
    "merchantId": "m-f6",
    "title": "现代简约台灯 42",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_042_794520643048.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t42-sku-1",
        "spuId": "spu-t42",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 299
  },
  {
    "id": "spu-t43",
    "merchantId": "m-f6",
    "title": "现代简约台灯 43",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_043_821738072111.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t43-sku-1",
        "spuId": "spu-t43",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 299
  },
  {
    "id": "spu-t44",
    "merchantId": "m-f6",
    "title": "现代简约台灯 44",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_044_1066200401592.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t44-sku-1",
        "spuId": "spu-t44",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 299
  },
  {
    "id": "spu-t45",
    "merchantId": "m-f6",
    "title": "现代简约台灯 45",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_045_1090200894320.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t45-sku-1",
        "spuId": "spu-t45",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 299
  },
  {
    "id": "spu-t46",
    "merchantId": "m-f6",
    "title": "现代简约台灯 46",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_046_690405012651.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t46-sku-1",
        "spuId": "spu-t46",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 299
  },
  {
    "id": "spu-t47",
    "merchantId": "m-f6",
    "title": "现代简约台灯 47",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_047_729087782889.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t47-sku-1",
        "spuId": "spu-t47",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 299
  },
  {
    "id": "spu-t48",
    "merchantId": "m-f6",
    "title": "现代简约台灯 48",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_048_1053802886045.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t48-sku-1",
        "spuId": "spu-t48",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 299
  },
  {
    "id": "spu-t49",
    "merchantId": "m-f6",
    "title": "现代简约台灯 49",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_049_1093945525598.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t49-sku-1",
        "spuId": "spu-t49",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 299
  },
  {
    "id": "spu-t50",
    "merchantId": "m-f6",
    "title": "现代简约台灯 50",
    "subtitle": "",
    "brand": "台灯馆",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/table_050_1064208746595.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间，适合卧室与书房。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-t50-sku-1",
        "spuId": "spu-t50",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 299
  },
  {
    "id": "spu-t51",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 51",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_001_1066878991386.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t51-sku-1",
        "spuId": "spu-t51",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 399
  },
  {
    "id": "spu-t52",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 52",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_002_546787642822.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t52-sku-1",
        "spuId": "spu-t52",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 399
  },
  {
    "id": "spu-t53",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 53",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_003_917198076898.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t53-sku-1",
        "spuId": "spu-t53",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 399
  },
  {
    "id": "spu-t54",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 54",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_004_990857653912.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t54-sku-1",
        "spuId": "spu-t54",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 399
  },
  {
    "id": "spu-t55",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 55",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_005_1057764683556.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t55-sku-1",
        "spuId": "spu-t55",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 399
  },
  {
    "id": "spu-t56",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 56",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_006_1098010429654.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t56-sku-1",
        "spuId": "spu-t56",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 399
  },
  {
    "id": "spu-t57",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 57",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_007_585002385716.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t57-sku-1",
        "spuId": "spu-t57",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 399
  },
  {
    "id": "spu-t58",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 58",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_008_1060433999595.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t58-sku-1",
        "spuId": "spu-t58",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 399
  },
  {
    "id": "spu-t59",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 59",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_009_576978034441.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t59-sku-1",
        "spuId": "spu-t59",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 399
  },
  {
    "id": "spu-t60",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 60",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_010_664497649615.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t60-sku-1",
        "spuId": "spu-t60",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 399
  },
  {
    "id": "spu-t61",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 61",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_011_625538358735.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t61-sku-1",
        "spuId": "spu-t61",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 399
  },
  {
    "id": "spu-t62",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 62",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_012_1030168673766.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t62-sku-1",
        "spuId": "spu-t62",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 399
  },
  {
    "id": "spu-t63",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 63",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_013_830083872654.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t63-sku-1",
        "spuId": "spu-t63",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 399
  },
  {
    "id": "spu-t64",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 64",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_014_984583071733.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t64-sku-1",
        "spuId": "spu-t64",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 399
  },
  {
    "id": "spu-t65",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 65",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_015_779167985099.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t65-sku-1",
        "spuId": "spu-t65",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 399
  },
  {
    "id": "spu-t66",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 66",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_016_1053608726270.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t66-sku-1",
        "spuId": "spu-t66",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 399
  },
  {
    "id": "spu-t67",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 67",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_017_675892752459.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t67-sku-1",
        "spuId": "spu-t67",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 399
  },
  {
    "id": "spu-t68",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 68",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_018_1087081472190.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t68-sku-1",
        "spuId": "spu-t68",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 399
  },
  {
    "id": "spu-t69",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 69",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_019_1066951240522.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t69-sku-1",
        "spuId": "spu-t69",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 399
  },
  {
    "id": "spu-t70",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 70",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_020_1032636996530.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t70-sku-1",
        "spuId": "spu-t70",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 399
  },
  {
    "id": "spu-t71",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 71",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_021_966584687784.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t71-sku-1",
        "spuId": "spu-t71",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 399
  },
  {
    "id": "spu-t72",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 72",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_022_1048173600848.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t72-sku-1",
        "spuId": "spu-t72",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 399
  },
  {
    "id": "spu-t73",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 73",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_023_1077910793965.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t73-sku-1",
        "spuId": "spu-t73",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 399
  },
  {
    "id": "spu-t74",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 74",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_024_1096263654462.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t74-sku-1",
        "spuId": "spu-t74",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 399
  },
  {
    "id": "spu-t75",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 75",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_025_1097043626219.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t75-sku-1",
        "spuId": "spu-t75",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 399
  },
  {
    "id": "spu-t76",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 76",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_026_991304633258.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t76-sku-1",
        "spuId": "spu-t76",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 399
  },
  {
    "id": "spu-t77",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 77",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_027_1089028493793.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t77-sku-1",
        "spuId": "spu-t77",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 399
  },
  {
    "id": "spu-t78",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 78",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_028_1103209608442.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t78-sku-1",
        "spuId": "spu-t78",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 399
  },
  {
    "id": "spu-t79",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 79",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_029_1078807989221.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t79-sku-1",
        "spuId": "spu-t79",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 399
  },
  {
    "id": "spu-t80",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 80",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_030_1053071708123.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t80-sku-1",
        "spuId": "spu-t80",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 399
  },
  {
    "id": "spu-t81",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 81",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_031_1095215392103.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t81-sku-1",
        "spuId": "spu-t81",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 399
  },
  {
    "id": "spu-t82",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 82",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_032_1086048125048.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t82-sku-1",
        "spuId": "spu-t82",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 399
  },
  {
    "id": "spu-t83",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 83",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_033_819553685471.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t83-sku-1",
        "spuId": "spu-t83",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 399
  },
  {
    "id": "spu-t84",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 84",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_034_1087231600378.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t84-sku-1",
        "spuId": "spu-t84",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 399
  },
  {
    "id": "spu-t85",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 85",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_035_743843927373.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t85-sku-1",
        "spuId": "spu-t85",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 399
  },
  {
    "id": "spu-t86",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 86",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_036_783241648048.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t86-sku-1",
        "spuId": "spu-t86",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 399
  },
  {
    "id": "spu-t87",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 87",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_037_651832504866.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t87-sku-1",
        "spuId": "spu-t87",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 399
  },
  {
    "id": "spu-t88",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 88",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_038_670241834521.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t88-sku-1",
        "spuId": "spu-t88",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 399
  },
  {
    "id": "spu-t89",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 89",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_039_710451830589.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t89-sku-1",
        "spuId": "spu-t89",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 399
  },
  {
    "id": "spu-t90",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 90",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_040_974837549074.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t90-sku-1",
        "spuId": "spu-t90",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 399
  },
  {
    "id": "spu-t91",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 91",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_041_1076979355361.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t91-sku-1",
        "spuId": "spu-t91",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 399
  },
  {
    "id": "spu-t92",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 92",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_042_1087100437735.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t92-sku-1",
        "spuId": "spu-t92",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 399
  },
  {
    "id": "spu-t93",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 93",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_043_1076026679778.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t93-sku-1",
        "spuId": "spu-t93",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 399
  },
  {
    "id": "spu-t94",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 94",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_044_985632095476.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t94-sku-1",
        "spuId": "spu-t94",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 399
  },
  {
    "id": "spu-t95",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 95",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_045_952931090090.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t95-sku-1",
        "spuId": "spu-t95",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 399
  },
  {
    "id": "spu-t96",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 96",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_046_803035062792.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t96-sku-1",
        "spuId": "spu-t96",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 10,
    "initialPrice": 399
  },
  {
    "id": "spu-t97",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 97",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_047_1078926768643.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t97-sku-1",
        "spuId": "spu-t97",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 11,
    "initialPrice": 399
  },
  {
    "id": "spu-t98",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 98",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_048_1088250492664.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t98-sku-1",
        "spuId": "spu-t98",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 12,
    "initialPrice": 399
  },
  {
    "id": "spu-t99",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 99",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_049_690034250142.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t99-sku-1",
        "spuId": "spu-t99",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 13,
    "initialPrice": 399
  },
  {
    "id": "spu-t100",
    "merchantId": "m-f2",
    "title": "现代简约壁灯 100",
    "subtitle": "",
    "brand": "壁灯馆",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products3/wall_050_1094783318663.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和，适合做局部照明与氛围补光。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-t100-sku-1",
        "spuId": "spu-t100",
        "label": "标准款 · 3000K",
        "spec": {
          "power": "12W",
          "color": "",
          "colorTemp": "3000K",
          "size": "标准",
          "material": "金属"
        }
      }
    ],
    "status": "on_sale",
    "reviewNote": "朋友图库导入，准予上架。",
    "createdAt": "2026-12-15T16:00:00.000Z",
    "updatedAt": "2026-12-15T16:00:00.000Z",
    "sales": 14,
    "initialPrice": 399
  }
] as Spu[]
export const friend3Offers = [
  {
    "id": "offer-spu-t01-1-1",
    "spuId": "spu-t01",
    "skuId": "spu-t01-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t02-1-1",
    "spuId": "spu-t02",
    "skuId": "spu-t02-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t03-1-1",
    "spuId": "spu-t03",
    "skuId": "spu-t03-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t04-1-1",
    "spuId": "spu-t04",
    "skuId": "spu-t04-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t05-1-1",
    "spuId": "spu-t05",
    "skuId": "spu-t05-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t06-1-1",
    "spuId": "spu-t06",
    "skuId": "spu-t06-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t07-1-1",
    "spuId": "spu-t07",
    "skuId": "spu-t07-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t08-1-1",
    "spuId": "spu-t08",
    "skuId": "spu-t08-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t09-1-1",
    "spuId": "spu-t09",
    "skuId": "spu-t09-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t10-1-1",
    "spuId": "spu-t10",
    "skuId": "spu-t10-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t11-1-1",
    "spuId": "spu-t11",
    "skuId": "spu-t11-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t12-1-1",
    "spuId": "spu-t12",
    "skuId": "spu-t12-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t13-1-1",
    "spuId": "spu-t13",
    "skuId": "spu-t13-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t14-1-1",
    "spuId": "spu-t14",
    "skuId": "spu-t14-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t15-1-1",
    "spuId": "spu-t15",
    "skuId": "spu-t15-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t16-1-1",
    "spuId": "spu-t16",
    "skuId": "spu-t16-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t17-1-1",
    "spuId": "spu-t17",
    "skuId": "spu-t17-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t18-1-1",
    "spuId": "spu-t18",
    "skuId": "spu-t18-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t19-1-1",
    "spuId": "spu-t19",
    "skuId": "spu-t19-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t20-1-1",
    "spuId": "spu-t20",
    "skuId": "spu-t20-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t21-1-1",
    "spuId": "spu-t21",
    "skuId": "spu-t21-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t22-1-1",
    "spuId": "spu-t22",
    "skuId": "spu-t22-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t23-1-1",
    "spuId": "spu-t23",
    "skuId": "spu-t23-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t24-1-1",
    "spuId": "spu-t24",
    "skuId": "spu-t24-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t25-1-1",
    "spuId": "spu-t25",
    "skuId": "spu-t25-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t26-1-1",
    "spuId": "spu-t26",
    "skuId": "spu-t26-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t27-1-1",
    "spuId": "spu-t27",
    "skuId": "spu-t27-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t28-1-1",
    "spuId": "spu-t28",
    "skuId": "spu-t28-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t29-1-1",
    "spuId": "spu-t29",
    "skuId": "spu-t29-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t30-1-1",
    "spuId": "spu-t30",
    "skuId": "spu-t30-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t31-1-1",
    "spuId": "spu-t31",
    "skuId": "spu-t31-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t32-1-1",
    "spuId": "spu-t32",
    "skuId": "spu-t32-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t33-1-1",
    "spuId": "spu-t33",
    "skuId": "spu-t33-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t34-1-1",
    "spuId": "spu-t34",
    "skuId": "spu-t34-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t35-1-1",
    "spuId": "spu-t35",
    "skuId": "spu-t35-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t36-1-1",
    "spuId": "spu-t36",
    "skuId": "spu-t36-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t37-1-1",
    "spuId": "spu-t37",
    "skuId": "spu-t37-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t38-1-1",
    "spuId": "spu-t38",
    "skuId": "spu-t38-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t39-1-1",
    "spuId": "spu-t39",
    "skuId": "spu-t39-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t40-1-1",
    "spuId": "spu-t40",
    "skuId": "spu-t40-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t41-1-1",
    "spuId": "spu-t41",
    "skuId": "spu-t41-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t42-1-1",
    "spuId": "spu-t42",
    "skuId": "spu-t42-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t43-1-1",
    "spuId": "spu-t43",
    "skuId": "spu-t43-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t44-1-1",
    "spuId": "spu-t44",
    "skuId": "spu-t44-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t45-1-1",
    "spuId": "spu-t45",
    "skuId": "spu-t45-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t46-1-1",
    "spuId": "spu-t46",
    "skuId": "spu-t46-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t47-1-1",
    "spuId": "spu-t47",
    "skuId": "spu-t47-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t48-1-1",
    "spuId": "spu-t48",
    "skuId": "spu-t48-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t49-1-1",
    "spuId": "spu-t49",
    "skuId": "spu-t49-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t50-1-1",
    "spuId": "spu-t50",
    "skuId": "spu-t50-sku-1",
    "merchantId": "m-f6",
    "price": 284,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t51-1-1",
    "spuId": "spu-t51",
    "skuId": "spu-t51-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t52-1-1",
    "spuId": "spu-t52",
    "skuId": "spu-t52-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t53-1-1",
    "spuId": "spu-t53",
    "skuId": "spu-t53-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t54-1-1",
    "spuId": "spu-t54",
    "skuId": "spu-t54-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t55-1-1",
    "spuId": "spu-t55",
    "skuId": "spu-t55-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t56-1-1",
    "spuId": "spu-t56",
    "skuId": "spu-t56-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t57-1-1",
    "spuId": "spu-t57",
    "skuId": "spu-t57-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t58-1-1",
    "spuId": "spu-t58",
    "skuId": "spu-t58-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t59-1-1",
    "spuId": "spu-t59",
    "skuId": "spu-t59-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t60-1-1",
    "spuId": "spu-t60",
    "skuId": "spu-t60-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t61-1-1",
    "spuId": "spu-t61",
    "skuId": "spu-t61-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t62-1-1",
    "spuId": "spu-t62",
    "skuId": "spu-t62-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t63-1-1",
    "spuId": "spu-t63",
    "skuId": "spu-t63-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t64-1-1",
    "spuId": "spu-t64",
    "skuId": "spu-t64-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t65-1-1",
    "spuId": "spu-t65",
    "skuId": "spu-t65-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t66-1-1",
    "spuId": "spu-t66",
    "skuId": "spu-t66-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t67-1-1",
    "spuId": "spu-t67",
    "skuId": "spu-t67-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t68-1-1",
    "spuId": "spu-t68",
    "skuId": "spu-t68-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t69-1-1",
    "spuId": "spu-t69",
    "skuId": "spu-t69-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t70-1-1",
    "spuId": "spu-t70",
    "skuId": "spu-t70-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t71-1-1",
    "spuId": "spu-t71",
    "skuId": "spu-t71-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t72-1-1",
    "spuId": "spu-t72",
    "skuId": "spu-t72-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t73-1-1",
    "spuId": "spu-t73",
    "skuId": "spu-t73-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t74-1-1",
    "spuId": "spu-t74",
    "skuId": "spu-t74-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t75-1-1",
    "spuId": "spu-t75",
    "skuId": "spu-t75-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t76-1-1",
    "spuId": "spu-t76",
    "skuId": "spu-t76-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t77-1-1",
    "spuId": "spu-t77",
    "skuId": "spu-t77-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t78-1-1",
    "spuId": "spu-t78",
    "skuId": "spu-t78-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t79-1-1",
    "spuId": "spu-t79",
    "skuId": "spu-t79-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t80-1-1",
    "spuId": "spu-t80",
    "skuId": "spu-t80-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t81-1-1",
    "spuId": "spu-t81",
    "skuId": "spu-t81-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t82-1-1",
    "spuId": "spu-t82",
    "skuId": "spu-t82-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t83-1-1",
    "spuId": "spu-t83",
    "skuId": "spu-t83-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t84-1-1",
    "spuId": "spu-t84",
    "skuId": "spu-t84-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t85-1-1",
    "spuId": "spu-t85",
    "skuId": "spu-t85-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t86-1-1",
    "spuId": "spu-t86",
    "skuId": "spu-t86-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t87-1-1",
    "spuId": "spu-t87",
    "skuId": "spu-t87-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t88-1-1",
    "spuId": "spu-t88",
    "skuId": "spu-t88-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t89-1-1",
    "spuId": "spu-t89",
    "skuId": "spu-t89-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t90-1-1",
    "spuId": "spu-t90",
    "skuId": "spu-t90-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t91-1-1",
    "spuId": "spu-t91",
    "skuId": "spu-t91-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t92-1-1",
    "spuId": "spu-t92",
    "skuId": "spu-t92-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t93-1-1",
    "spuId": "spu-t93",
    "skuId": "spu-t93-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t94-1-1",
    "spuId": "spu-t94",
    "skuId": "spu-t94-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t95-1-1",
    "spuId": "spu-t95",
    "skuId": "spu-t95-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t96-1-1",
    "spuId": "spu-t96",
    "skuId": "spu-t96-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t97-1-1",
    "spuId": "spu-t97",
    "skuId": "spu-t97-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t98-1-1",
    "spuId": "spu-t98",
    "skuId": "spu-t98-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t99-1-1",
    "spuId": "spu-t99",
    "skuId": "spu-t99-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  },
  {
    "id": "offer-spu-t100-1-1",
    "spuId": "spu-t100",
    "skuId": "spu-t100-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T16:00:00.000Z",
    "reviewedAt": "2026-12-15T16:00:00.000Z"
  }
] as Offer[]
