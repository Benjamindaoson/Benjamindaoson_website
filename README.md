<div align="center">

# 赖建铭（Benjamin Daoson）

### 高级AI算法工程师（大模型智能体方向）

**智能体系统架构｜长程可靠智能体｜大模型应用与优化**

面向真实业务构建可执行、可恢复、可观测、可评估的智能体系统，并持续探索 LLM 后训练、Agentic RL 与基于经验的智能体优化。

</div>

---

## 技术主线

我关注的不是“做一个聊天机器人”，而是如何让大语言模型成为能够在真实环境中稳定完成复杂任务的智能体系统：

```text
大语言模型
   ↓
Agent Runtime
   ↓
状态 / 上下文 / 记忆 / 工具 / 规划
   ↓
长程任务执行与可靠性治理
   ↓
评估 / 恢复 / 审计 / Human-in-the-loop
   ↓
SFT / 偏好优化 / 强化学习 / Agentic RL
   ↓
持续改进的智能体
```

### 重点方向

- **智能体运行时与系统架构**：State、Context、Memory、Planning、Tool Use、Workflow、Multi-Agent
- **长程任务与可靠性**：Checkpoint、Recovery、Validation、Trace、Evaluation、Rollback、Human-in-the-loop
- **企业级智能体工程**：Tool Governance、权限与副作用控制、模型网关、可观测性、回归评测
- **大模型应用与优化**：Structured Output、Function Calling、SFT、LoRA、偏好优化、强化学习
- **智能体学习**：Agentic RL、Feedback Learning、Experience Learning、策略持续优化

---

## 精选项目

### 1. [Agentic Delivery OS](https://github.com/Benjamindaoson/agentic-delivery-os)

面向 AI 系统交付与治理的 Agent 平台实验，重点关注**确定性任务图、运行时治理、审计、回滚、成本约束与安全学习**，探索如何让复杂 Agent 从 Demo 进入可治理的工程系统。

**关注能力：** Agent Runtime · DAG Execution · Governance · Audit · Rollback · Shadow Mode

### 2. [SalesBoost](https://github.com/Benjamindaoson/SalesBoost)

生产形态的多智能体销售系统，包含动态工作流、FSM 状态管理、多层上下文、模型网关、工具执行与自纠错、合规 Agent、分布式追踪和回归评测等完整工程链路。

**关注能力：** Stateful Agent · Multi-Agent · Dynamic Workflow · Context & Memory · Tool Execution · Evaluation

### 3. [DeepAgent Search](https://github.com/Benjamindaoson/deepagent_search)

基于 DeepAgents 的复杂任务与数据分析 Agent 实验项目。当前公开实现包含主 Agent、数据库专业子 Agent、MySQL 工具调用和自动验收评测，并保留向深度研究、企业数据分析与多源工具扩展的架构空间。

**关注能力：** Deep Agent · Delegation · Tool Use · Text-to-SQL · Evaluation

### 4. [Trajectory-Level Alignment](https://github.com/Benjamindaoson/trajectory-level-alignment)

面向长程推理与多智能体系统的研究型原型，探索**轨迹级目标漂移检测**以及 Continue / Replan / Rollback / Human Override 等运行时纠偏机制。

**关注能力：** Long-Horizon Agent · Reliability · Trajectory Monitoring · Replanning · Alignment

### 5. [AI Agent Engineering Lab](https://github.com/Benjamindaoson/ai-agent-engineering-lab)

系统化的 Agent 工程实验室，覆盖 ReAct、任务执行、工具调用、状态与记忆、Graph Workflow、MCP/A2A、多模态、AgentScope、沙箱与评审等可运行工程实践。

**关注能力：** Agent Engineering · Runtime Concepts · Tooling · Workflow · Evaluation

---

## 能力图谱

| 层级 | 重点能力 |
|---|---|
| **模型层** | LLM API、Prompt、Structured Output、Function Calling、SFT / LoRA、偏好与强化优化 |
| **运行时层** | Goal、State、Context、Memory、Planning、Reflection、Checkpoint |
| **执行层** | Tool Registry、Schema Validation、权限控制、Retry、Recovery、Sandbox |
| **编排层** | LangGraph、DAG、FSM、条件路由、Multi-Agent、任务委派 |
| **可靠性层** | Trace、Evaluation、Regression、Audit、Rollback、Human-in-the-loop |
| **工程层** | Python、FastAPI、PostgreSQL、Redis、Docker、Observability、Cloud |

---

## 技术栈

`Python` · `PyTorch` · `FastAPI` · `LangGraph` · `LangChain` · `DeepAgents` · `Transformers` · `TRL` · `PostgreSQL` · `Redis` · `Docker` · `AWS`

---

## 当前关注

- 企业级 Agent Runtime 与 Agent Framework
- 长程任务执行、失败恢复与可靠性评估
- LLM Post-training：SFT、偏好优化与强化学习
- Agentic RL：从执行轨迹和反馈中持续提升策略
- Self-Improving / Continual Agent Systems

---

<div align="center">

**目标：构建能够在真实环境中可靠执行复杂任务，并通过反馈与经验持续改进的智能体系统。**

</div>
