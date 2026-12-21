const fs = require('node:fs')
const path = require('node:path')

// 把顶栏样式直接放进网页头部，避免主题的异步样式还没加载时显示原尺寸封面。
const css = fs.readFileSync(path.join(__dirname, '../tools/mini-player.css'), 'utf8')
hexo.extend.injector.register('head_end', '<style>' + css + '</style>')

// 新版导航需要配套的脚本和布局，给固定文件名加版本号，避免浏览器沿用旧缓存。
hexo.extend.filter.register('after_render:html', html =>
  html.replace(/(["'])(\/(?:js\/siteInit\.js|css\/(?:page|post|siteInit)\.css))(?:\?v=[\w.-]+)?(?=["'])/g, '$1$2?v=mini2'))
