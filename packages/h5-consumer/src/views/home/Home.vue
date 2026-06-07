<template>
  <div class="home-container">
    <!-- 顶部导航栏 -->
    <van-nav-bar title="门店商城" class="home-header">
      <template #right>
        <van-icon name="location-o" size="22" />
      </template>
    </van-nav-bar>

    <!-- 轮播Banner区域 -->
    <div class="banner-box">
      <van-swipe class="banner-swipe" autoplay="3000">
        <van-swipe-item>
          <div class="banner-empty"></div>
        </van-swipe-item>
      </van-swipe>
    </div>

    <!-- 双功能入口卡片 -->
    <div class="function-wrap">
      <van-grid column-num="2" border="false" gap="12">
        <van-grid-item class="function-card">
          <div class="func-item">
            <van-icon name="shop-o" color="#165DFF" size="24" />
            <div class="func-text">
              <p class="func-title">到店消费</p>
              <p class="func-desc">立即前往门店选购</p>
            </div>
          </div>
        </van-grid-item>
        <van-grid-item class="function-card">
          <div class="func-item">
            <van-icon name="calendar-o" color="#165DFF" size="24" />
            <div class="func-text">
              <p class="func-title">预约服务</p>
              <p class="func-desc">提前预约专属服务</p>
            </div>
          </div>
        </van-grid-item>
      </van-grid>
    </div>

    <!-- 热销推荐板块 -->
    <div class="hot-goods">
      <div class="module-title">热销推荐</div>
      <div class="goods-list">
        <div class="goods-item" v-for="item in goodsList" :key="item.id">
          <div class="goods-img"></div>
          <div class="goods-name">{{ item.name }}</div>
          <div class="goods-price">¥{{ item.price }}</div>
        </div>
      </div>
    </div>

    <!-- 底部Tabbar -->
    <!-- 关键：去掉 v-model，只留 route -->
    <van-tabbar route>
      <van-tabbar-item icon="home-o" to="/">首页</van-tabbar-item>
      <van-tabbar-item icon="shopping-cart-o" to="/Product">商品</van-tabbar-item>
      <van-tabbar-item icon="orders-o" to="/Order">订单</van-tabbar-item>
      <van-tabbar-item icon="user-o" to="/user">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 当前底部tab激活项
const activeTab = ref(0)

// 热销商品数据
const goodsList = ref([
  { id: 1, name: '水光娃娃', price: 128 },
  { id: 2, name: '眼周蛋白', price: 299 },
  { id: 3, name: '深度清洁', price: 169 }
])


</script>

<style scoped lang="scss">
.home-container {
  min-height: 100vh;
  background-color: #ffffff;
  padding-bottom: 50px;

  .home-header {
    background-color: #fff;
  }

  // Banner轮播区域
  .banner-box {
    padding: 12px 16px;
    .banner-swipe {
      border-radius: 12px;
      overflow: hidden;
      .banner-empty {
        width: 100%;
        height: 220px;
        background-color: #f0f7ff;
        border-radius: 12px;
      }
    }
  }

  // 功能入口双卡片
  .function-wrap {
    padding: 0 16px 20px;
    .function-card {
      background: #f8f9fc;
      border-radius: 12px;
      padding: 24px 12px;
      .func-item {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
        .func-text {
          .func-title {
            font-size: 18px;
            font-weight: 600;
            margin: 0;
          }
          .func-desc {
            font-size: 13px;
            color: #666;
            margin: 0;
          }
        }
      }
    }
  }

  // 热销推荐
  .hot-goods {
    padding: 0 16px;
    .module-title {
      font-size: 17px;
      font-weight: 600;
      margin-bottom: 16px;
    }
    .goods-list {
      display: flex;
      gap: 12px;
      overflow-x: auto;
      padding-bottom: 10px;
      .goods-item {
        flex-shrink: 0;
        width: 220px;
        .goods-img {
          width: 100%;
          height: 180px;
          background-color: #f5f7fa;
          border-radius: 12px;
          margin-bottom: 8px;
        }
        .goods-name {
          font-size: 15px;
          margin-bottom: 4px;
        }
        .goods-price {
          font-size: 16px;
          color: #ff7d00;
          font-weight: 600;
        }
      }
    }
  }

  // 底部导航
  .home-tabbar {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    background-color: #fff;
  }
}
</style>