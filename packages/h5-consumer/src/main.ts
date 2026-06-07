import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import pinia from '@/store'


// 全局引入Vant组件 + 样式
import { NavBar, Swipe, SwipeItem, Grid, GridItem, Tabbar, TabbarItem, Icon ,Checkbox, Radio,Tabs,Tab,Search,Button} from 'vant'
import 'vant/lib/index.css'

const app = createApp(App)

app.use(NavBar)
app.use(Swipe)
app.use(SwipeItem)
app.use(Grid)
app.use(GridItem)
app.use(Tabbar)
app.use(TabbarItem)
app.use(Icon)
app.use(Checkbox)
app.use(Radio)
app.use(Tabs).use(Tab).use(Search).use(Button).use(Icon)

app.use(pinia)
app.use(router)
app.mount('#app')