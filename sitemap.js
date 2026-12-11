// O Chrome aposentou o XSLT, que era o que deixava meu sitemap bonito.
// Então agora eu monto a mesma tela na mão. Os robôs ignoram isso e leem o XML puro.
(function () {
    const XHTML = 'http://www.w3.org/1999/xhtml';
    const SITEMAP = 'http://www.sitemaps.org/schemas/sitemap/0.9';

    function el(tag, attrs, ...children) {
        const node = document.createElementNS(XHTML, tag);
        for (const [name, value] of Object.entries(attrs || {})) node.setAttribute(name, value);
        node.append(...children);
        return node;
    }

    const text = (url, tag) => url.getElementsByTagNameNS(SITEMAP, tag)[0].textContent.trim();
    const urls = Array.from(document.getElementsByTagNameNS(SITEMAP, 'url'));

    const rows = urls.map(url => {
        const loc = text(url, 'loc');
        const tags = Array.from(url.getElementsByTagNameNS(XHTML, 'link')).map(link => {
            const lang = link.getAttribute('hreflang');
            return el('a', { href: link.getAttribute('href'), target: '_blank', class: 'hreflang-tag lang-' + lang, title: 'Go to ' + lang + ' version' }, lang);
        });
        return el('tr', null,
            el('td', null, el('a', { href: loc, target: '_blank', class: 'url-link' }, loc)),
            el('td', null, el('span', { class: 'date-text' }, text(url, 'lastmod'))),
            el('td', null, el('div', { class: 'tags-wrapper' }, ...tags)));
    });

    const page = el('html', { lang: 'en' },
        el('head', null,
            el('title', null, 'Advanced XML Sitemap | Lucas Prado'),
            el('meta', { name: 'viewport', content: 'width=device-width, initial-scale=1' }),
            el('link', { rel: 'icon', href: '/iconProjects/favicon.png', type: 'image/png' }),
            el('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&display=swap' }),
            el('link', { rel: 'stylesheet', href: '/sitemap.css?v=2' })),
        el('body', null,
            el('div', { class: 'container' },
                el('div', { class: 'header-section' },
                    el('div', { class: 'header-top' },
                        el('div', null,
                            el('h1', null, 'XML Sitemap ', el('span', { class: 'purple-dot' }, '.')),
                            el('p', { class: 'desc' },
                                'Human-readable version of my sitemap.', el('br'),
                                'Engineered for ', el('strong', null, 'International SEO'), ' (Hreflang) and optimal ', el('strong', null, 'Crawl Budget'), '.'),
                            el('div', { class: 'stats-badge' }, 'Indexable URLs ', el('span', null, String(urls.length)))),
                        el('a', { href: 'https://lucasprado.space/', class: 'btn-back' }, '← Back to Website'))),
                el('div', { class: 'table-wrapper' },
                    el('table', null,
                        el('thead', null, el('tr', null,
                            el('th', null, 'Canonical URL'),
                            el('th', null, 'Last Modified'),
                            el('th', null, 'Alternate Versions (Hreflang)'))),
                        el('tbody', null, ...rows))))));

    document.replaceChild(page, document.documentElement);
})();
