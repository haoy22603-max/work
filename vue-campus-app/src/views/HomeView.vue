<template>
  <section>
    <div class="welcome-banner">
      <div>
        <p class="eyebrow">WELCOME TO YOUR CAMPUS</p>
        <h1>让学习安排更简单</h1>
        <p class="banner-text">查看课程资料，记录每日任务，一步一步完成自己的小目标。</p>
        <RouterLink class="primary-button" to="/todos">查看我的学习清单</RouterLink>
      </div>
      <div class="banner-decoration">📚</div>
    </div>

    <div class="section-heading">
      <div>
        <p class="eyebrow">QUICK OVERVIEW</p>
        <h2>功能导航</h2>
      </div>
      <span class="muted">选择一个模块开始使用</span>
    </div>

    <div class="feature-grid">
      <RouterLink to="/courses" class="feature-card">
        <span class="feature-icon blue">📖</span>
        <h3>课程资料</h3>
        <p>查看课程、老师和上课地点</p>
        <span class="card-arrow">进入模块 →</span>
      </RouterLink>
      <RouterLink to="/todos" class="feature-card">
        <span class="feature-icon orange">✓</span>
        <h3>学习清单</h3>
        <p>添加任务，完成后可以勾选</p>
        <span class="card-arrow">进入模块 →</span>
      </RouterLink>
      <RouterLink to="/profile" class="feature-card">
        <span class="feature-icon purple">♙</span>
        <h3>个人中心</h3>
        <p>填写和修改自己的基本信息</p>
        <span class="card-arrow">进入模块 →</span>
      </RouterLink>
    </div>

    <div class="tip-panel">
      <span class="tip-icon">💡</span>
      <div>
        <strong>今日小提示</strong>
        <p>把大任务拆分成小步骤，每完成一项就记录下来。</p>
      </div>
    </div>
  </section>
</template>
