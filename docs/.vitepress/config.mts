import { defineConfig } from 'vitepress'

export default defineConfig({
  // 网站标题、简介，改成你自己的
  title: "ice网页",
  description: "静态主页",
  base: "/",
  themeConfig: {
    //顶部导航栏
    nav: [
      { text: "首页", link: "/" },
      { text: "使用指南", link: "/guide/"},
      {text: '资源下载', link: '/resource/'}
      
    ],
    //顶部搜索框开启
    search: {
      provider: 'local'
    }
  }
})