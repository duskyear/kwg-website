# POCKET_GUIDE.md

## 1. 用途

这是一份极简口袋版流程卡。  
只保留日常最常用的调用方式和判断规则。

适合：
- 日常快速调用
- 临时提醒当前该做什么
- 不想翻完整文档时快速查阅

---

## 2. 主流程

```text
计划
→ OpenSpec
→ 一审
→ 实现
→ 二审
→ 跑通本机 / 整理 API
→ 三审
→ 生产治理
```

---

## 3. 阶段调用

### 1. 计划阶段

```text
先进入计划阶段，不要实现。
请按项目 harness 的计划模式梳理这个需求，先给出 objective / scope / non-scope / acceptance criteria / task breakdown / risks。
```

### 2. OpenSpec 阶段

```text
现在进入 OpenSpec 阶段。
请基于已确认的计划文本生成 proposal / specs / design / tasks，调用 OpenSpec CLI。
```

### 3. 开工前一审

```text
现在做开工前一审。
按项目 review gate 执行，不要开始实现。
```

### 4. 实现主阶段

```text
现在进入实现主阶段。
一次只做一个任务或一个小批次，按项目 harness 执行，完成后做最小必要验证并按固定格式汇报。
```

固定汇报格式：
1. current task
2. files changed
3. validation run
4. result
5. remaining risks / next step

### 5. 中途二审

```text
现在暂停实现，做中途二审。
按项目 review gate 检查目标对齐、范围控制、方案一致性和阻塞风险。
```

### 6. 运行环境阶段

```text
现在进入运行环境阶段。
请识别项目，建立本机运行环境，跑通核心流程，并整理 API 暴露信息。
```

### 7. 跑通后三审

```text
现在做本机跑通后的完成度审查。
按项目 review gate 执行，不要继续实现新内容。
```

### 8. 生产级治理阶段

```text
现在进入生产级治理阶段。
围绕稳定性、鉴权、部署、日志治理展开，不要回头重开大范围功能开发。
```

---

## 4. Skill 触发速查

```text
bug / test fail / build fail / 异常行为
→ systematic-debugging

功能实现 / 行为修改 / bugfix
→ test-driven-development

准备宣称“已完成 / 已修复 / 已通过 / 可交付”
→ verification-before-completion

已有批准计划，且任务可独立拆分
→ 可选 subagent-driven-development
```

---

## 5. 三条硬规则

- 没有验证，不算完成。
- 不要静默扩 scope。
- 遇到高风险改动先停下确认。

高风险改动包括：
- adding major dependencies
- changing architecture significantly
- changing database schema
- changing public APIs
- making unrelated cleanup/refactors

---

## 6. 最短版

```text
先聊需求，不实现
→ OpenSpec 出 proposal/spec/design/tasks
→ 一审，没过不做
→ 实现期一次只做一个小批次
→ 每步最小验证 + 固定5项汇报
→ 中途二审查偏航
→ 单开子agent跑通本机、整理API
→ 跑通后三审判定是否真完成
→ 最后再做稳定性/鉴权/部署/日志治理
```
