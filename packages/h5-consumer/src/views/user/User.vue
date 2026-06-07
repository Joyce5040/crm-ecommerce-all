<template>
  <div class="user-container">
    <!-- 顶部导航 -->
    <van-nav-bar title="个人中心" />

    <!-- 用户信息卡片 -->
    <div class="user-card">
      <div class="avatar"></div>
      <div class="info">
        <div class="name">
          <span>张小凡</span>
          <van-tag type="danger" plain>黄金会员</van-tag>
        </div>
        <div class="phone">136****888</div>
      </div>
      <van-icon name="qr-o" size="24" />
    </div>

    <!-- 数据面板 -->
    <div class="data-panel">
      <div class="item">
        <van-icon name="discount-o" color="#ff672b" />
        <div>5</div>
        <div>优惠券</div>
      </div>
      <div class="item">
        <van-icon name="star-o" color="#ff672b" />
        <div>1280</div>
        <div>积分</div>
      </div>
      <div class="item">
        <van-icon name="balance-o" color="#ff672b" />
        <div>¥256.00</div>
        <div>余额</div>
      </div>
    </div>

    <!-- ===================== 功能菜单（强制显示！） ===================== -->
    <div class="menu-list">
      <div class="menu-item">
        <span>共享股东(分销商)</span>
        <van-icon name="arrow" />
      </div>
      <div class="menu-item">
        <span>邀请好友</span>
        <van-icon name="arrow" />
      </div>
      <div class="menu-item">
        <span>地址管理</span>
        <van-icon name="arrow" />
      </div>
      <div class="menu-item">
        <span>我要开店</span>
        <van-icon name="arrow" />
      </div>
    </div>

    <!-- 底部导航 -->
    <van-tabbar route class="tabbar">
      <van-tabbar-item icon="home-o" to="/">首页</van-tabbar-item>
      <van-tabbar-item icon="shopping-cart-o" to="/product">商品</van-tabbar-item>
      <van-tabbar-item icon="orders-o" to="/order">订单</van-tabbar-item>
      <van-tabbar-item icon="user-o" to="/user">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.user-container {
  background: #f7f8fa;
  min-height: 100vh;
  padding-bottom: 100px;
}

/* 用户卡片 */
.user-card {
  background: #fff;
  margin: 12px 16px;
  padding: 16px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 16px;
}
.avatar {
  width: 70px;
  height: 70px;
  background: #eee;
  border-radius: 50%;
}
.info .name {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
  font-size: 18px;
  font-weight: bold;
}
.info .phone {
  color: #666;
}

/* 数据面板 */
.data-panel {
  background: #fff;
  margin: 0 16px 12px;
  border-radius: 12px;
  display: flex;
  padding: 20px 0;
}
.data-panel .item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  font-size: 14px;
}

/* ================== 功能菜单（绝对显示） ================== */
.menu-list {
  background: #fff;
  margin: 0 16px;
  border-radius: 12px;
  overflow: hidden;
}
.menu-item {
  padding: 18px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  border-bottom: 1px solid #f0f0f0;
}
.menu-item:last-child {
  border-bottom: none;
}

/* 底部导航 */
.tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  background: #fff;
}
</style>