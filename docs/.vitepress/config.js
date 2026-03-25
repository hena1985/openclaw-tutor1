export default {
  title: 'OpenClaw 小白安装教程',
  description: '5 分钟学会安装 OpenClaw，怒省 500 块！',
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '第一章', link: '/chapter1' },
      { text: '第二章', link: '/chapter2' },
      { text: '第三章', link: '/chapter3' },
    ],

    sidebar: {
      '/': [
        {
          text: '第一章：认识 OpenClaw',
          items: [
            { text: '1.1 什么是 OpenClaw？', link: '/chapter1-1' },
            { text: '1.2 对你有什么用？', link: '/chapter1-2' },
          ]
        },
        {
          text: '第二章：安装 OpenClaw',
          items: [
            { text: '2.1 选择操作系统', link: '/chapter2-1' },
            { text: '2.2 Windows 安装', link: '/chapter2-2' },
            { text: '2.3 申请 API Key', link: '/chapter2-3' },
          ]
        },
        {
          text: '第三章：常见问题',
          items: [
            { text: '常见问题解答', link: '/chapter3' },
          ]
        }
      ]
    },

    footer: {
      message: '开发者：Na He | 小红书：七九六十三',
      copyright: '© 2026 OpenClaw Tutorial'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/openclaw/openclaw' }
    ]
  }
}
