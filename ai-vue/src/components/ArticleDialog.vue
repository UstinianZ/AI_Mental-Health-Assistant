<template>
    <el-dialog 
        :title="isEdit ? '编辑文章' : '新增文章'"  
        v-model="dialogVisible"
        width="50%" 
        @close="handleClose"
    >   
        <el-form :model="formData" :rules="rules" ref="formRef" label-width="120px"> 
            <el-form-item label="文章标题" prop="title">
                <el-input v-model="formData.title" placeholder="请输入文章标题" maxlength="200" show-word-limit clearable/>
            </el-form-item>
            <el-form-item label="所属分类" prop="categoryId">
                <el-select v-model="formData.categoryId" placeholder="请选择分类" clearable>
                    <el-option v-for="item in props.categories" :key="item.value" :label="item.label" :value="item.value" />
                </el-select>
            </el-form-item>
            <el-form-item label="文章摘要" prop="summary">
                <el-input v-model="formData.summary" placeholder="请输入文章摘要（可选）" maxlength="1000" type="textarea" :rows="4" show-word-limit />
            </el-form-item>
            <el-form-item label="标签" prop="tags">
                <el-select v-model="formData.tagArray" placeholder="请输入标签" multiple filterable allow-create style="width: 100%;" >
                    <el-option v-for="tag in commonTags" :key="tag" :label="tag" :value="tag" />
                </el-select>
            </el-form-item>
            <el-form-item label="封面图片">
                <div class="cover-upload">
                    <el-upload
                        class="avatar-uploader"
                        action="#"
                        :before-upload="beforeUpload"
                        :http-request="handleUplodRequest"
                        :show-file-list="false"
                        accept="image/*"
                        >
                           <div v-if="!imgUrl" class="cover-placeholder">
                                <p>点击上传封面图片</p>
                           </div>
                           <img v-else :src="imgUrl" class="cover-image" alt="封面图片">
                    </el-upload>
                    <div v-if="imgUrl" class="cover-remove">
                        <el-button type="danger" @click="handleRemove" size="mini">移除封面</el-button>
                    </div>
                </div>
            </el-form-item>
            <el-form-item label="文章内容" prop="content">
                <RichTextEditor
                    v-model="formData.content"
                    placeholder="请输入文章内容，支持富文本格式\n\n可以使用加粗、斜体、列表、标题等格式来丰富文章内容"
                    :max-char-count="5000"
                    @change="handleContentChange"
                    @created="handleEditorCreated"
                    min-height="400px"  />
            </el-form-item>
        </el-form>
        <div v-if="btnPreview">
            <h3>内容预览</h3>
            <div v-html="formData.content"></div>
        </div>
        <template #footer>
            <el-button  @click="btnPreview = !btnPreview">{{btnPreview.value ? '取消预览' : '预览效果'}}</el-button>
            <el-button  @click="handleClose">取消</el-button>
            <el-button  @click="handleSubmit" :loading="loading" type="primary">{{isEdit ? '更新' : '新增文章'}}</el-button>
        </template>
    </el-dialog>
