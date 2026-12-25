<template>
  <header class="topbar">
    <div class="topbar-inner">
      <RouterLink class="brand" to="/">
        <span class="brand-icon">学</span>
        <span>校园学习助手</span>
      </RouterLink>

      <nav class="nav-links">
        <RouterLink to="/" exact-active-class="active">首页</RouterLink>
        <RouterLink to="/courses" active-class="active">课程资料</RouterLink>
        <RouterLink to="/todos" active-class="active">学习清单</RouterLink>
        <RouterLink to="/profile" active-class="active">个人中心</RouterLink>
      </nav>
    </div>
  </header>
</template>
