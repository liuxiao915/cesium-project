import Vue from 'vue'
import Router from 'vue-router'
import routes from "./routers"

Vue.use(Router)

export const constantRouterMap = [{
        path: '/',
        redirect: "/basiccategorylist",
    }, {
        path: '/basiccategorylist',
        name: "basiccategorylist",
        component: () =>
            import ('@/views/AppLayout/BasicCategoryList'),
        meta: {
            title: "基础实例"
        }
    },
    ...routes
]

export default new Router({
    mode: "history",
    routes: constantRouterMap
})