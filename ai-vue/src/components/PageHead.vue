<template>
    <div class="page-Head">
        <p class="page-title">{{props.title}}</p>
        <div class="actiuon-btn">
            <slot name="buttons"></slot>
        </div>
    </div>
</template>
<script setup>
const props = defineProps({
    title: {
        type: String,
        default: '页面标题'
    }
})
</script>
<style lang="scss" scoped>
.page-Head {
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .page-title {
        font-size: 20px;
        font-weight: #2d3748;
    }
}
</style>