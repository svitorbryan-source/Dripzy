(() => {
  function safeNav(active) {
    if (typeof window.dripzyGlassNav === 'function') return window.dripzyGlassNav(active);
    return '';
  }

  dripzyNav = function (active) {
    return safeNav(active);
  };

  const previousRoute = renderDripzyRoute;
  renderDripzyRoute = async function () {
    const path = location.pathname.replace(/\/+$/, '') || '/';
    if (['/looks', '/explorar', '/avisos', '/inspiracoes', '/favoritos'].includes(path)) {
      history.replaceState({ dripzy: true }, '', '/home');
      return previousRoute();
    }
    if (['/modelos', '/criar'].includes(path)) {
      if (!window.dripzySupabase) {
        history.replaceState({ codezy: true }, '', '/');
        renderLogin('login');
        return;
      }
      let session = null;
      try {
        const res = await window.dripzySupabase.auth.getSession();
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

  renderDripzyRoute();
})();
