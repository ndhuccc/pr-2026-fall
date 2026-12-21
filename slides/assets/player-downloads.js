(() => {
  const portableLink = document.getElementById("jianbaudau-player-portable");
  const setupLink = document.getElementById("jianbaudau-player-setup");
  if (!portableLink || !setupLink) return;

  const repo = "ndhuccc/IDL115";
  const releasesApi = `https://api.github.com/repos/${repo}/releases`;
  const downloadBase = `https://github.com/${repo}/releases/download`;

  function playerVersion(release) {
    if (typeof release?.tag_name !== "string" || release.draft !== false || release.prerelease !== false) {
      return null;
    }
    return /^player-v((?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*))$/.exec(release.tag_name)?.[1] ?? null;
  }

  function downloadLinks(release, version) {
    if (!version || !Array.isArray(release.assets)) return null;

    function uploadedUrl(name) {
      const url = `${downloadBase}/player-v${version}/${name}`;
      return release.assets.find((asset) =>
        asset?.name === name && asset.state === "uploaded" && asset.browser_download_url === url
      )?.browser_download_url;
    }

    const portable = uploadedUrl(`JianBauDau-Player-${version}.exe`);
    const setup = uploadedUrl(`JianBauDau-Player-Setup-${version}.exe`);
    return portable && setup ? { version, portable, setup } : null;
  }

  async function readReleases(url, signal) {
    const response = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
      credentials: "omit",
      cache: "no-cache",
      signal,
    });
    if (!response.ok) throw new Error(`GitHub Releases HTTP ${response.status}`);
    return response.json();
  }

  async function updateDownloads() {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      const latest = await readReleases(`${releasesApi}/latest`, controller.signal);
      const version = playerVersion(latest);
      let player = downloadLinks(latest, version);
      if (!version) {
        const releases = await readReleases(`${releasesApi}?per_page=30`, controller.signal);
        [player] = releases
          .map((release) => downloadLinks(release, playerVersion(release)))
          .filter(Boolean)
          .sort((a, b) => b.version.localeCompare(a.version, "en", { numeric: true }));
      }

      if (!player) return;
      portableLink.href = player.portable;
      setupLink.href = player.setup;
      portableLink.textContent += `（${player.version}）`;
      setupLink.textContent += `（${player.version}）`;
    } catch {
      // Keep the public release links usable when GitHub's API is unavailable.
    } finally {
      clearTimeout(timeout);
    }
  }

  updateDownloads();
})();
