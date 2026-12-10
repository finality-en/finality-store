// store.finalitymc.org/<server>/ -> the store page for that server (#/<server>), keeping ?player=... from /buy
// and any #/c/... or #/p/... route after it.
(() => {
  const realm = document.documentElement.dataset.realm;
  const rest = location.hash.replace(/^#\/?/, '');
  location.replace(`../${location.search}#/${realm}${rest ? `/${rest}` : ''}`);
})();
