<template>
  <div class="confirm-order">
    <!-- 顶部导航 -->
    <van-nav-bar title="确认订单" left-arrow />

    <!-- 门店信息卡片 -->
    <div class="shop-card">
      <div class="shop-left">
        <div class="shop-name">致妍·美丽·美肤养生馆</div>
        <div class="shop-address">新华路88号商场3F</div>
        <div class="shop-time-phone">
          <span>🕘 09:00-21:00</span>
          <span>📞 18465734452</span>
        </div>
      </div>
      <van-icon name="arrow" size="22" />
    </div>

    <!-- 商品信息 -->
    <div class="goods-wrap">
      <div class="goods-img"></div>
      <div class="goods-info">
        <div class="goods-title">致润娃娃</div>
        <div class="goods-spec">这里是规格选项</div>
        <div class="price-count-row">
          <span class="goods-price">¥23.30</span>
          <div class="count-btn-group">
            <van-button size="small" round plain icon="minus-o" @click="reduceNum" :disabled="goodsNum <=1" />
            <span class="num-text">{{goodsNum}}</span>
            <van-button size="small" round type="primary" icon="plus-o" @click="addNum" />
          </div>
        </div>
      </div>
    </div>

    <!-- 积分抵扣 -->
    <div class="point-row">
      <span>积分抵扣</span>
      <div class="point-right">
        <span class="point-desc">使用积分138 可抵1.38元</span>
        <van-checkbox v-model="usePoint" />
      </div>
    </div>

    <!-- 商家优惠券 -->
    <div class="coupon-row">
      <span>商家优惠券</span>
      <div class="coupon-right">
        <span class="coupon-text">待使用 <span class="red-text">满30减8</span></span>
        <van-icon name="arrow" size="22" />
      </div>
    </div>

    <!-- 支付方式标题 -->
    <div class="pay-title">选择支付方式</div>
    <!-- 支付单选列表 -->
    <div class="pay-list">
      <div class="pay-item" v-for="(item,idx) in payList" :key="idx" @click="activePay = idx">
        <van-icon :name="item.iconName" :color="item.color" size="38"/>
        <span class="pay-name">{{item.name}}</span>
        <van-radio v-model="activePay" :name="idx"/>
      </div>
    </div>

    <!-- 底部固定提交栏（实付+提交按钮） -->
    <div class="submit-fixed-bar">
      <div class="total-price">¥{{finalPrice}}</div>
      <van-button type="primary" large @click="submitOrder">提交订单</van-button>
    </div>

    <!-- ✅ 这里原来的底部导航已经删除！✅ -->

  </div>
</template>

<script setup lang="ts">
import {ref,computed} from 'vue'
const goodsNum = ref(1)
const usePoint = ref(true)
const activePay = ref(0)
const originPrice = 23.30
const pointReduce = 1.38

const finalPrice = computed(()=>{
  let res = originPrice
  if(usePoint.value) res -= pointReduce
  return res.toFixed(2)
})

const payList = ref([
  {name:'微信支付',iconName:'wechat-pay',color:'#07C160'},
  {name:'支付宝',iconName:'alipay',color:'#1677FF'},
  {name:'会员卡',iconName:'vip-card',color:'#FF7D00'}
])

const addNum = ()=> goodsNum.value++
const reduceNum = ()=>{ if(goodsNum.value>1) goodsNum.value-- }
const submitOrder = ()=> console.log('提交订单')
</script>

<style scoped lang="scss">
.confirm-order{
  min-height:100vh;
  background:#fff;
  padding-bottom:95px;
}
.shop-card{
  margin:16px;
  padding:18px;
  border:1px solid #eee;
  border-radius:12px;
  display:flex;
  justify-content:space-between;
  align-items:center;
  .shop-left{
    .shop-name{font-size:20px;font-weight:600;margin-bottom:6px;}
    .shop-address{font-size:15px;color:#666;margin-bottom:8px;}
    .shop-time-phone{display:flex;gap:30px;font-size:14px;color:#888;}
  }
}
.goods-wrap{
  margin:20px 16px;
  display:flex;
  gap:14px;
  .goods-img{width:130px;height:130px;background:#f5f5f5;border-radius:8px;flex-shrink:0;}
  .goods-info{
    flex:1;display:flex;flex-direction:column;justify-content:center;
    .goods-title{font-size:19px;margin-bottom:6px;}
    .goods-spec{font-size:15px;color:#999;margin-bottom:16px;}
    .price-count-row{display:flex;justify-content:space-between;align-items:center;
      .goods-price{font-size:22px;color:#ff7c00;font-weight:600;}
      .count-btn-group{display:flex;align-items:center;gap:10px;
        .num-text{width:26px;text-align:center;font-size:17px;}
      }
    }
  }
}
.point-row{
  margin:0 16px;padding:14px 0;display:flex;justify-content:space-between;align-items:center;
  border-top:1px solid #eee;border-bottom:1px solid #eee;
  .point-right{display:flex;align-items:center;gap:8px;.point-desc{color:#ff7c00;}}
}
.coupon-row{
  margin:0 16px;padding:14px 0;display:flex;justify-content:space-between;align-items:center;
  border-bottom:1px solid #eee;
  .coupon-right{display:flex;align-items:center;gap:8px;.coupon-text{color:#ff7c00;}.red-text{color:#f53f3f;}}
}
.pay-title{margin:22px 16px 12px;font-size:22px;font-weight:500;}
.pay-list{margin:0 16px;
  .pay-item{display:flex;align-items:center;padding:15px 0;border-bottom:1px solid #eee;
    .pay-name{flex:1;font-size:19px;margin-left:12px;}
  }
}
.submit-fixed-bar{
  position:fixed;bottom:0;left:0;width:100%;background:#195abc;
  display:flex;align-items:center;justify-content:flex-end;
  padding:14px 16px;box-sizing:border-box;
  .total-price{color:#fff;font-size:22px;margin-right:auto;}
  :deep(.van-button){background:transparent;border:none;color:#fff;font-size:20px;}
}
</style>