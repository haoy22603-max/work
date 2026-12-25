# 校园学习助手（Vue 3 + Vite）

这是一个适合初学者的 Vue 单页 Web 应用示例，按照作业红色重点完成：

1. 使用 npm 管理依赖，项目基于 Vite 创建和运行。
2. 使用 Vue Router 实现 4 个页面模块：首页、课程资料、学习清单、个人中心。
3. 使用 Vue 组件拆分页面，例如顶部导航栏和页脚。
4. 使用 `v-if`、`v-for`、`v-model`、`@click`、`:class` 等常见指令。
5. 使用 Axios 请求 `public/data/courses.json`，在课程资料页面展示数据。

## 一、运行环境

电脑需要先安装 Node.js（建议使用 Node.js 18 或更高版本）和 npm。

## 二、启动项目

1. 解压项目压缩包。
2. 使用 VS Code 或 IntelliJ IDEA 打开 `vue-campus-app` 文件夹。
3. 在软件的终端（Terminal）中执行：

```bash
npm install
npm run dev
```

4. 终端出现本地访问地址后，按住 Ctrl 点击地址，或复制到浏览器打开。一般是 `http://localhost:5173/`。

## 三、打包检查

```bash
npm run build
```

成功后会生成 `dist` 文件夹。

## 四、项目目录

```text
vue-campus-app/
├─ public/
│  └─ data/courses.json       # 课程资料数据
├─ src/
│  ├─ api/course.js           # Axios 请求
│  ├─ components/             # 公共组件
│  ├─ router/index.js         # 路由配置，4 个页面
│  ├─ views/                  # 4 个页面模块
│  ├─ App.vue                 # 页面总布局
│  ├─ main.js                 # 项目入口
│  └─ style.css               # 页面样式
├─ index.html
├─ package.json
└─ vite.config.js
```

## 五、提交前需要修改

作业要求文件夹使用“学号+姓名拼音”命名。请把最外层文件夹 `vue-campus-app` 改成自己的学号和姓名拼音，例如 `20260001-zhangsan`。不要改动里面的文件夹结构。

## 六、本次运行检查与修复（2026-12-24）

- 已验证：`npm install`、`npm run build` 成功；首页、课程资料（Axios 请求 4 门课程）、学习清单（添加/勾选/删除、刷新后 localStorage 保留）、个人中心（保存、刷新后保留）均正常，控制台无报错，手机宽度无横向溢出。
- 修复 1：路由改为 hash 模式（`createWebHashHistory`），打包后刷新子页面或直接打开站点文件夹不再 404。
- 修复 2：Vite `base: './'` + 课程接口使用 `import.meta.env.BASE_URL` 拼接，dist 放到任意目录都能加载资源和课程 JSON。
- 修复 3：移除 Google Fonts 外部字体引用，改用系统字体，离线/校园网环境也能正常显示且无控制台报错。
- 修复 4：个人中心保存后再次修改字段时，自动隐藏“资料已保存”提示。
- 提交前仍需把最外层文件夹改名为“学号+姓名拼音”。
