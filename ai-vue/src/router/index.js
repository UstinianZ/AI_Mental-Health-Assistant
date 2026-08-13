import {createRouter, createWebHistory} from 'vue-router'
import BackendLayout from '@/components/BackendLayout.vue'
import AuthLayout from '@/components/AuthLayout.vue'
import FrontendLayout from '@/components/FrontendLayout.vue'

//路由配置(使用嵌套路由) 后台
const backendRoutes = [
    {
        path: '/back',
        redirect:'/back/dashboard',
        component: BackendLayout,
        children: [
            {
                path: 'dashboard',
                component: () => import('@/views/dashboard.vue'),
                meta:{
                    title:'数据分析', 
                    icon:'PieChart'
                }
            },
            {
                path: 'knowledge',
                component: () => import('@/views/knowledge.vue'),
                meta:{
                    title:'知识文章', 
                    icon:'ChatLineSquare'
                }
            },
            {
                path: 'consultations',
                component: () => import('@/views/consultations.vue'),
                meta:{
                    title:'咨询记录', 
                    icon:'Message'
                }
            } ,
            {
                path: 'emotional',
                component: () => import('@/views/emotional.vue'),
                meta:{
                    title:'情感日志', 
                    icon:'User'
                }
            }
        ]
    },
    {
        path:'/auth',
        component: AuthLayout,
        children:[
            {
                path:'login',
                component: () => import('@/views/login.vue'),
                meta:{
                    title:'登录', 
                    
                }
            },
            {
                path:'register',
                component: () => import('@/views/register.vue'),
                meta:{
                    title:'注册', 
                }
                
            }
        ]
    }
]
// 前台路由配置
const frontendRoutes = [
    {
        path:'/',
        component: FrontendLayout,
        children: [
            {
                path:'',
                component: () => import('@/views/home.vue'),
                meta:{
                    title:'首页', 
                    icon:'Home'
                }
            },
            {
                path:'consultation',
                component: () => import('@/views/consultation.vue'),
                meta:{
                    title:'AI咨询', 
                    icon:'Message'
                }
            },
            {
                path:'emotion-diary',
                component: () => import('@/views/emotionDiary.vue'),
                meta:{
                    title:'情绪日志', 
                    icon:'User'
                }
            },
            {
                path:'knowledge',
                component: () => import('@/views/frontendKnowledge.vue'),
                meta:{
                    title:'知识库', 
                    icon:'ChatLineSquare'
                }
            },
            {
                path: '/knowledge/article/:id',
                component: () => import('@/views/articleDetail.vue'),
                props: true,
                meta:{
                    title:'文章详情', 
                    icon:'ChatLineSquare'
                }
            }

            
        ]
    }
]


//创建一个router实例
const router = createRouter({
    history: createWebHistory(),
    // 将前台的路由配置合并到后台路由配置中，对于数组的合并，使用...运算符展开数组（扩展运算符）
    routes: [...backendRoutes, ...frontendRoutes]
})

// 路由前置守卫
router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('token')
    // 当前用户
    if (token) {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'))
        // 如果是后台页面 ，那么直接放行
        if(userInfo.userType === 2){
            if(to.path.startsWith('/back')){
                next()
            }else{
                next('/back/dashboard')
            }
        }else{ if(userInfo.userType === 1){   
            // 如果是普通用户，只能够访问前台路由
            if(to.path.startsWith('/back') || to.path.startsWith('/auth')){
                next('/')
            }else{
                next()
            }
        }
    }}else{
        if(to.path.startsWith('/back')){
            // 如果是访问后台页面，那么跳转到登录页
            next('/auth/login')
        }else{
            // 如果是访问其他页面，那么直接放行
            next()
        }
    }
})

//导出router实例
export default router