</template>
<script setup>
import { ref, reactive, computed, nextTick, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { uploadFile, createArticle, updateArticle } from '@/api/admin'
import { fileBaseUrl } from '@/config/index.js'
import RichTextEditor from './RichTextEditor.vue'



const props = defineProps({
    modelValue: {
        type: Boolean,
        default: false
    },
    categories: {
        type: Array,
        default: () => []
    },
    article: {
        type: Object,
        default: null
    },
})

const emit = defineEmits(['update:modelValue', 'success'])

const dialogVisible = computed({
    get(){
        return props.modelValue
    },
    set(val){
        emit('update:modelValue', val)
    }
})

const isEdit = computed(() => !!props.article?.id )

// 监听编辑数据变化
watch(() => props.article, (newVal) => {
    if(newVal){
        nextTick(() => {
            Object.assign(formData, newVal)    
             // 使用现有ID
            businessId.value = newVal.id
            // 封面的URL
            imgUrl.value = fileBaseUrl + newVal.coverImage
        })
       
    }
})

const handleClose = () => {
    // 关闭弹窗时，清空表单数据
    formRef.value.resetFields()
    // 重置ID
    businessId.value = null
    // 重置封面图片和数据
    handleRemove()
    // 清空标签
    formData.tagArray = []
    // 重置分类为默认值
    formData.categoryId = null
    emit('update:modelValue', false)
}

// 表单数据
const formData = reactive({
    "title": '',
    "content": '',
    "coverImage": '',
    "categoryId": 1, 
    "summary": '',
    "tags": ' ',
    "id": ''
})

const rules = reactive({
    title: [
        { required: true, message: '请输入文章标题', trigger: 'blur' },
        { max: 200, message: '文章标题最多200个字符', trigger: 'blur' }
    ],
    categoryId: [
        { required: true, message: '请选择分类', trigger: 'change' }
    ],
    content: [
        { required: true, message: '请输入文章内容', trigger: 'blur' },
        { max: 5000, message: '文章内容至少1最多5000个字符', trigger: 'blur' }
    ]
})
const commonTags = [
  '情绪管理', '焦虑', '抑郁', '压力', '睡眠', 
  '冥想', '正念', '放松', '心理健康', '自我成长',
  '人际关系', '工作压力', '学习方法', '生活技巧'
]

// 上传封面图片
const imgUrl = ref('')
const beforeUpload = (file) => {
    // 针对上传的文件进行校验的
    console.log(file)
   const isImage = file.type.startsWith('image/')  // 校验文件类型是否为图片
   const isLt5M = file.size / 1024 / 1024 <  5 // 校验文件大小
   if (!isImage){
        ElMessage.error('请上传图片文件')
        return false
   }
   if (!isLt5M){
        ElMessage.error('上传图片大小不能超过5MB')
        return false
   }
   return true
}

// 上传封面图片请求,把文件发送给后端
const businessId = ref(null)
const handleUplodRequest = async ({file}) => {
    //UUID 生成一个随机的UUID
    businessId.value = crypto.randomUUID()
    const fileRes = await uploadFile(file, {
        businessId: businessId.value,
    })
    console.log(fileRes)

    // 拼接完整的图片地址
    imgUrl.value = fileBaseUrl + fileRes.filePath 
    // 传给后端的数据(相对路径)，赋值给表单数据
    formData.coverImage = fileRes.filePath

}
// 移除封面图片
const handleRemove = () => {
    imgUrl.value = ''
    // 清空表单数据中的封面图片路径
    formData.coverImage = ''
}

//富文本
const handleContentChange = (data) => {
    console.log(data, '富文本内容')
    formData.content = data.html
    
}

const editorInstance = ref(null)
const handleEditorCreated = (editor) => {
    editorInstance.value = editor
    // 编辑
    if(formData.content && editor){
        nextTick(() => {
            editor.setHtml(formData.content)
        })
    }
}
// 预览效果
const btnPreview = ref(false)

// 提交表单
const formRef = ref()
const loading = ref(false)
const handleSubmit = () => {
    formRef.value.validate((valid, fields) => {
        if(valid){
            loading.value = true
        } 
        console.log(formData, 'formData')
        const submitData = {
            ...formData,
            tags: formData.tagArray.join(','),
        }
        delete submitData.tagArray

        if(!isEdit.value){
            // 新增
            submitData.id = businessId.id
            createArticle(submitData).then(res => {
                loading.value = false
                emit('success')
            })
        }else{
            // 编辑
            updateArticle(props.article.id, submitData).then(res => {
                loading.value = false
                emit('success')
            })
        }
    })
}
</script>
<style lang="scss" scoped>
.cover-placeholder{
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 200px;
    height: 120px;
    color: #8b949e;
    background: #f6f8fa;
}
.cover-image{
    width: 200px;
    height: 120px;
   display: block;
}
</style>