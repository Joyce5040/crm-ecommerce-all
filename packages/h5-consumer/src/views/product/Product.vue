<template>
<div class="goods-page">
  <!--顶部到店/预约标签-->
  <van-tabs v-model="activeTopTab" class="top-tab">
    <van-tab title="到店"/>
    <van-tab title="预约"/>
  </van-tabs>

  <!--门店信息卡片-->
  <div class="shop-card">
    <div class="shop-left">
      <div class="shop-name">致妍·美丽·美肤养生馆</div>
      <div class="shop-address">新华路88号商场3F</div>
      <div class="shop-time">🕒09:00-21:00 &nbsp; 📞18465734452</div>
    </div>
    <van-icon name="phone-o" size="24" color="#165DFF"/>
  </div>

  <!--搜索框-->
  <van-search placeholder="请输入商品名字" class="search-input"/>

  <!--分类标签：经典项目/热门推荐/分销商品-->
  <van-tabs v-model="activeCateTab" class="cate-tab">
    <van-tab title="经典项目"/>
    <van-tab title="热门推荐"/>
    <van-tab title="分销商品"/>
  </van-tabs>

  <!--左右布局：左侧分类 + 右侧商品列表-->
  <div class="content-wrap">
    <!--左侧竖分类-->
    <div class="left-cate">
      <div
        class="cate-item"
        v-for="(item,idx) in leftCateList"
        :key="idx"
        :class="{active:idx===activeCateIdx}"
        @click="activeCateIdx=idx"
      >{{item.name}}</div>
    </div>
    <!--右侧商品列表-->
    <div class="right-goods">
      <div class="goods-item" v-for="item in goodsList" :key="item.id">
        <van-icon name="share-o" class="share-icon"/>
        <div class="goods-img"></div>
        <div class="goods-info">
          <div class="goods-name">{{item.name}}</div>
          <div class="goods-desc">{{item.desc}}</div>
          <div class="price-row">
            <span class="price">¥{{item.price}}</span>
            <div class="num-box">
              <van-button size="small" round plain icon="minus-o" @click="subNum(item)" :disabled="item.num<=0"/>
              <span class="num">{{item.num}}</span>
              <van-button size="small" round type="primary" icon="plus-o" @click="addNum(item)"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!--底部悬浮栏：优惠券+合计+去结算-->
  <div class="bottom-bar">
    <div class="coupon-btn">优惠券</div>
    <div class="total-price">¥{{totalMoney}}</div>
    <van-button type="primary" @click="goConfirm">去结算</van-button>
  </div>

  <!--底部Tab路由导航-->
  <van-tabbar route class="footer-tab">
    <van-tabbar-item icon="home-o" to="/">首页</van-tabbar-item>
    <van-tabbar-item icon="shopping-cart-o" to="/product">商品</van-tabbar-item>
    <van-tabbar-item icon="orders-o" to="/order">订单</van-tabbar-item>
    <van-tabbar-item icon="user-o" to="/user">我的</van-tabbar-item>
  </van-tabbar>
</div>
</template>

<script setup lang="ts">
import {ref,computed} from 'vue'
import {useRouter} from 'vue-router'
const router = useRouter()

//顶部到店预约
const activeTopTab = ref(0)
//头部项目分类tab
const activeCateTab = ref(0)
//左侧分类选中
const activeCateIdx = ref(0)
//左侧分类数据
const leftCateList = ref([
  {name:'推荐'},
  {name:'电子产品'},
  {name:'家居用品'},
  {name:'服装鞋帽'},
  {name:'食品饮料'},
  {name:'个护美妆'},
  {name:'运动户外'}
])
//商品列表
const goodsList = ref([
  {id:1,name:'致润娃娃',desc:'这里是商品的描述...',price:299,num:1},
  {id:2,name:'眼周蛋白',desc:'这里是商品的描述...',price:169,num:0}
])

//商品增减
const addNum = (item:any)=>item.num++
const subNum = (item:any)=>{if(item.num>0)item.num--}

//计算选中商品总价
const totalMoney = computed(()=>{
  let sum = 0
  goodsList.value.forEach(item=>{
    sum += item.price * item.num
  })
  return sum
})

//去结算跳转确认订单（路径：/confirmOrder）
const goConfirm = ()=>{
  router.push('/Order/ConfirmOrder')
}
</script>

<style scoped lang="scss">
.goods-page{
  min-height:100vh;
  background:#fff;
  padding-bottom:110px;
}
//顶部到店预约
.top-tab{
  --van-tabs-line-color:#165DFF;
  --van-tabs-active-text-color:#165DFF;
}
//门店卡片
.shop-card{
  margin:12px 16px;
  padding:16px;
  border:1px solid #eee;
  border-radius:12px;
  display:flex;
  justify-content:space-between;
  align-items:center;
  .shop-left{
    .shop-name{
      font-size:20px;
      font-weight:600;
      margin-bottom:6px;
    }
    .shop-address{
      font-size:15px;
      color:#666;
      margin-bottom:6px;
    }
    .shop-time{
      font-size:14px;
      color:#777;
    }
  }
}
//搜索
.search-input{
  padding:0 16px;
}
//头部分类tab
.cate-tab{
  --van-tabs-line-color:#165DFF;
  --van-tabs-active-text-color:#165DFF;
}
//左右主体
.content-wrap{
  display:flex;
  min-height:calc(100vh - 420px);
}
//左侧分类
.left-cate{
  width:24%;
  background:#f7f8fa;
  .cate-item{
    padding:18px 6px;
    text-align:center;
    font-size:16px;
    &.active{
      background:#fff;
      border:1px solid #165DFF;
      color:#fff;
    }
  }
}
//右侧商品
.right-goods{
  flex:1;
  padding:12px;
  overflow-y:auto;
  .goods-item{
    background:#fff;
    border:1px solid #eee;
    border-radius:12px;
    padding:12px;
    margin-bottom:12px;
    position:relative;
    display:flex;
    gap:12px;
    .share-icon{
      position:absolute;
      top:10px;
      right:10px;
      font-size:20px;
    }
    .goods-img{
      width:90px;
      height:90px;
      background:#f5f5f5;
      border-radius:8px;
      flex-shrink:0;
    }
    .goods-info{
      flex:1;
      .goods-name{
        font-size:18px;
        margin-bottom:4px;
      }
      .goods-desc{
        font-size:14px;
        color:#999;
        margin-bottom:8px;
      }
      .price-row{
        display:flex;
        justify-content:space-between;
        align-items:center;
        .price{
          font-size:20px;
          color:#ff7d00;
          font-weight:600;
        }
        .num-box{
          display:flex;
          align-items:center;
          gap:8px;
          .num{
            width:26px;
            text-align:center;
          }
        }
      }
    }
  }
}
//底部结算栏
.bottom-bar{
  position:fixed;
  bottom:50px;
  left:0;
  width:100%;
  display:flex;
  align-items:center;
  background:#fff;
  .coupon-btn{
    width:32%;
    background:#165DFF;
    color:#fff;
    text-align:center;
    padding:14px 0;
    border-top-right-radius:0;
    border-bottom-right-radius:0;
    font-size:17px;
  }
  .total-price{
    flex:1;
    text-align:center;
    font-size:24px;
    font-weight:bold;
  }
  :deep(.van-button){
    border-top-left-radius:0;
    border-bottom-left-radius:0;
    padding:14px 20px;
    font-size:17px;
  }
}
//底部导航
.footer-tab{
  position:fixed;
  bottom:0;
  left:0;
  width:100%;
}
</style>