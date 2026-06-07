<template>
  <div class="order-container">
    <!-- 顶部导航标题 -->
    <van-nav-bar title="订单" class="order-header" />

    <!-- 订单分类标签栏 -->
    <van-tabs v-model="activeTab" class="order-type-tabs">
      <van-tab title="全部" />
      <van-tab title="到店订单" />
      <van-tab title="预约订单" />
      <van-tab title="待使用" />
    </van-tabs>

    <!-- 订单列表区域 -->
    <div class="order-list-wrap">
      <div class="order-item" v-for="item in orderList" :key="item.id">
        <!-- 订单头部：单号+状态 -->
        <div class="order-top">
          <span class="order-no">订单号：{{ item.orderNo }}</span>
          <span class="order-status" :class="item.statusClass">{{ item.status }}</span>
        </div>

        <!-- 下单时间 -->
        <div class="order-time">{{ item.createTime }}</div>

        <!-- 商品信息区域 -->
        <div class="order-goods">
          <div class="goods-img"></div>
          <div class="goods-info-left">
            <div class="goods-name">{{ item.goodsName }}</div>
            <div class="goods-price">¥{{ item.price }} ×{{ item.num }}</div>
            <div v-if="item.point" class="goods-coupon">积分 {{ item.point }}</div>
            <div v-if="item.coupon" class="goods-coupon">优惠券 {{ item.coupon }}</div>
          </div>
          <div class="goods-info-right">
            <div class="used-text">已使用/剩余</div>
            <div class="used-num">{{ item.usedCount }}</div>
          </div>
        </div>

        <!-- 实付金额 -->
        <div class="order-pay">实付 ¥{{ item.payPrice }}</div>

        <!-- 买家备注 -->
        <div class="order-remark" v-if="item.remark">
          买家备注：{{ item.remark }}
        </div>

        <!-- 赠送商品区域 -->
        <div class="order-gift" v-if="item.gift">
          <div class="gift-title">赠送：</div>
          <div class="gift-item">
            <div class="gift-img"></div>
            <span class="gift-name">{{ item.gift.name }}</span>
            <span class="gift-num">×{{ item.gift.num }}</span>
          </div>
        </div>

        <!-- 底部操作按钮 -->
        <div class="order-btn-wrap">
          <van-button
            plain
            type="primary"
            v-if="item.status === '已完成'"
          >
            再来一单
          </van-button>
          <van-button
            plain
            type="primary"
            v-if="item.status === '待消费'"
          >
            二维码
          </van-button>
        </div>
      </div>
    </div>

    <!-- 底部全局Tab路由导航 -->
    <van-tabbar route class="order-tabbar">
      <van-tabbar-item icon="home-o" to="/">首页</van-tabbar-item>
      <van-tabbar-item icon="shopping-cart-o" to="/Product">商品</van-tabbar-item>
      <van-tabbar-item icon="orders-o" to="/Order">订单</van-tabbar-item>
      <van-tabbar-item icon="user-o" to="/User">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// 顶部标签选中
const activeTab = ref(0)

// 订单模拟数据（完全匹配UI样式）
const orderList = ref([
  {
    id: 1,
    orderNo: 'JT20230712001',
    status: '已完成',
    statusClass: 'status-finish',
    createTime: '2025-10-04 12:43:31',
    goodsName: '致润娃娃',
    price: 169.00,
    num: 1,
    point: '-2.73',
    coupon: '-30.00',
    usedCount: '1/1',
    payPrice: 136.27,
    remark: '老板同意送 1次头疗',
    gift: null
  },
  {
    id: 2,
    orderNo: 'JT20230712002',
    status: '待消费',
    statusClass: 'status-wait',
    createTime: '2025-10-04 11:38:05',
    goodsName: '眼周蛋白 10次卡',
    price: 1490.00,
    num: 1,
    point: null,
    coupon: null,
    usedCount: '8/10',
    payPrice: 1490.00,
    remark: '送一个眼周按摩棒',
    gift: {
      name: '眼周按摩棒',
      num: 1
    }
  }
])
</script>

<style scoped lang="scss">
.order-container {
  min-height: 100vh;
  background-color: #f7f8fa;
  padding-bottom: 50px;
  display: flex;
  flex-direction: column;
}

.order-header {
  background: #fff;
}

// 订单分类标签
.order-type-tabs {
  background: #fff;
  --van-tabs-line-color: #165DFF;
  --van-tabs-active-text-color: #165DFF;
}

// 订单列表容器
.order-list-wrap {
  padding: 12px 16px;
  flex: 1;
}

// 单个订单卡片
.order-item {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;

  // 订单头部单号+状态
  .order-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;

    .order-no {
      font-size: 14px;
      color: #333;
    }
    .order-status {
      font-size: 16px;
      font-weight: 600;
      &.status-finish {
        color: #07c160;
      }
      &.status-wait {
        color: #165DFF;
      }
    }
  }

  // 下单时间
  .order-time {
    font-size: 13px;
    color: #999;
    margin-bottom: 12px;
  }

  // 商品信息行
  .order-goods {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 10px;

    .goods-img {
      width: 80px;
      height: 80px;
      background: #f5f7fa;
      border-radius: 8px;
      flex-shrink: 0;
    }
    .goods-info-left {
      flex: 1;
      .goods-name {
        font-size: 16px;
        margin-bottom: 6px;
      }
      .goods-price {
        font-size: 15px;
        color: #ff7d00;
        margin-bottom: 4px;
      }
      .goods-coupon {
        font-size: 14px;
        color: #ff7d00;
      }
    }
    .goods-info-right {
      text-align: right;
      .used-text {
        font-size: 14px;
        color: #666;
        margin-bottom: 4px;
      }
      .used-num {
        font-size: 16px;
        font-weight: 500;
      }
    }
  }

  // 实付金额
  .order-pay {
    font-size: 16px;
    color: #ff7d00;
    font-weight: 600;
    text-align: right;
    margin-bottom: 10px;
  }

  // 买家备注
  .order-remark {
    font-size: 14px;
    color: #666;
    margin-bottom: 12px;
    line-height: 1.5;
  }

  // 赠送商品区域
  .order-gift {
    padding-top: 10px;
    border-top: 1px solid #eee;
    margin-bottom: 12px;

    .gift-title {
      font-size: 14px;
      color: #666;
      margin-bottom: 8px;
    }
    .gift-item {
      display: flex;
      align-items: center;
      gap: 8px;

      .gift-img {
        width: 60px;
        height: 60px;
        background: #f5f7fa;
        border-radius: 6px;
      }
      .gift-name {
        font-size: 14px;
      }
      .gift-num {
        margin-left: auto;
        font-size: 14px;
        color: #666;
      }
    }
  }

  // 底部按钮
  .order-btn-wrap {
    display: flex;
    justify-content: flex-end;
  }
}

// 底部固定导航
.order-tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
}
</style>