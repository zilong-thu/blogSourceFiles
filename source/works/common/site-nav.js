/**
 * Works 小工具共用的博客顶部导航（仿 icarus 主题的 header）。
 * 用法：在页面 <body> 的最开头放
 *   <script src="/works/common/site-nav.js"></script>
 * 菜单与 themes/icarus/_config.yml 的 menu 保持一致；改了那边记得同步这里。
 */
(function () {
  var MENU = [
    ['Home', '/'],
    ['Archives', '/archives'],
    ['Categories', '/categories'],
    ['About', '/about'],
    ['Works', '/works'],
    ['Donate', '/donate']
  ];
  var TITLE = '王子龙的博客';
  var SITE = 'https://zilong-thu.github.io';

  var css = [
    '.sn{background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.05);font:14px/1.6 "open sans","Helvetica Neue","Microsoft Yahei",Helvetica,Arial,sans-serif;color:#565a5f;position:relative;z-index:10}',
    '.sn *{box-sizing:border-box}',
    '.sn-in{max-width:1220px;margin:0 auto;padding:0 20px;height:64px;display:flex;align-items:center;gap:8px}',
    '.sn a{color:#565a5f;text-decoration:none;white-space:nowrap;transition:color .2s ease}',
    '.sn a:hover{color:#38b7ea}',
    '.sn-logo{display:flex;align-items:center;gap:5px;padding:0 15px;flex:none}',
    '.sn-logo img{width:40px;height:40px;display:block}',
    '.sn-logo span{font-size:16px;font-weight:600}',
    '.sn-nav{display:flex;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none}',
    '.sn-nav::-webkit-scrollbar{display:none}',
    '.sn-nav a{padding:0 15px;font-weight:300;line-height:40px}',
    '.sn-nav a.on{color:#38b7ea}',
    '.sn-search{position:relative;flex:none;padding:0 15px}',
    '.sn-search input{width:200px;height:40px;padding:0 34px 0 15px;border:1px solid #eceff2;border-radius:21px;background:none;color:#565a5f;font:inherit;outline:none;-webkit-appearance:none;appearance:none;transition:border-color .2s ease}',
    '.sn-search input:focus{border-color:#38b7ea}',
    '.sn-search input::-webkit-search-cancel-button{-webkit-appearance:none}',
    '.sn-search button{position:absolute;right:27px;top:50%;margin-top:-8px;width:16px;height:16px;padding:0;border:0;background:none;color:#565a5f;cursor:pointer}',
    '.sn-search button:hover{color:#777}',
    '@media (max-width:799px){.sn-in{height:auto;flex-wrap:wrap;padding:12px 10px 0;gap:0}.sn-logo{padding:0 10px 10px}.sn-search{margin-left:auto;padding:0 10px 10px}.sn-search input{width:160px}.sn-nav{order:3;flex-basis:100%;border-top:1px solid #eceff2}.sn-nav a{padding:0 10px}}',
    '@media (max-width:559px){.sn-search{display:none}}'
  ].join('\n');

  var path = location.pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';
  var links = MENU.map(function (m) {
    var on = m[1] === '/' ? path === '/' : (path === m[1] || path.indexOf(m[1] + '/') === 0);
    return '<a href="' + m[1] + '"' + (on ? ' class="on" aria-current="page"' : '') + '>' + m[0] + '</a>';
  }).join('');

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // 用 div 而不是 <header>，避免被工具页面自己的 header 样式影响
  var header = document.createElement('div');
  header.className = 'sn';
  header.setAttribute('role', 'banner');
  header.innerHTML =
    '<div class="sn-in">' +
      '<a class="sn-logo" href="/"><img src="/css/images/logo.png" alt=""><span>' + TITLE + '</span></a>' +
      '<nav class="sn-nav" aria-label="博客导航">' + links + '</nav>' +
      '<form class="sn-search" action="//google.com/search" method="get" accept-charset="UTF-8" role="search">' +
        '<input type="search" name="q" placeholder="Search" aria-label="搜索博客">' +
        '<input type="hidden" name="sitesearch" value="' + SITE + '">' +
        '<button type="submit" aria-label="搜索"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="M15.5 15.5L21 21"></path></svg></button>' +
      '</form>' +
    '</div>';

  // 同步插到当前 <script> 的位置，页面解析时就有导航，不会闪
  var me = document.currentScript;
  if (me && me.parentNode) me.parentNode.insertBefore(header, me);
  else document.body.insertBefore(header, document.body.firstChild);
})();
