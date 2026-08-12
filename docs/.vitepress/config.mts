import { defineConfig } from 'vitepress'

export default defineConfig({
  // 网站标题、简介，改成你自己的
  title: "我的专属网页",
  description: "我的第一个开源静态主页",
  base: "/",
  themeConfig: {
    //顶部导航栏
    nav: [
      { text: "首页", link: "/" },
      { text: "使用指南", link: "/guide/" }
    ],
    //顶部搜索框开启
    search: {
      provider: 'local'
    }
  }
})