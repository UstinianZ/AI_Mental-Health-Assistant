import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAdminStore = defineStore('admin', () => {
    //响应式的状态，要通过ref函数创建
    const isCollapse = ref(false)

    const toggleCollapse = () => {
        isCollapse.value = !isCollapse.value
    }

    return {
        isCollapse,
        toggleCollapse
    }
})
