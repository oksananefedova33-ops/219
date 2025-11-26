// /ui/export-remote/export-remote.js
(function () {
  'use strict';

  /**
   * Добавляет галочку "Экспорт без удалённого управления" в модалку экспорта
   */
  function addRemoteApiField(modal) {
    if (!modal) return;
    if (modal.querySelector('[data-remote-api-block]')) return;

    var dlg = modal.querySelector('.xmodal__dlg') || modal;
    var actions = dlg.querySelector('.xmodal__actions');
    if (!actions) return;

    // Ищем блок админ-панели, чтобы вставить после него
    var adminBlock = dlg.querySelector('[data-admin-panel-block]');
    var insertBefore = adminBlock ? adminBlock.nextSibling : actions;

    var row = document.createElement('div');
    row.className = 'xmodal__row';
    row.setAttribute('data-remote-api-block', '1');
    row.style.marginTop = '8px';

    row.innerHTML =
      '<label style="display:flex;align-items:center;gap:8px;">' +
      '  <input type="checkbox" id="expNoRemoteApi">' +
      '  <span>Экспортировать <b>без</b> удалённого управления (remote-api.php)</span>' +
      '</label>';

    dlg.insertBefore(row, insertBefore);
  }

  /**
   * Патчим openExportModal чтобы добавить галочку
   */
  function patchOpenExportModal() {
    var original = window.openExportModal;
    if (typeof original !== 'function') return;

    if (original._remoteApiPatched) return;

    window.openExportModal = function () {
      var res = original.apply(this, arguments);

      setTimeout(function () {
        var modal = document.querySelector('.xmodal');
        if (modal) {
          addRemoteApiField(modal);
        }
      }, 15);

      return res;
    };

    window.openExportModal._remoteApiPatched = true;
  }

  function init() {
    setTimeout(patchOpenExportModal, 100);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();