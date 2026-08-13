<!-- 封装表单组件 -->
<template>
    <el-form ref="ruleFormRef" :model="formData">
        <el-row :gutter="24">
            <template v-for="item in formItemAttrs" :key="item.prop">
                <el-col v-bind="item.col">
                    <el-form-item :label="item.label" :prop="item.prop">
                            <!-- 渲染时应该先判断是哪个内容 -->
                        <component v-model="formData[item.prop]" :is="isComp(item.comp)" :placeholder="item.placeholder">
                            <template v-if="item.comp === 'select'">
                                <el-option label="全部" value=""></el-option>
                                <el-option 
                                    v-for="opt in item.options"
                                    :key="opt.value"
                                    :label="opt.label" 
                                    :value="opt.value"></el-option>
                        </template>
                        </component>
                    </el-form-item>
                </el-col>
            
        </template>
        </el-row>
        <el-row :gutter="10">
            <el-button type="primary" @click="handleSearch">查询</el-button>
            <el-button  @click="handleReset(ruleFormRef)">重置</el-button>
        </el-row>
    </el-form>
</template>
<script setup>
import { ref, reactive, computed } from 'vue'

const props = defineProps({
    formItem: {
        type: Array,
        default: () => []
    }
})
const emit = defineEmits(['search'])

// xs	<768px 响应式栅格数或者栅格属性对象	
// sm	≥768px 响应式栅格数或者栅格属性对象	
// md	≥992px 响应式栅格数或者栅格属性对象	
// lg	≥1200px 响应式栅格数或者栅格属性对象	
// xl	≥1920px 响应式栅格数或者栅格属性对象
const formItemAttrs = computed(() => {
    const {formItem} = props
    formItem.forEach(item =>{
        item.col = {xs: 24, sm: 12, md: 8, lg: 6, xl: 6}
    })

    return formItem
})

// 表单数据
const ruleFormRef = ref()
const formData = reactive({})
const isComp = (comp) => {
    return{
        input: 'el-input',
        select: 'el-select'
    }[comp]
}

// 查询方法
const handleSearch = () => {
    // console.log(formData)
    emit('search', formData)
}

// 重置方法-清空表单数据 
const handleReset = (formEl) => {
    // 先重置表单，然后再触发查询
    if (!formEl) return
    formEl.resetFields()
    emit('search', formData)
}
</script>