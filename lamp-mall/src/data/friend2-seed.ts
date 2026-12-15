import type { Merchant, Offer, Spu, User } from '../types'

export const friend2Merchants = [
  {
    "id": "m-f4",
    "brand": "吸顶灯馆",
    "contactName": "许馆主",
    "contactPhone": "13900000014",
    "licenseNo": "91330106FRIEND20001",
    "licenseImage": "business-license",
    "categories": [
      "吸顶灯"
    ],
    "status": "approved",
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z",
    "reviewNote": "朋友图库导入，资料齐全，准予入驻。",
    "history": [
      {
        "at": "2026-12-15T15:00:00.000Z",
        "action": "submit",
        "operator": "商家 · 许馆主",
        "note": "朋友图库导入"
      },
      {
        "at": "2026-12-15T15:00:00.000Z",
        "action": "approve",
        "operator": "平台审核员 · 周明",
        "note": "资料齐全，准予入驻。"
      }
    ]
  },
  {
    "id": "m-f5",
    "brand": "射灯馆",
    "contactName": "赵馆主",
    "contactPhone": "13900000015",
    "licenseNo": "91330106FRIEND20002",
    "licenseImage": "business-license",
    "categories": [
      "射灯"
    ],
    "status": "approved",
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z",
    "reviewNote": "朋友图库导入，资料齐全，准予入驻。",
    "history": [
      {
        "at": "2026-12-15T15:00:00.000Z",
        "action": "submit",
        "operator": "商家 · 赵馆主",
        "note": "朋友图库导入"
      },
      {
        "at": "2026-12-15T15:00:00.000Z",
        "action": "approve",
        "operator": "平台审核员 · 周明",
        "note": "资料齐全，准予入驻。"
      }
    ]
  }
] as Merchant[]
export const friend2Users = [
  {
    "id": "u-f4",
    "name": "吸顶灯馆",
    "phone": "13900000014",
    "role": "merchant",
    "merchantId": "m-f4"
  },
  {
    "id": "u-f5",
    "name": "射灯馆",
    "phone": "13900000015",
    "role": "merchant",
    "merchantId": "m-f5"
  }
] as User[]
export const friend2Spus = [
  {
    "id": "spu-n01",
    "merchantId": "m-f5",
    "title": "无边框led射灯防眩嵌入式75mm开孔乳胶漆同色家用客厅弧面COB筒灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "spot",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/spot_042_1002388537017.jpg"
    ],
    "description": "适合客厅、走廊和重点照明区域。光线集中、层次清晰。",
    "features": [
      "重点照明",
      "适合洗墙与走廊",
      "光线集中清晰"
    ],
    "skus": [
      {
        "id": "spu-n01-sku-1",
        "spuId": "spu-n01",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 8,
    "initialPrice": 199
  },
  {
    "id": "spu-n02",
    "merchantId": "m-f5",
    "title": "已接入米家APP智能无边框嵌入式led射灯小山丘家用可可蛋奶筒灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "spot",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/spot_044_1003539522930.jpg"
    ],
    "description": "适合客厅、走廊和重点照明区域。光线集中、层次清晰。",
    "features": [
      "重点照明",
      "适合洗墙与走廊",
      "光线集中清晰"
    ],
    "skus": [
      {
        "id": "spu-n02-sku-1",
        "spuId": "spu-n02",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 9,
    "initialPrice": 199
  },
  {
    "id": "spu-n03",
    "merchantId": "m-f4",
    "title": "2026新款大气客厅灯现代简约风全屋吸顶灯主卧室餐厅中山灯具大全",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "ceiling",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/ceiling_047_1015463252672.jpg"
    ],
    "description": "适合卧室、书房和过道使用。灯体轻薄贴顶，照明均匀，适合日常家居照明。",
    "features": [
      "轻薄贴顶",
      "照明均匀",
      "适合卧室与书房"
    ],
    "skus": [
      {
        "id": "spu-n03-sku-1",
        "spuId": "spu-n03",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 10,
    "initialPrice": 699
  },
  {
    "id": "spu-n04",
    "merchantId": "m-f3",
    "title": "RGBW户外庭院插地氛围灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "strip",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/mood_041_1039408732036.jpg"
    ],
    "description": "适合客厅、卧室和背景墙使用。光线柔和，适合做间接照明和氛围补充。",
    "features": [
      "柔和氛围光",
      "适合背景补光",
      "家居空间搭配"
    ],
    "skus": [
      {
        "id": "spu-n04-sku-1",
        "spuId": "spu-n04",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 11,
    "initialPrice": 299
  },
  {
    "id": "spu-n05",
    "merchantId": "m-f1",
    "title": "侘寂风饭厅吊灯卧室设计师客厅日式南瓜复古蚕丝民宿新中式书灯具",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "pendant",
    "space": "餐厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/chandelier_041_1040349964912.jpg"
    ],
    "description": "适合餐厅、客厅与岛台使用。灯体线条简洁，下照光线柔和，为用餐和休息空间营造舒适氛围。",
    "features": [
      "简约灯体设计",
      "柔和下照光线",
      "适配餐厅与客厅"
    ],
    "skus": [
      {
        "id": "spu-n05-sku-1",
        "spuId": "spu-n05",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 12,
    "initialPrice": 699
  },
  {
    "id": "spu-n06",
    "merchantId": "m-f1",
    "title": "日式侘寂风简约卧室灯设计师名宿餐厅吊灯北欧艺术蚕丝茶室灯具",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "pendant",
    "space": "餐厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/chandelier_015_1040349964999.jpg"
    ],
    "description": "适合餐厅、客厅与岛台使用。灯体线条简洁，下照光线柔和，为用餐和休息空间营造舒适氛围。",
    "features": [
      "简约灯体设计",
      "柔和下照光线",
      "适配餐厅与客厅"
    ],
    "skus": [
      {
        "id": "spu-n06-sku-1",
        "spuId": "spu-n06",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 8,
    "initialPrice": 699
  },
  {
    "id": "spu-n07",
    "merchantId": "m-f3",
    "title": "电竞酒店K歌幻彩氛围灯带",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "strip",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/mood_045_1044296110832.jpg"
    ],
    "description": "适合客厅、卧室和背景墙使用。光线柔和，适合做间接照明和氛围补充。",
    "features": [
      "柔和氛围光",
      "适合背景补光",
      "家居空间搭配"
    ],
    "skus": [
      {
        "id": "spu-n07-sku-1",
        "spuId": "spu-n07",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 9,
    "initialPrice": 299
  },
  {
    "id": "spu-n08",
    "merchantId": "m-f4",
    "title": "跨境轻奢led吸顶灯卧室书房灯现代简约浪漫温馨主卧房间圆形灯具",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "ceiling",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/ceiling_008_1048874227186.jpg"
    ],
    "description": "适合卧室、书房和过道使用。灯体轻薄贴顶，照明均匀，适合日常家居照明。",
    "features": [
      "轻薄贴顶",
      "照明均匀",
      "适合卧室与书房"
    ],
    "skus": [
      {
        "id": "spu-n08-sku-1",
        "spuId": "spu-n08",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 10,
    "initialPrice": 699
  },
  {
    "id": "spu-n09",
    "merchantId": "m-f3",
    "title": "蘑菇灯装饰台灯床头轻奢高级感氛围灯卧室小夜灯创意酒吧桌灯拍摄",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/mood_021_1052111616771.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-n09-sku-1",
        "spuId": "spu-n09",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 11,
    "initialPrice": 129
  },
  {
    "id": "spu-n10",
    "merchantId": "m-f3",
    "title": "ins北欧卧室氛围床头灯居家客厅智能语音感应落地灯USB遥控暖光",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "floor",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/floor_002_1052788172224.jpg"
    ],
    "description": "适合客厅沙发旁和阅读角使用。灯体线条简洁，照明范围舒适。",
    "features": [
      "适合客厅与阅读角",
      "舒适照明范围",
      "简约家居风格"
    ],
    "skus": [
      {
        "id": "spu-n10-sku-1",
        "spuId": "spu-n10",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 12,
    "initialPrice": 899
  },
  {
    "id": "spu-n11",
    "merchantId": "m-f1",
    "title": "2026款法式中古风客厅吊灯大厅胡桃木色主灯复古奶油全光谱餐厅灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "pendant",
    "space": "餐厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/chandelier_046_1054261668470.jpg"
    ],
    "description": "适合餐厅、客厅与岛台使用。灯体线条简洁，下照光线柔和，为用餐和休息空间营造舒适氛围。",
    "features": [
      "简约灯体设计",
      "柔和下照光线",
      "适配餐厅与客厅"
    ],
    "skus": [
      {
        "id": "spu-n11-sku-1",
        "spuId": "spu-n11",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 8,
    "initialPrice": 699
  },
  {
    "id": "spu-n12",
    "merchantId": "m-f4",
    "title": "普瑞光源中古风大厅客厅吸顶灯现代简约餐厅风扇书房卧室灯具套装",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "ceiling",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/ceiling_036_1054521160319.jpg"
    ],
    "description": "适合卧室、书房和过道使用。灯体轻薄贴顶，照明均匀，适合日常家居照明。",
    "features": [
      "轻薄贴顶",
      "照明均匀",
      "适合卧室与书房"
    ],
    "skus": [
      {
        "id": "spu-n12-sku-1",
        "spuId": "spu-n12",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 9,
    "initialPrice": 699
  },
  {
    "id": "spu-n13",
    "merchantId": "m-f3",
    "title": "铝飞碟USB充电氛围台灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "strip",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/mood_020_1055741730179.jpg"
    ],
    "description": "适合客厅、卧室和背景墙使用。光线柔和，适合做间接照明和氛围补充。",
    "features": [
      "柔和氛围光",
      "适合背景补光",
      "家居空间搭配"
    ],
    "skus": [
      {
        "id": "spu-n13-sku-1",
        "spuId": "spu-n13",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 10,
    "initialPrice": 299
  },
  {
    "id": "spu-n14",
    "merchantId": "m-f1",
    "title": "意式轻奢床头吊灯天然云石小吊灯新款高端奢石玄关过道装饰吊线灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "pendant",
    "space": "餐厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/chandelier_033_1066891992498.jpg"
    ],
    "description": "适合餐厅、客厅与岛台使用。灯体线条简洁，下照光线柔和，为用餐和休息空间营造舒适氛围。",
    "features": [
      "简约灯体设计",
      "柔和下照光线",
      "适配餐厅与客厅"
    ],
    "skus": [
      {
        "id": "spu-n14-sku-1",
        "spuId": "spu-n14",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 11,
    "initialPrice": 699
  },
  {
    "id": "spu-n15",
    "merchantId": "m-f1",
    "title": "复古胡桃木色玻璃小吊灯餐厅吧台床头简约轻奢中古风卧室床头壁灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "pendant",
    "space": "餐厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/chandelier_006_1074999388383.jpg"
    ],
    "description": "适合餐厅、客厅与岛台使用。灯体线条简洁，下照光线柔和，为用餐和休息空间营造舒适氛围。",
    "features": [
      "简约灯体设计",
      "柔和下照光线",
      "适配餐厅与客厅"
    ],
    "skus": [
      {
        "id": "spu-n15-sku-1",
        "spuId": "spu-n15",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 12,
    "initialPrice": 699
  },
  {
    "id": "spu-n16",
    "merchantId": "m-f5",
    "title": "高端护眼led射灯小山丘嵌入式家用深杯防眩可可蛋奶窄边框COB射灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "spot",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/spot_015_1082802278030.jpg"
    ],
    "description": "适合客厅、走廊和重点照明区域。光线集中、层次清晰。",
    "features": [
      "重点照明",
      "适合洗墙与走廊",
      "光线集中清晰"
    ],
    "skus": [
      {
        "id": "spu-n16-sku-1",
        "spuId": "spu-n16",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 8,
    "initialPrice": 199
  },
  {
    "id": "spu-n17",
    "merchantId": "m-f3",
    "title": "落地氛围灯草裙客厅落地灯简约落地阅读灯奶油风网红ins立式台灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "floor",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/floor_042_1085820183752.jpg"
    ],
    "description": "适合客厅沙发旁和阅读角使用。灯体线条简洁，照明范围舒适。",
    "features": [
      "适合客厅与阅读角",
      "舒适照明范围",
      "简约家居风格"
    ],
    "skus": [
      {
        "id": "spu-n17-sku-1",
        "spuId": "spu-n17",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 9,
    "initialPrice": 899
  },
  {
    "id": "spu-n18",
    "merchantId": "m-f3",
    "title": "女神雕塑摆落地灯酒店大堂售楼处样板间橱窗柜工作室抽象艺术摆件",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "floor",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/floor_001_1086367217052.jpg"
    ],
    "description": "适合客厅沙发旁和阅读角使用。灯体线条简洁，照明范围舒适。",
    "features": [
      "适合客厅与阅读角",
      "舒适照明范围",
      "简约家居风格"
    ],
    "skus": [
      {
        "id": "spu-n18-sku-1",
        "spuId": "spu-n18",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 10,
    "initialPrice": 899
  },
  {
    "id": "spu-n19",
    "merchantId": "m-f4",
    "title": "led吸顶灯超薄卧室灯现代简约阳台房间灯卫生间圆形房间护眼主灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "ceiling",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/ceiling_050_1086974678655.jpg"
    ],
    "description": "适合卧室、书房和过道使用。灯体轻薄贴顶，照明均匀，适合日常家居照明。",
    "features": [
      "轻薄贴顶",
      "照明均匀",
      "适合卧室与书房"
    ],
    "skus": [
      {
        "id": "spu-n19-sku-1",
        "spuId": "spu-n19",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 11,
    "initialPrice": 699
  },
  {
    "id": "spu-n20",
    "merchantId": "m-f3",
    "title": "厂家爆款卧室床头柜灯多巴胺高级复古床头台灯室内装饰氛围灯跨境",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/table_039_1092103293101.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-n20-sku-1",
        "spuId": "spu-n20",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 12,
    "initialPrice": 299
  },
  {
    "id": "spu-n21",
    "merchantId": "m-f3",
    "title": "抽象人形树脂雕塑落地灯 客厅售楼处楼梯装饰艺术个性大摆件",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "floor",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/floor_040_1093674008661.jpg"
    ],
    "description": "适合客厅沙发旁和阅读角使用。灯体线条简洁，照明范围舒适。",
    "features": [
      "适合客厅与阅读角",
      "舒适照明范围",
      "简约家居风格"
    ],
    "skus": [
      {
        "id": "spu-n21-sku-1",
        "spuId": "spu-n21",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 8,
    "initialPrice": 899
  },
  {
    "id": "spu-n22",
    "merchantId": "m-f1",
    "title": "法式中古风贝壳小吊灯轻奢复古高级感卧室床头吊灯过道走廊氛围灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "pendant",
    "space": "餐厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/chandelier_038_1096283572446.jpg"
    ],
    "description": "适合餐厅、客厅与岛台使用。灯体线条简洁，下照光线柔和，为用餐和休息空间营造舒适氛围。",
    "features": [
      "简约灯体设计",
      "柔和下照光线",
      "适配餐厅与客厅"
    ],
    "skus": [
      {
        "id": "spu-n22-sku-1",
        "spuId": "spu-n22",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 9,
    "initialPrice": 699
  },
  {
    "id": "spu-n23",
    "merchantId": "m-f4",
    "title": "中山灯具全光谱护眼客厅吸顶灯现代简约大气书房卧室灯具全屋套装",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "ceiling",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/ceiling_038_1096703463776.jpg"
    ],
    "description": "适合卧室、书房和过道使用。灯体轻薄贴顶，照明均匀，适合日常家居照明。",
    "features": [
      "轻薄贴顶",
      "照明均匀",
      "适合卧室与书房"
    ],
    "skus": [
      {
        "id": "spu-n23-sku-1",
        "spuId": "spu-n23",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 10,
    "initialPrice": 699
  },
  {
    "id": "spu-n24",
    "merchantId": "m-f4",
    "title": "南瓜云朵全光谱吸顶灯奶油风卧室灯简约吊灯卧室吸顶灯中山灯具",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "ceiling",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/ceiling_034_1097667452331.jpg"
    ],
    "description": "适合卧室、书房和过道使用。灯体轻薄贴顶，照明均匀，适合日常家居照明。",
    "features": [
      "轻薄贴顶",
      "照明均匀",
      "适合卧室与书房"
    ],
    "skus": [
      {
        "id": "spu-n24-sku-1",
        "spuId": "spu-n24",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 11,
    "initialPrice": 699
  },
  {
    "id": "spu-n25",
    "merchantId": "m-f5",
    "title": "无边框射灯嵌入式防眩小山丘可可蛋奶春雨乳胶漆同色隐形led筒灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "spot",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/spot_005_565284764261.jpg"
    ],
    "description": "适合客厅、走廊和重点照明区域。光线集中、层次清晰。",
    "features": [
      "重点照明",
      "适合洗墙与走廊",
      "光线集中清晰"
    ],
    "skus": [
      {
        "id": "spu-n25-sku-1",
        "spuId": "spu-n25",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 12,
    "initialPrice": 199
  },
  {
    "id": "spu-n26",
    "merchantId": "m-f2",
    "title": "北欧卧室壁灯床头灯客厅过道阳台中古风实木简约现代酒店灯具批发",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/wall_037_651832504866.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-n26-sku-1",
        "spuId": "spu-n26",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 8,
    "initialPrice": 399
  },
  {
    "id": "spu-n27",
    "merchantId": "m-f5",
    "title": "宝阁无边框筒灯 可可蛋奶春雨乳胶漆同色防眩嵌入式小山丘led射灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "spot",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/spot_021_658770961431.jpg"
    ],
    "description": "适合客厅、走廊和重点照明区域。光线集中、层次清晰。",
    "features": [
      "重点照明",
      "适合洗墙与走廊",
      "光线集中清晰"
    ],
    "skus": [
      {
        "id": "spu-n27-sku-1",
        "spuId": "spu-n27",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 9,
    "initialPrice": 199
  },
  {
    "id": "spu-n28",
    "merchantId": "m-f4",
    "title": "超薄led吸顶灯简约房间灯客厅过道书房现代防虫阳台灯北欧卧室灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "ceiling",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/ceiling_024_669855900701.jpg"
    ],
    "description": "适合卧室、书房和过道使用。灯体轻薄贴顶，照明均匀，适合日常家居照明。",
    "features": [
      "轻薄贴顶",
      "照明均匀",
      "适合卧室与书房"
    ],
    "skus": [
      {
        "id": "spu-n28-sku-1",
        "spuId": "spu-n28",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 10,
    "initialPrice": 699
  },
  {
    "id": "spu-n29",
    "merchantId": "m-f3",
    "title": "落地灯现代简约卧室立式落地台灯氛围ins风客厅沙发旁落地灯 138L",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "floor",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/floor_024_708922823647.jpg"
    ],
    "description": "适合客厅沙发旁和阅读角使用。灯体线条简洁，照明范围舒适。",
    "features": [
      "适合客厅与阅读角",
      "舒适照明范围",
      "简约家居风格"
    ],
    "skus": [
      {
        "id": "spu-n29-sku-1",
        "spuId": "spu-n29",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 11,
    "initialPrice": 899
  },
  {
    "id": "spu-n30",
    "merchantId": "m-f1",
    "title": "餐厅吊灯现代简约饭厅餐桌灯吧台网红卧室吊灯2026年新款中山灯具",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "pendant",
    "space": "餐厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/chandelier_003_711864110033.jpg"
    ],
    "description": "适合餐厅、客厅与岛台使用。灯体线条简洁，下照光线柔和，为用餐和休息空间营造舒适氛围。",
    "features": [
      "简约灯体设计",
      "柔和下照光线",
      "适配餐厅与客厅"
    ],
    "skus": [
      {
        "id": "spu-n30-sku-1",
        "spuId": "spu-n30",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 12,
    "initialPrice": 699
  },
  {
    "id": "spu-n31",
    "merchantId": "m-f5",
    "title": "led明装可调角度射灯深藏防眩光免开孔家用COB小山丘明装防眩筒灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "spot",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/spot_012_725419426329.jpg"
    ],
    "description": "适合客厅、走廊和重点照明区域。光线集中、层次清晰。",
    "features": [
      "重点照明",
      "适合洗墙与走廊",
      "光线集中清晰"
    ],
    "skus": [
      {
        "id": "spu-n31-sku-1",
        "spuId": "spu-n31",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 8,
    "initialPrice": 199
  },
  {
    "id": "spu-n32",
    "merchantId": "m-f3",
    "title": "跨境水晶小台灯床头灯充电小夜灯氛围灯卧室美式轻奢装饰酒吧台灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/night_019_729535770972.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-n32-sku-1",
        "spuId": "spu-n32",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 9,
    "initialPrice": 129
  },
  {
    "id": "spu-n33",
    "merchantId": "m-f3",
    "title": "北欧少女床头USB调光氛围灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "strip",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/mood_022_730141251450.jpg"
    ],
    "description": "适合客厅、卧室和背景墙使用。光线柔和，适合做间接照明和氛围补充。",
    "features": [
      "柔和氛围光",
      "适合背景补光",
      "家居空间搭配"
    ],
    "skus": [
      {
        "id": "spu-n33-sku-1",
        "spuId": "spu-n33",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 10,
    "initialPrice": 299
  },
  {
    "id": "spu-n34",
    "merchantId": "m-f5",
    "title": "全光谱防眩led射灯嵌入式酒店客厅家用洗墙天花灯cob筒灯中山灯具",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "spot",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/spot_025_734679837066.jpg"
    ],
    "description": "适合客厅、走廊和重点照明区域。光线集中、层次清晰。",
    "features": [
      "重点照明",
      "适合洗墙与走廊",
      "光线集中清晰"
    ],
    "skus": [
      {
        "id": "spu-n34-sku-1",
        "spuId": "spu-n34",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 11,
    "initialPrice": 199
  },
  {
    "id": "spu-n35",
    "merchantId": "m-f5",
    "title": "小山丘全光谱射灯嵌入式深防眩客厅无主灯2024筒灯75mm中山灯具",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "spot",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/spot_024_771183677888.jpg"
    ],
    "description": "适合客厅、走廊和重点照明区域。光线集中、层次清晰。",
    "features": [
      "重点照明",
      "适合洗墙与走廊",
      "光线集中清晰"
    ],
    "skus": [
      {
        "id": "spu-n35-sku-1",
        "spuId": "spu-n35",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 12,
    "initialPrice": 199
  },
  {
    "id": "spu-n36",
    "merchantId": "m-f3",
    "title": "小红书旋转水波纹氛围灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "strip",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/mood_003_777774891284.jpg"
    ],
    "description": "适合客厅、卧室和背景墙使用。光线柔和，适合做间接照明和氛围补充。",
    "features": [
      "柔和氛围光",
      "适合背景补光",
      "家居空间搭配"
    ],
    "skus": [
      {
        "id": "spu-n36-sku-1",
        "spuId": "spu-n36",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 8,
    "initialPrice": 299
  },
  {
    "id": "spu-n37",
    "merchantId": "m-f3",
    "title": "大观园中古风落地灯客厅高级感沙发旁灯卧室灯具中山家装灯饰L138",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "floor",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/floor_019_785129074712.jpg"
    ],
    "description": "适合客厅沙发旁和阅读角使用。灯体线条简洁，照明范围舒适。",
    "features": [
      "适合客厅与阅读角",
      "舒适照明范围",
      "简约家居风格"
    ],
    "skus": [
      {
        "id": "spu-n37-sku-1",
        "spuId": "spu-n37",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 9,
    "initialPrice": 899
  },
  {
    "id": "spu-n38",
    "merchantId": "m-f3",
    "title": "台灯ins风百褶灯复古北欧少女卧室简约床头喂奶小夜灯床头柜",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/table_040_833692252309.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-n38-sku-1",
        "spuId": "spu-n38",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 10,
    "initialPrice": 299
  },
  {
    "id": "spu-n39",
    "merchantId": "m-f5",
    "title": "高端肤感led射灯嵌入式防眩弧面无边框家用别墅小山丘无主筒射灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "spot",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/spot_026_848307106744.jpg"
    ],
    "description": "适合客厅、走廊和重点照明区域。光线集中、层次清晰。",
    "features": [
      "重点照明",
      "适合洗墙与走廊",
      "光线集中清晰"
    ],
    "skus": [
      {
        "id": "spu-n39-sku-1",
        "spuId": "spu-n39",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 11,
    "initialPrice": 199
  },
  {
    "id": "spu-n40",
    "merchantId": "m-f3",
    "title": "节能护眼布艺落地灯客厅书房现代简约酒店卧室床头装饰台灯立式灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "floor",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/floor_039_852441413834.jpg"
    ],
    "description": "适合客厅沙发旁和阅读角使用。灯体线条简洁，照明范围舒适。",
    "features": [
      "适合客厅与阅读角",
      "舒适照明范围",
      "简约家居风格"
    ],
    "skus": [
      {
        "id": "spu-n40-sku-1",
        "spuId": "spu-n40",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 12,
    "initialPrice": 899
  },
  {
    "id": "spu-n41",
    "merchantId": "m-f3",
    "title": "北欧轻奢客厅沙发落地灯卧室氛围灯法式奶油风台灯温馨装饰灯L138",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "floor",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/floor_006_855538094880.jpg"
    ],
    "description": "适合客厅沙发旁和阅读角使用。灯体线条简洁，照明范围舒适。",
    "features": [
      "适合客厅与阅读角",
      "舒适照明范围",
      "简约家居风格"
    ],
    "skus": [
      {
        "id": "spu-n41-sku-1",
        "spuId": "spu-n41",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 8,
    "initialPrice": 899
  },
  {
    "id": "spu-n42",
    "merchantId": "m-f4",
    "title": "全光谱超薄吸顶灯护眼灯高亮卧室灯美国普瑞侧发光圆形灯中山灯具",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "ceiling",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/ceiling_039_871592637262.jpg"
    ],
    "description": "适合卧室、书房和过道使用。灯体轻薄贴顶，照明均匀，适合日常家居照明。",
    "features": [
      "轻薄贴顶",
      "照明均匀",
      "适合卧室与书房"
    ],
    "skus": [
      {
        "id": "spu-n42-sku-1",
        "spuId": "spu-n42",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 9,
    "initialPrice": 699
  },
  {
    "id": "spu-n43",
    "merchantId": "m-f4",
    "title": "网红南瓜吸顶灯led灯具奶油风主卧室灯圆形简约幼儿园儿童房间灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "ceiling",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/ceiling_006_887075313071.jpg"
    ],
    "description": "适合卧室、书房和过道使用。灯体轻薄贴顶，照明均匀，适合日常家居照明。",
    "features": [
      "轻薄贴顶",
      "照明均匀",
      "适合卧室与书房"
    ],
    "skus": [
      {
        "id": "spu-n43-sku-1",
        "spuId": "spu-n43",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 10,
    "initialPrice": 699
  },
  {
    "id": "spu-n44",
    "merchantId": "m-f3",
    "title": "led遥控款小夜灯卧室床头睡眠专用婴儿宝宝喂奶护眼夜间儿童台灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/night_024_895204093907.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-n44-sku-1",
        "spuId": "spu-n44",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 11,
    "initialPrice": 129
  },
  {
    "id": "spu-n45",
    "merchantId": "m-f4",
    "title": "全光谱护眼云朵客厅吸顶灯室内智能家居卧室led吸顶灯中山灯具",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "ceiling",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/ceiling_019_897134554492.jpg"
    ],
    "description": "适合卧室、书房和过道使用。灯体轻薄贴顶，照明均匀，适合日常家居照明。",
    "features": [
      "轻薄贴顶",
      "照明均匀",
      "适合卧室与书房"
    ],
    "skus": [
      {
        "id": "spu-n45-sku-1",
        "spuId": "spu-n45",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 12,
    "initialPrice": 699
  },
  {
    "id": "spu-n46",
    "merchantId": "m-f3",
    "title": "充电触摸床头小夜灯无线护眼宿舍好物婴儿喂奶神器起夜厕所拍拍灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/night_017_901909778355.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-n46-sku-1",
        "spuId": "spu-n46",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 8,
    "initialPrice": 129
  },
  {
    "id": "spu-n47",
    "merchantId": "m-f4",
    "title": "意式极简吸顶灯客厅主灯LED大气创意简约黑色高级护眼主卧房间灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "ceiling",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/ceiling_045_902649249194.jpg"
    ],
    "description": "适合卧室、书房和过道使用。灯体轻薄贴顶，照明均匀，适合日常家居照明。",
    "features": [
      "轻薄贴顶",
      "照明均匀",
      "适合卧室与书房"
    ],
    "skus": [
      {
        "id": "spu-n47-sku-1",
        "spuId": "spu-n47",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 9,
    "initialPrice": 699
  },
  {
    "id": "spu-n48",
    "merchantId": "m-f3",
    "title": "贝汉美无线充躺平鸭小夜灯温馨高颜值床头卧室台灯摆件乔迁伴手礼",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/night_009_904024917399.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-n48-sku-1",
        "spuId": "spu-n48",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 10,
    "initialPrice": 129
  },
  {
    "id": "spu-n49",
    "merchantId": "m-f4",
    "title": "中古房间客厅灯具北欧卧室极简主卧吸顶灯现代简约led灯具诧季风",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "ceiling",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/ceiling_005_922393740263.jpg"
    ],
    "description": "适合卧室、书房和过道使用。灯体轻薄贴顶，照明均匀，适合日常家居照明。",
    "features": [
      "轻薄贴顶",
      "照明均匀",
      "适合卧室与书房"
    ],
    "skus": [
      {
        "id": "spu-n49-sku-1",
        "spuId": "spu-n49",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 11,
    "initialPrice": 699
  },
  {
    "id": "spu-n50",
    "merchantId": "m-f4",
    "title": "全光谱超薄吸顶灯护眼led三防圆形卫生间浴室阳台卧室厨房灯过道",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "ceiling",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/ceiling_020_945642290427.jpg"
    ],
    "description": "适合卧室、书房和过道使用。灯体轻薄贴顶，照明均匀，适合日常家居照明。",
    "features": [
      "轻薄贴顶",
      "照明均匀",
      "适合卧室与书房"
    ],
    "skus": [
      {
        "id": "spu-n50-sku-1",
        "spuId": "spu-n50",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 12,
    "initialPrice": 699
  },
  {
    "id": "spu-n51",
    "merchantId": "m-f3",
    "title": "意大利设计师摇臂伸缩轻奢落地灯卧室客厅沙发旁钓鱼灯氛围灯194L",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "floor",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/floor_008_955515046412.jpg"
    ],
    "description": "适合客厅沙发旁和阅读角使用。灯体线条简洁，照明范围舒适。",
    "features": [
      "适合客厅与阅读角",
      "舒适照明范围",
      "简约家居风格"
    ],
    "skus": [
      {
        "id": "spu-n51-sku-1",
        "spuId": "spu-n51",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 8,
    "initialPrice": 899
  },
  {
    "id": "spu-n52",
    "merchantId": "m-f3",
    "title": "5V幻彩COB电竞房RGB灯带",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "strip",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/mood_024_957041118369.jpg"
    ],
    "description": "适合客厅、卧室和背景墙使用。光线柔和，适合做间接照明和氛围补充。",
    "features": [
      "柔和氛围光",
      "适合背景补光",
      "家居空间搭配"
    ],
    "skus": [
      {
        "id": "spu-n52-sku-1",
        "spuId": "spu-n52",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 9,
    "initialPrice": 299
  },
  {
    "id": "spu-n53",
    "merchantId": "m-f5",
    "title": "小山丘全光谱深杯防炫led射灯铝合金洗墙家用三色变光嵌入式射灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "spot",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/spot_039_957271100410.jpg"
    ],
    "description": "适合客厅、走廊和重点照明区域。光线集中、层次清晰。",
    "features": [
      "重点照明",
      "适合洗墙与走廊",
      "光线集中清晰"
    ],
    "skus": [
      {
        "id": "spu-n53-sku-1",
        "spuId": "spu-n53",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 10,
    "initialPrice": 199
  },
  {
    "id": "spu-n54",
    "merchantId": "m-f4",
    "title": "全光谱护眼吸顶灯led书房主卧室灯侘寂风复古胡桃木客厅灯长方形",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "ceiling",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/ceiling_011_968436772752.jpg"
    ],
    "description": "适合卧室、书房和过道使用。灯体轻薄贴顶，照明均匀，适合日常家居照明。",
    "features": [
      "轻薄贴顶",
      "照明均匀",
      "适合卧室与书房"
    ],
    "skus": [
      {
        "id": "spu-n54-sku-1",
        "spuId": "spu-n54",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 11,
    "initialPrice": 699
  },
  {
    "id": "spu-n55",
    "merchantId": "m-f3",
    "title": "跨境24寸led半月美容灯防眩纹绣美容美甲美睫专用半月美容落地灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "floor",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/floor_007_969707720422.jpg"
    ],
    "description": "适合客厅沙发旁和阅读角使用。灯体线条简洁，照明范围舒适。",
    "features": [
      "适合客厅与阅读角",
      "舒适照明范围",
      "简约家居风格"
    ],
    "skus": [
      {
        "id": "spu-n55-sku-1",
        "spuId": "spu-n55",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 12,
    "initialPrice": 899
  },
  {
    "id": "spu-n56",
    "merchantId": "m-f4",
    "title": "全光谱LED吸顶灯智能调光高显色无频闪护眼卧室灯客厅灯工厂直供",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "ceiling",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/ceiling_025_975135822044.jpg"
    ],
    "description": "适合卧室、书房和过道使用。灯体轻薄贴顶，照明均匀，适合日常家居照明。",
    "features": [
      "轻薄贴顶",
      "照明均匀",
      "适合卧室与书房"
    ],
    "skus": [
      {
        "id": "spu-n56-sku-1",
        "spuId": "spu-n56",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 8,
    "initialPrice": 699
  },
  {
    "id": "spu-n57",
    "merchantId": "m-f3",
    "title": "跨境人体感应氛围灯创意网红手扫台灯宿舍卧室床头灯充电小夜灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "table",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/night_004_976581856151.jpg"
    ],
    "description": "适合床头、书桌和阅读角使用。光线柔和不刺眼，小巧灯体不占空间。",
    "features": [
      "柔和局部照明",
      "适合床头与书桌",
      "小巧不占空间"
    ],
    "skus": [
      {
        "id": "spu-n57-sku-1",
        "spuId": "spu-n57",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 9,
    "initialPrice": 129
  },
  {
    "id": "spu-n58",
    "merchantId": "m-f2",
    "title": "跨境新品led创意触摸氛围小夜灯充电款磁吸免布线人体感应壁灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "wall",
    "space": "卧室",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/wall_044_985632095476.jpg"
    ],
    "description": "适合卧室、走廊和背景墙使用。贴墙安装节省空间，光线柔和。",
    "features": [
      "贴墙安装省空间",
      "柔和氛围补光",
      "适合卧室与走廊"
    ],
    "skus": [
      {
        "id": "spu-n58-sku-1",
        "spuId": "spu-n58",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 10,
    "initialPrice": 399
  },
  {
    "id": "spu-n59",
    "merchantId": "m-f1",
    "title": "中古卧室灯奶油风吸顶灯复古法式高级感甜甜圈半吸吊灯南瓜灯具",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "pendant",
    "space": "餐厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/chandelier_004_994770921670.jpg"
    ],
    "description": "适合餐厅、客厅与岛台使用。灯体线条简洁，下照光线柔和，为用餐和休息空间营造舒适氛围。",
    "features": [
      "简约灯体设计",
      "柔和下照光线",
      "适配餐厅与客厅"
    ],
    "skus": [
      {
        "id": "spu-n59-sku-1",
        "spuId": "spu-n59",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 11,
    "initialPrice": 699
  },
  {
    "id": "spu-n60",
    "merchantId": "m-f5",
    "title": "明装射灯可调角度展厅家用小吸顶式轨道灯聚光射灯LED天花灯筒灯",
    "subtitle": "",
    "brand": "朋友精选",
    "categoryId": "spot",
    "space": "客厅",
    "style": "现代简约",
    "images": [
      "/assets/friend-products2/spot_002_997163250270.jpg"
    ],
    "description": "适合客厅、走廊和重点照明区域。光线集中、层次清晰。",
    "features": [
      "重点照明",
      "适合洗墙与走廊",
      "光线集中清晰"
    ],
    "skus": [
      {
        "id": "spu-n60-sku-1",
        "spuId": "spu-n60",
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
    "createdAt": "2026-12-15T15:00:00.000Z",
    "updatedAt": "2026-12-15T15:00:00.000Z",
    "sales": 12,
    "initialPrice": 199
  }
] as Spu[]
export const friend2Offers = [
  {
    "id": "offer-spu-n01-1-1",
    "spuId": "spu-n01",
    "skuId": "spu-n01-sku-1",
    "merchantId": "m-f5",
    "price": 189,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n02-1-1",
    "spuId": "spu-n02",
    "skuId": "spu-n02-sku-1",
    "merchantId": "m-f5",
    "price": 189,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n03-1-1",
    "spuId": "spu-n03",
    "skuId": "spu-n03-sku-1",
    "merchantId": "m-f4",
    "price": 664,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n04-1-1",
    "spuId": "spu-n04",
    "skuId": "spu-n04-sku-1",
    "merchantId": "m-f3",
    "price": 284,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n05-1-1",
    "spuId": "spu-n05",
    "skuId": "spu-n05-sku-1",
    "merchantId": "m-f1",
    "price": 664,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n06-1-1",
    "spuId": "spu-n06",
    "skuId": "spu-n06-sku-1",
    "merchantId": "m-f1",
    "price": 664,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n07-1-1",
    "spuId": "spu-n07",
    "skuId": "spu-n07-sku-1",
    "merchantId": "m-f3",
    "price": 284,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n08-1-1",
    "spuId": "spu-n08",
    "skuId": "spu-n08-sku-1",
    "merchantId": "m-f4",
    "price": 664,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n09-1-1",
    "spuId": "spu-n09",
    "skuId": "spu-n09-sku-1",
    "merchantId": "m-f3",
    "price": 123,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n10-1-1",
    "spuId": "spu-n10",
    "skuId": "spu-n10-sku-1",
    "merchantId": "m-f3",
    "price": 854,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n11-1-1",
    "spuId": "spu-n11",
    "skuId": "spu-n11-sku-1",
    "merchantId": "m-f1",
    "price": 664,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n12-1-1",
    "spuId": "spu-n12",
    "skuId": "spu-n12-sku-1",
    "merchantId": "m-f4",
    "price": 664,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n13-1-1",
    "spuId": "spu-n13",
    "skuId": "spu-n13-sku-1",
    "merchantId": "m-f3",
    "price": 284,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n14-1-1",
    "spuId": "spu-n14",
    "skuId": "spu-n14-sku-1",
    "merchantId": "m-f1",
    "price": 664,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n15-1-1",
    "spuId": "spu-n15",
    "skuId": "spu-n15-sku-1",
    "merchantId": "m-f1",
    "price": 664,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n16-1-1",
    "spuId": "spu-n16",
    "skuId": "spu-n16-sku-1",
    "merchantId": "m-f5",
    "price": 189,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n17-1-1",
    "spuId": "spu-n17",
    "skuId": "spu-n17-sku-1",
    "merchantId": "m-f3",
    "price": 854,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n18-1-1",
    "spuId": "spu-n18",
    "skuId": "spu-n18-sku-1",
    "merchantId": "m-f3",
    "price": 854,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n19-1-1",
    "spuId": "spu-n19",
    "skuId": "spu-n19-sku-1",
    "merchantId": "m-f4",
    "price": 664,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n20-1-1",
    "spuId": "spu-n20",
    "skuId": "spu-n20-sku-1",
    "merchantId": "m-f3",
    "price": 284,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n21-1-1",
    "spuId": "spu-n21",
    "skuId": "spu-n21-sku-1",
    "merchantId": "m-f3",
    "price": 854,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n22-1-1",
    "spuId": "spu-n22",
    "skuId": "spu-n22-sku-1",
    "merchantId": "m-f1",
    "price": 664,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n23-1-1",
    "spuId": "spu-n23",
    "skuId": "spu-n23-sku-1",
    "merchantId": "m-f4",
    "price": 664,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n24-1-1",
    "spuId": "spu-n24",
    "skuId": "spu-n24-sku-1",
    "merchantId": "m-f4",
    "price": 664,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n25-1-1",
    "spuId": "spu-n25",
    "skuId": "spu-n25-sku-1",
    "merchantId": "m-f5",
    "price": 189,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n26-1-1",
    "spuId": "spu-n26",
    "skuId": "spu-n26-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n27-1-1",
    "spuId": "spu-n27",
    "skuId": "spu-n27-sku-1",
    "merchantId": "m-f5",
    "price": 189,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n28-1-1",
    "spuId": "spu-n28",
    "skuId": "spu-n28-sku-1",
    "merchantId": "m-f4",
    "price": 664,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n29-1-1",
    "spuId": "spu-n29",
    "skuId": "spu-n29-sku-1",
    "merchantId": "m-f3",
    "price": 854,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n30-1-1",
    "spuId": "spu-n30",
    "skuId": "spu-n30-sku-1",
    "merchantId": "m-f1",
    "price": 664,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n31-1-1",
    "spuId": "spu-n31",
    "skuId": "spu-n31-sku-1",
    "merchantId": "m-f5",
    "price": 189,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n32-1-1",
    "spuId": "spu-n32",
    "skuId": "spu-n32-sku-1",
    "merchantId": "m-f3",
    "price": 123,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n33-1-1",
    "spuId": "spu-n33",
    "skuId": "spu-n33-sku-1",
    "merchantId": "m-f3",
    "price": 284,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n34-1-1",
    "spuId": "spu-n34",
    "skuId": "spu-n34-sku-1",
    "merchantId": "m-f5",
    "price": 189,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n35-1-1",
    "spuId": "spu-n35",
    "skuId": "spu-n35-sku-1",
    "merchantId": "m-f5",
    "price": 189,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n36-1-1",
    "spuId": "spu-n36",
    "skuId": "spu-n36-sku-1",
    "merchantId": "m-f3",
    "price": 284,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n37-1-1",
    "spuId": "spu-n37",
    "skuId": "spu-n37-sku-1",
    "merchantId": "m-f3",
    "price": 854,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n38-1-1",
    "spuId": "spu-n38",
    "skuId": "spu-n38-sku-1",
    "merchantId": "m-f3",
    "price": 284,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n39-1-1",
    "spuId": "spu-n39",
    "skuId": "spu-n39-sku-1",
    "merchantId": "m-f5",
    "price": 189,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n40-1-1",
    "spuId": "spu-n40",
    "skuId": "spu-n40-sku-1",
    "merchantId": "m-f3",
    "price": 854,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n41-1-1",
    "spuId": "spu-n41",
    "skuId": "spu-n41-sku-1",
    "merchantId": "m-f3",
    "price": 854,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n42-1-1",
    "spuId": "spu-n42",
    "skuId": "spu-n42-sku-1",
    "merchantId": "m-f4",
    "price": 664,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n43-1-1",
    "spuId": "spu-n43",
    "skuId": "spu-n43-sku-1",
    "merchantId": "m-f4",
    "price": 664,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n44-1-1",
    "spuId": "spu-n44",
    "skuId": "spu-n44-sku-1",
    "merchantId": "m-f3",
    "price": 123,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n45-1-1",
    "spuId": "spu-n45",
    "skuId": "spu-n45-sku-1",
    "merchantId": "m-f4",
    "price": 664,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n46-1-1",
    "spuId": "spu-n46",
    "skuId": "spu-n46-sku-1",
    "merchantId": "m-f3",
    "price": 123,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n47-1-1",
    "spuId": "spu-n47",
    "skuId": "spu-n47-sku-1",
    "merchantId": "m-f4",
    "price": 664,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n48-1-1",
    "spuId": "spu-n48",
    "skuId": "spu-n48-sku-1",
    "merchantId": "m-f3",
    "price": 123,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n49-1-1",
    "spuId": "spu-n49",
    "skuId": "spu-n49-sku-1",
    "merchantId": "m-f4",
    "price": 664,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n50-1-1",
    "spuId": "spu-n50",
    "skuId": "spu-n50-sku-1",
    "merchantId": "m-f4",
    "price": 664,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n51-1-1",
    "spuId": "spu-n51",
    "skuId": "spu-n51-sku-1",
    "merchantId": "m-f3",
    "price": 854,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n52-1-1",
    "spuId": "spu-n52",
    "skuId": "spu-n52-sku-1",
    "merchantId": "m-f3",
    "price": 284,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n53-1-1",
    "spuId": "spu-n53",
    "skuId": "spu-n53-sku-1",
    "merchantId": "m-f5",
    "price": 189,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n54-1-1",
    "spuId": "spu-n54",
    "skuId": "spu-n54-sku-1",
    "merchantId": "m-f4",
    "price": 664,
    "stock": 32,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n55-1-1",
    "spuId": "spu-n55",
    "skuId": "spu-n55-sku-1",
    "merchantId": "m-f3",
    "price": 854,
    "stock": 35,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n56-1-1",
    "spuId": "spu-n56",
    "skuId": "spu-n56-sku-1",
    "merchantId": "m-f4",
    "price": 664,
    "stock": 38,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n57-1-1",
    "spuId": "spu-n57",
    "skuId": "spu-n57-sku-1",
    "merchantId": "m-f3",
    "price": 123,
    "stock": 20,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n58-1-1",
    "spuId": "spu-n58",
    "skuId": "spu-n58-sku-1",
    "merchantId": "m-f2",
    "price": 379,
    "stock": 23,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n59-1-1",
    "spuId": "spu-n59",
    "skuId": "spu-n59-sku-1",
    "merchantId": "m-f1",
    "price": 664,
    "stock": 26,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  },
  {
    "id": "offer-spu-n60-1-1",
    "spuId": "spu-n60",
    "skuId": "spu-n60-sku-1",
    "merchantId": "m-f5",
    "price": 189,
    "stock": 29,
    "validFrom": "2026-12-15",
    "validTo": "2027-12-31",
    "status": "active",
    "reviewNote": null,
    "submittedAt": "2026-12-15T15:00:00.000Z",
    "reviewedAt": "2026-12-15T15:00:00.000Z"
  }
] as Offer[]
