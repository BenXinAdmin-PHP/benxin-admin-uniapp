<!--
 +----------------------------------------------------------------------
 | @project   BenXinAdmin
 | @mission   设置 — 本机隐私显示与偏好重置
 | @author    仗键天涯(daxing)
 | @email     3442535897@qq.com
 | @date      2026-06-16
 +----------------------------------------------------------------------
-->
<script setup lang="ts">
import { ref, watch } from 'vue'
import { getPrivacyMode, resetPreferences, setPrivacyMode } from '@/utils/preferences'

const privacy = ref(getPrivacyMode())
watch(privacy, (enabled) => setPrivacyMode(enabled), { flush: 'sync' })

function toast(msg: string) {
  uni.showToast({ title: msg, icon: 'none' })
}

/** 仅重置本机偏好，不清除登录令牌。 */
function onReset() {
  privacy.value = false
  resetPreferences()
  toast('本机设置已重置')
}
</script>

<template>
  <view class="page">
    <view class="banner">
      <text class="banner-text">设置保存在本机，隐私模式会隐藏「我的」页面个人资料</text>
    </view>

    <view class="card">
      <view class="row">
        <view class="row-left">
          <text class="row-text">隐私模式</text>
        </view>
        <wd-switch v-model="privacy" />
      </view>
      <view class="row" @click="onReset">
        <view class="row-left">
          <text class="row-text">重置本机设置</text>
        </view>
        <text class="row-arrow">›</text>
      </view>
    </view>

    <text class="foot">隐私模式只影响本机显示，不会修改服务器上的资料。</text>
  </view>
</template>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: $bx-bg;
  padding: $bx-gap-page;
}
.banner {
  padding: 20rpx 24rpx;
  background: $bx-primary-soft;
  border-radius: $bx-radius-thumb;
  margin-bottom: 24rpx;
}
.banner-text {
  font-size: 24rpx;
  color: $bx-primary;
}
.card {
  background: $bx-card;
  border: 1rpx solid $bx-border;
  border-radius: $bx-radius-card;
  box-shadow: $bx-shadow-card;
  overflow: hidden;
}
.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 30rpx 28rpx;
  border-bottom: 1rpx solid $bx-border;
}
.row:last-child {
  border-bottom: none;
}
.row-left {
  display: flex;
  align-items: center;
  gap: 14rpx;
}
.row-text {
  font-size: 28rpx;
  color: $bx-text;
}
.row-arrow {
  font-size: 36rpx;
  color: $bx-text-weak;
}
.foot {
  display: block;
  margin-top: 28rpx;
  padding: 0 8rpx;
  font-size: 23rpx;
  line-height: 1.6;
  color: $bx-text-weak;
}
</style>
