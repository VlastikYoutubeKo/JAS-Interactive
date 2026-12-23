/* Download page: links to the newest MintOS build from builds.json.
 * The HTML describes one release by hand and works without this file.
 * - Same build as in the HTML: only the Google Drive link appears.
 * - Newer build: the button, version, file and checksum change to it.
 */
(function () {
  'use strict';

  var cs = document.documentElement.lang === 'cs';
  var sha = document.getElementById('iso-sha');

  function setText(id, text) {
    document.getElementById(id).textContent = text;
  }

  fetch('https://mintos.lowtech.cz/builds.json')
    .then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    })
    .then(function (data) {
      var build = data.latest;

      if (build.sha256 !== sha.textContent.trim()) {
        var locale = cs ? 'cs-CZ' : 'en-GB';
        var day = build.date.split('-').map(Number);
        var date = new Date(day[0], day[1] - 1, day[2])
          .toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
        var size = (build.size / 1e9).toLocaleString(locale, { maximumFractionDigits: 2 }) + ' GB';

        document.getElementById('iso-download').href = build.url;
        setText('iso-download', cs ? 'Stáhnout nejnovější build' : 'Download the newest build');
        setText('iso-caption', build.version + ', ' + size + ', ' + date + '. ' +
          (cs ? 'Pro 64bitová PC s UEFI.' : 'For 64-bit PCs with UEFI.'));
        setText('iso-version', build.version + ', ' + date);
        setText('iso-name', build.file);
        setText('iso-size', size);
        setText('iso-sha', build.sha256);
      }

      if (build.drive_url) {
        var drive = document.getElementById('iso-drive');
        drive.href = build.drive_url;
        drive.hidden = false;
      }
    })
    .catch(function () { /* Keep what the page already says. */ });
})();
