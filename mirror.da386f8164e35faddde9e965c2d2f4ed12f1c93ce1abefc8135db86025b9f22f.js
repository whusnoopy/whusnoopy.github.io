(() => {
  const slot = document.querySelector(".mirror-notice [data-mirror-updated]");
  const time = slot && slot.querySelector("time");
  if (!slot || !time) return;
  fetch("/mirror.json", { cache: "no-cache" })
    .then((response) => (response.ok ? response.json() : null))
    .then((info) => {
      const label = info && (info.updated_at || info.created_at);
      if (!label) return;
      if (info.created_at) time.setAttribute("datetime", info.created_at);
      time.textContent = label;
      slot.hidden = false;
    })
    .catch(() => {});
})();
