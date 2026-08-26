# AI‑Mental‑Health‑Assistant
> 📌 本项目为**个人学习实践Demo项目**，主要用来验证大模型AI应用全栈开发流程，仅作技术学习演示，**不用于线上生产使用**。

## 项目核心亮点
- **全栈AI心理陪伴原型**：基于 Spring Boot 3 + Vue3 前后端分离架构，实现面向大学生的AI心理对话、情绪日记、心理知识库以及运营管理后台，用于大模型应用方案验证。
- **可配置化大模型接入**：基于 Spring AI OpenAI兼容协议对接 DeepSeek‑V3，将API‑Key、接口地址、模型名称配置化管理，支持开启Tool‑Calling，可快速切换其他兼容大模型服务。
- **场景化Prompt工程**：通过 PromptManage统一管理系统提示词，定义心理陪伴角色、沟通风格与危机识别规则；识别到心理高危内容时，输出关心提示并引导用户寻求专业心理援助。
- **多轮对话会话管理**：依托 Spring AI ChatMemory维护消息窗口，通过 `conversationId` 实现会话隔离；业务层将会话消息持久化MySQL，实现对话历史保存与回放。
- **SSE流式对话交互**：后端采用 Reactor Flux + ServerSentEvent 分片推送大模型输出内容；前端使用 fetch‑event‑source 实现打字机效果，支持对话结束回调、主动中止生成。
- **会话完整生命周期管控**：实现会话创建、有效期控制、消息去重、消息计数、会话删除、时长统计等能力，完成用户与AI对话消息落库存储。
- **无状态身份认证体系**：整合 Spring Security + JWT 完成登录鉴权，Token有效期可配置，用户密码使用 BCrypt加密；自定义认证过滤器对业务接口做权限保护。
- **双角色权限管控**：区分普通用户、管理员两类角色；后端配置接口白名单，对受保护接口统一鉴权；前端通过路由守卫控制页面菜单访问权限。
- **会话情绪自动分析**：对话结束后调用大模型自动输出情绪分析结果，包含主情绪、情绪评分、风险等级、安抚建议与风险提示，支撑后台可视化展示。
- **AI情绪日记结构化解析**：用户填写情绪评分、压力、睡眠等信息，大模型输出结构化情绪研判、风险评估以及可落地的改善建议。
- **心理健康知识库运营模块**：支持文章分类管理、富文本编辑、封面上传，实现草稿‑发布‑下线状态流转，统计文章阅读量，搭建科普内容管理能力。
- **运营数据可视化看板**：基于 ECharts 展示情绪趋势、用户活跃度、咨询会话统计等指标，汇总用户、会话、情绪日记核心统计数据，辅助运营分析。
- **对话记录回溯能力**：管理后台可查看会话基础信息，完整回放用户与AI的全部对话记录，便于会话效果复盘。
- **统一业务异常处理**：封装统一返回体 Result、ResultCode，增加全局异常捕获、参数校验；前端Axios拦截器统一处理业务状态码，未登录场景自动跳转登录页。
- **前端交互细节优化**：支持Markdown渲染、打字动画、Enter发送/Shift+Enter换行、输入字数限制、异常兜底提示、会话历史预览，优化对话使用体验。
- **清晰分层代码结构**：项目按 controller、service、mapper、entity、config、dto分层；AI服务、Prompt管理、业务逻辑相互解耦，方便后续迭代扩展。


## 本地运行说明
1. 后端环境：JDK17 + MySQL8，导入数据库脚本，在配置文件填写数据库连接信息与DeepSeek API Key。
2. 前端环境：Vue3，安装依赖后启动。
3. ⚠️本项目仅原型演示，不建议直接用于生产部署。


## 项目技术架构
<img width="2100" height="1300" alt="心理健康AI助手技术架构全景" src="https://github.com/user-attachments/assets/f5e1aad0-ec36-41b5-8af5-86304a601a49" />

## 项目演示

### 1.前台页面
<img width="1917" height="858" alt="image" src="https://github.com/user-attachments/assets/3a32e1bf-4edc-4e38-a5fa-8920dd34a925" />
<img width="1910" height="905" alt="image" src="https://github.com/user-attachments/assets/4d12c2f9-58ad-4a18-8581-562126e49949" />
<img width="1907" height="877" alt="image" src="https://github.com/user-attachments/assets/e12e1e0e-a454-4978-9aef-7171cb3383b5" />
<img width="1912" height="875" alt="image" src="https://github.com/user-attachments/assets/82182de2-c109-4008-a9fe-c6d00714b590" />
<img width="1917" height="865" alt="image" src="https://github.com/user-attachments/assets/da18da38-8870-4c07-853e-ed7b26b72734" />
<img width="1907" height="873" alt="image" src="https://github.com/user-attachments/assets/3d3c87e0-74a5-4757-9198-0839f41e54ab" />
<img width="1181" height="825" alt="image" src="https://github.com/user-attachments/assets/285215f0-2bf5-4030-b479-4f2f25b658bb" />










