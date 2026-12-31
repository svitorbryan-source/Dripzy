(() => {
  function safeNav(active) {
    if (typeof window.ligoGlassNav === 'function') return window.ligoGlassNav(active);
    return '';
  }

  ligoNav = function (active) {
    return safeNav(active);
  };

  const previousRoute = renderLigoRoute;
  renderLigoRoute = async function () {
    const path = location.pathname.replace(/\/+$/, '') || '/';
    if (['/looks', '/explorar', '/avisos', '/inspiracoes', '/favoritos'].includes(path)) {
      history.replaceState({ ligo: true }, '', '/home');
      return previousRoute();
    }
    if (['/modelos', '/criar'].includes(path)) {
      if (!window.ligoSupabase) {
        history.replaceState({ codezy: true }, '', '/');
        renderLogin('login');
        return;
      }
      let session = null;
      try {
        const res = await window.ligoSupabase.auth.getSession();
        if (res.error) throw res.error;
        session = res.data?.session || null;
      } catch {
        session = null;
      }
      if (!session) {
        history.replaceState({ codezy: true }, '', '/');
        renderLogin('login');
        return;
      }
      if (path === '/criar') {
        if (typeof window.renderCreate === 'function') {
          window.renderCreate();
          return;
        }
        renderHome();
        return;
      }
      if (path === '/modelos') {
        renderHome();
        return;
      }
      history.replaceState({ codezy: true }, '', '/criar');
      if (typeof window.renderCreate === 'function') window.renderCreate();
      else renderHome();
      return;
    }
    return previousRoute();
  };

  renderLigoRoute();
})();
