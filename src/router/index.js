import { createRouter, createWebHashHistory } from 'vue-router'
import routesList from "./routers"
export const constantRouterMap = [
    {
        path: '/',
        name: "basiccategorylist",
        component: () =>
            import('@/views/AppLayout/BasicCategoryList'),
        meta: {
            title: "基础实例"
        }
    },
    ...routesList
]
const router = createRouter({
    history: createWebHashHistory(),
    routes: constantRouterMap
})
router.beforeEach((_to, _from, next) => {
    next()
})
export default router