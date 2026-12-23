import { App } from 'vue'
import TiePCUI from '@dczy/tie-pc'
import { CRYPT_TYPE, GATEWAY_URL, USE_CRY_PTO, FILE_URL } from '@/request/config'
import { getAccessToken, getCurrentUser } from '@/auth/bridge'

export default function setupDczyTiePC(app: App) {
  // 保留对支持代理地址的组件库版本的兼容。
  const map = {
    baiduAk: 'QfsfdSaTbBV1RneMR2h0awHUoAQv0vbI',
    // proxyBaiduMapUrl:
    //   'https://bm.dczhiyun.com/_BMapService/api?v=4.0&callback=tiePcResourceBaiduMapInit&s=1',
    mapStyleId: '11b067788283ebdee08d13b907154cab',
    geoserverWmsUrl: 'https://gateway.dczhiyun.com/geo/geoserver/osm/wms',
    locationIconUrl: 'https://gateway.dczhiyun.com/api/abp/minio/wechat/icon/compass1.png'
  }
  app.use(TiePCUI, {
    request: {
      base_url: GATEWAY_URL,
      file_url: FILE_URL,
      useCrypto: USE_CRY_PTO,
      cryptoType: CRYPT_TYPE
    },
    map,
    userInfo: {
      getToken: getAccessToken,
      getCurUser: getCurrentUser
    },
    iconfont: [
      {
        url: 'https://at.alicdn.com/t/c/font_5231340_5aqvj6cut2s.js',
        prefixClsName: 'pc-icon',
        isDefault: true
      }
    ]
  })
}
