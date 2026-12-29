import type { CardListData, Config, IntegrationUserConfig, ThemeUserConfig } from 'astro-pure/types'

export const theme: ThemeUserConfig = {
  // [Basic]
  title: "Xingyu's Tech Space",
  author: 'Liu Xingyu',
  description: '北航计算机，关注具身智能、机器人仿真、深度学习',
  favicon: '/favicon/site_icon.png',
  socialCard: '/images/social-card.png',
  locale: {
    lang: 'zh-CN',
    attrs: 'zh_CN',
    dateLocale: 'zh-CN',
    dateOptions: {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }
  },
  logo: {
    src: '/src/assets/avatar.jpg',
    alt: 'Liu Xingyu'
  },

  titleDelimiter: '•',
  prerender: true,
  npmCDN: 'https://cdn.jsdelivr.net/npm',

  head: [],
  customCss: [],

  header: {
    menu: [
      { title: '博客', link: '/blog' },
      { title: '归档', link: '/archives' },
      { title: '友链', link: '/links' },
      { title: '关于', link: '/about' }
    ]
  },

  footer: {
    year: `© ${new Date().getFullYear()}`,
    links: [
      {
        title: 'RSS',
        link: '/rss.xml',
        pos: 2
      }
    ],
    credits: true,
    social: [
      { icon: 'github', label: 'GitHub', href: 'https://github.com/xingyuliu456' },
      { icon: 'email', label: 'Email', href: 'mailto:xingyuliu123@qq.com' },
      { icon: 'rss', label: 'RSS', href: '/rss.xml' }
    ]
  },

  content: {
    externalLinks: {
      content: ' ↗',
      properties: { style: 'user-select:none' }
    },
    blogPageSize: 10,
    share: ['weibo', 'x']
  }
}

export const integ: IntegrationUserConfig = {
  links: {
    logbook: [],
    applyTip: [
      { name: '名称', val: "Xingyu's Tech Space" },
      { name: '简介', val: '追光而行，不问星河迢迢。' },
      { name: '链接', val: 'https://xingyuliu456.github.io/' },
      { name: '头像', val: 'https://xingyuliu456.github.io/img/avatar.jpg' }
    ],
    cacheAvatar: false
  },
  pagefind: true,
  quote: {
    server: 'https://v1.hitokoto.cn/?c=i',
    target: `(data) => (data.hitokoto || 'Stay hungry, stay foolish')`
  },
  typography: {
    class: 'prose text-base',
    blockquoteStyle: 'italic',
    inlineCodeBlockStyle: 'modern'
  },
  mediumZoom: {
    enable: true,
    selector: '.prose .zoomable',
    options: {
      className: 'zoomable'
    }
  },
  waline: {
    enable: false,
    server: '',
    showMeta: false,
    emoji: ['bmoji', 'weibo'],
    additionalConfigs: {}
  }
}

export const terms: CardListData = {
  title: 'Terms content',
  list: []
}

const config = { ...theme, integ } as Config
export default config
