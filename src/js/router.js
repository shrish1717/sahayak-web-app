/* Member 2 — 3-Screen SPA Navigation (Home, Category Menu, Lesson View) with history.pushState & Breadcrumbs */
(function (global) {
  'use strict';

  const VALID_SCREENS = new Set(['home', 'category', 'lesson']);

  function createRouter(options) {
    const resolveLabels = options && typeof options.resolveLabels === 'function'
      ? options.resolveLabels
      : () => ({ homeLabel: 'Home', categoryTitle: '', lessonTitle: '' });

    const onRouteRender = options && typeof options.onRouteRender === 'function'
      ? options.onRouteRender
      : () => {};

    const breadcrumbsEl = document.getElementById('breadcrumbs');
    const screenSections = {
      home: document.getElementById('screen-home'),
      category: document.getElementById('screen-category'),
      lesson: document.getElementById('screen-lesson')
    };

    let currentState = {
      screen: 'home',
      categoryId: null,
      lessonId: null
    };

    function parseLocation() {
      const params = new URLSearchParams(global.location.search);
      const rawScreen = params.get('screen') || 'home';
      const screen = VALID_SCREENS.has(rawScreen) ? rawScreen : 'home';
      const categoryId = params.get('category') || null;
      const lessonId = params.get('lesson') || null;

      if (screen === 'category' && !categoryId) {
        return { screen: 'home', categoryId: null, lessonId: null };
      }
      if (screen === 'lesson' && (!categoryId || !lessonId)) {
        return categoryId
          ? { screen: 'category', categoryId, lessonId: null }
          : { screen: 'home', categoryId: null, lessonId: null };
      }
      return { screen, categoryId, lessonId };
    }

    function buildUrl(state) {
      const params = new URLSearchParams();
      if (state.screen === 'category' && state.categoryId) {
        params.set('screen', 'category');
        params.set('category', state.categoryId);
      } else if (state.screen === 'lesson' && state.categoryId && state.lessonId) {
        params.set('screen', 'lesson');
        params.set('category', state.categoryId);
        params.set('lesson', state.lessonId);
      } else {
        params.set('screen', 'home');
      }
      return `${global.location.pathname}?${params.toString()}`;
    }

    function escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function renderBreadcrumbs(state) {
      if (!breadcrumbsEl) return;
      const labels = resolveLabels(state);
      const homeLabel = labels.homeLabel || 'Home';
      const items = [];

      if (state.screen === 'home') {
        items.push(`<li class="breadcrumb-item"><span aria-current="page">${escapeHtml(homeLabel)}</span></li>`);
      } else if (state.screen === 'category') {
        items.push(`<li class="breadcrumb-item"><a href="?screen=home" data-route-screen="home">${escapeHtml(homeLabel)}</a></li>`);
        items.push(`<li class="breadcrumb-item"><span aria-current="page">${escapeHtml(labels.categoryTitle || state.categoryId)}</span></li>`);
      } else if (state.screen === 'lesson') {
        items.push(`<li class="breadcrumb-item"><a href="?screen=home" data-route-screen="home">${escapeHtml(homeLabel)}</a></li>`);
        items.push(`<li class="breadcrumb-item"><a href="?screen=category&category=${encodeURIComponent(state.categoryId || '')}" data-route-screen="category" data-route-category="${escapeHtml(state.categoryId)}">${escapeHtml(labels.categoryTitle || state.categoryId)}</a></li>`);
        items.push(`<li class="breadcrumb-item"><span aria-current="page">${escapeHtml(labels.lessonTitle || state.lessonId)}</span></li>`);
      }

      breadcrumbsEl.innerHTML = `<ol class="breadcrumb-list">${items.join('')}</ol>`;
    }

    function updateScreens(state, moveFocus) {
      Object.keys(screenSections).forEach((name) => {
        const el = screenSections[name];
        if (!el) return;
        const isActive = name === state.screen;
        el.hidden = !isActive;
        el.setAttribute('aria-hidden', String(!isActive));
        if (isActive && moveFocus) {
          const heading = el.querySelector('h1, h2') || el;
          if (heading) {
            if (!heading.hasAttribute('tabindex')) {
              heading.setAttribute('tabindex', '-1');
            }
            heading.focus({ preventScroll: false });
          }
        }
      });
    }

    function applyState(state, optionsApply) {
      const opts = optionsApply || {};
      currentState = {
        screen: VALID_SCREENS.has(state.screen) ? state.screen : 'home',
        categoryId: state.categoryId || null,
        lessonId: state.lessonId || null
      };

      updateScreens(currentState, Boolean(opts.moveFocus));
      renderBreadcrumbs(currentState);
      onRouteRender(currentState);

      global.dispatchEvent(
        new CustomEvent('app:routechange', {
          detail: { ...currentState }
        })
      );
    }

    function navigate(screen, params, navOptions) {
      const p = params || {};
      const opts = navOptions || {};
      const nextState = {
        screen: VALID_SCREENS.has(screen) ? screen : 'home',
        categoryId: p.categoryId || null,
        lessonId: p.lessonId || null
      };

      const targetUrl = buildUrl(nextState);
      if (opts.replace) {
        global.history.replaceState(nextState, '', targetUrl);
      } else {
        global.history.pushState(nextState, '', targetUrl);
      }

      applyState(nextState, { moveFocus: opts.moveFocus !== false });
      if (opts.scrollTop !== false) {
        global.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    function refresh() {
      applyState(currentState, { moveFocus: false });
    }

    if (breadcrumbsEl) {
      breadcrumbsEl.addEventListener('click', (event) => {
        const link = event.target.closest('[data-route-screen]');
        if (!link) return;
        event.preventDefault();
        const screen = link.getAttribute('data-route-screen');
        const categoryId = link.getAttribute('data-route-category') || null;
        navigate(screen, { categoryId });
      });
    }

    global.addEventListener('popstate', (event) => {
      const state = event.state && VALID_SCREENS.has(event.state.screen)
        ? event.state
        : parseLocation();
      applyState(state, { moveFocus: true });
    });

    function init() {
      const initial = parseLocation();
      global.history.replaceState(initial, '', buildUrl(initial));
      applyState(initial, { moveFocus: false });
    }

    return {
      init,
      navigate,
      refresh,
      getState: () => ({ ...currentState }),
      renderBreadcrumbs
    };
  }

  global.AppRouter = {
    createRouter
  };
})(window);
