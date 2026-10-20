/*
 * +----------------------------------------------------------------------
 * | @project   BenXinAdmin
 * | @mission   本机偏好设置（跨 H5 / 微信小程序）
 * +----------------------------------------------------------------------
 */

const PRIVACY_KEY = 'bx_privacy_mode'

export function getPrivacyMode(): boolean {
  return uni.getStorageSync(PRIVACY_KEY) === true
}

export function setPrivacyMode(enabled: boolean): void {
  uni.setStorageSync(PRIVACY_KEY, enabled)
}

export function resetPreferences(): void {
  uni.removeStorageSync(PRIVACY_KEY)
}
