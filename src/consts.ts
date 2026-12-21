export const SITE_TITLE = 'Mike9Yang';
export const SITE_TAGLINE = '长文思考 · 日常随笔';
export const SITE_DESCRIPTION =
  'Mike9Yang 的个人博客与数字笔记——记录技术实践、阅读思考与日常吉光片羽。';

export const AUTHOR = {
  name: 'Mike9Yang',
  handle: '@Mike9Yang',
  github: 'https://github.com/Mike9Yang',
  email: 'Mike9Yang@gmail.com',
  location: '中国',
  bio: '写代码，也写字。在这里记录成体系的长文思考，也收纳日常一闪而过的碎片灵感。',
} as const;

export const NAV_LINKS = [
  { id: 'nav-home', href: '/', label: '首页' },
  { id: 'nav-blog', href: '/blog/', label: '文章' },
  { id: 'nav-notes', href: '/notes/', label: '随笔' },
  { id: 'nav-tags', href: '/tags/', label: '标签' },
  { id: 'nav-about', href: '/about/', label: '关于' },
] as const;
