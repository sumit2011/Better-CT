const toggleButton = document.getElementById("toggle");
const status = document.getElementById("status");

function renderEnabledState(enabled) {
    toggleButton.textContent = enabled ? "Turn off" : "Turn on";
    status.textContent = `Extension is ${enabled ? "on" : "off"}.`;
}

chrome.storage.local.get({ enabled: true }, ({ enabled }) => {
    renderEnabledState(enabled);
});

chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === "local" && changes.enabled) {
        renderEnabledState(changes.enabled.newValue !== false);
    }
});

toggleButton.addEventListener("click", () => {
    chrome.storage.local.get({ enabled: true }, ({ enabled }) => {
        const nextEnabled = !enabled;
        chrome.storage.local.set({ enabled: nextEnabled }, () => {
            if (chrome.runtime.lastError) {
                status.textContent = "Could not update extension state.";
                return;
            }

            renderEnabledState(nextEnabled);
        });
    });
});

document.getElementById("reset").addEventListener("click", () => {
    chrome.storage.local.set({ steps: [] }, () => {
        if (chrome.runtime.lastError) {
            status.textContent = "Could not clear captured steps.";
            return;
        }

        alert("Steps Cleared");
    });
});
