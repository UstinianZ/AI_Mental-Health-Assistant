## 项目核心亮点

- **全栈 AI 心理健康助手**：基于 Spring Boot 3 + Vue 3 前后端分离架构，面向大学生提供 AI 心理陪伴咨询、情绪日记、心理健康知识库和后台运营管理的一体化平台。
- **DeepSeek-V3 大模型接入**：通过 Spring AI 的 OpenAI 兼容协议接入 DeepSeek-V3，模型名、API Key、Base URL 全部配置化，并开启 Tool Calling 能力，可低成本替换任意兼容模型。
- **专业心理支持提示词工程**：系统提示词统一收口在 PromptManage 管理，定义咨询师角色、共情倾听原则、回复风格与危机识别规则，检测到高危信号时优先表达关心并引导寻求专业帮助。
- **多轮会话记忆机制**：基于 Spring AI ChatMemory 维护 30 条消息窗口，按 conversationId 隔离不同会话，在长对话中保持上下文连贯，避免历史信息丢失。
- **SSE 流式对话协议**：后端使用 Reactor Flux + ServerSentEvent 实时推送回答分片，前端基于 fetch-event-source 边收边渲染，支持打字动画、完成事件和主动中止生成。
- **会话全生命周期管理**：覆盖会话创建、24 小时有效期、初始消息去重、消息计数、用户消息与 AI 回复落库、会话列表、历史回放、删除和时长统计的完整链路。
- **JWT 无状态鉴权**：Spring Security + JWT 实现无状态认证，Token 有效期配置化，密码采用 BCrypt 加密，认证过滤器统一保护受保护接口。
- **双端角色与路由守卫**：普通用户与管理员双角色体系，前端按角色做路由守卫与菜单权限，后端配置公开接口白名单并对其余接口全量鉴权。
- **情绪花园实时分析**：AI 对话结束后自动生成会话情绪分析，以主情绪、情绪评分、强度指示、风险等级（正常、关注、预警、危机）、温暖建议、治愈行动和风险提示组成可视化反馈。
- **AI 情绪日记分析**：支持 1-10 分情绪评分、8 类情绪选择、情绪触发因素、睡眠质量与压力水平记录，AI 返回主情绪、情绪强度、正负性、风险等级、专业建议与改善建议的结构化分析。
- **心理健康知识库**：分类树管理文章，富文本编辑与封面上传，草稿、发布、下线状态流转，阅读量统计和推荐阅读，形成完整的心理健康科普内容运营链路。
- **数据看板运营分析**：基于 ECharts 呈现情绪趋势、咨询活动统计与用户活跃度趋势，配合总用户数、情绪日记数、咨询会话数和平均情绪等核心指标，支撑运营决策。
- **咨询记录全链路可回溯**：后台可按会话查看用户昵称、开始时间与消息数量，并逐条回放用户和 AI 的完整对话，便于服务质量检查与危机情况跟踪。
- **统一接口规范与异常处理**：Result、ResultCode 统一响应封装，全局异常处理与参数校验兜底，前端 Axios 拦截器统一处理业务状态码并自动跳转登录页。
- **前端交互体验细节**：Markdown 回复渲染、打字指示器、Enter 发送与 Shift+Enter 换行、500 字限制、错误兜底和会话历史预览，贴近真实在线咨询体验。
- **MySQL 业务数据落库**：用户、咨询会话、咨询消息、情绪日记、知识文章与分类、文件信息等核心数据统一持久化到 MySQL，为多轮对话回溯和运营统计提供可靠数据基础。
- **模块化代码组织**：AiService、DTO、entity、mapper、service、controller、config 分层清晰，提示词、结构化输出、AI 服务与业务服务解耦，便于功能扩展与持续迭代。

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










