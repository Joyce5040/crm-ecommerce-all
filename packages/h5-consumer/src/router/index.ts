import { createRouter, createWebHistory } from 'vue-router'

// 静态导入（解决空白问题）
import Home from '@/views/home/Home.vue'
import Product from '@/views/product/Product.vue'
import Order from '@/views/order/Order.vue'
import User from '@/views/user/user.vue'
import ConfirmOrder from '@/views/order/ConfirmOrder.vue'

const routes = [
  // 首页
  {
    path: '/',
    component: Home
  },

  // 商品
  {
    path: '/Product',
    component: Product
  },

  // 订单
    {
    path: '/Order',
    component: Order
  },

    // 用户
    {
    path: '/user',
    component: User
  },

  // 确认订单
  {path:'/Order/ConfirmOrder',
    component: ConfirmOrder
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router