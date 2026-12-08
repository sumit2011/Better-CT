const toggleButton = document.getElementById("toggle");
const status = document.getElementById("status");
const stateDot = document.getElementById("state-dot");
const stepCount = document.getElementById("step-count");
const feedback = document.getElementById("feedback");

function renderEnabledState(enabled) {
    toggleButton.textContent = enabled ? "Turn off" : "Turn on";
    status.textContent = `Extension is ${enabled ? "on" : "off"}.`;
    stateDot.classList.toggle("off", !enabled);
}

function renderStepCount(steps) {
    stepCount.textContent = String(Array.isArray(steps) ? steps.length : 0);
}

function showFeedback(message, isError = false) {
    feedback.textContent = message;
    feedback.classList.toggle("error", isError);
}

chrome.storage.local.get({ enabled: true, steps: [] }, ({ enabled, steps }) => {
    if (chrome.runtime.lastError) {
        showFeedback("Could not load extension data.", true);
        return;
    }

    renderEnabledState(enabled !== false);
    renderStepCount(steps);
});

chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;

    if (changes.enabled) {
        renderEnabledState(changes.enabled.newValue !== false);
    }

    if (changes.steps) {
        renderStepCount(changes.steps.newValue);
    }
});

toggleButton.addEventListener("click", () => {
    chrome.storage.local.get({ enabled: true }, ({ enabled }) => {
        if (chrome.runtime.lastError) {
            showFeedback("Could not read extension status.", true);
            return;
        }

        const nextEnabled = !enabled;
        chrome.storage.local.set({ enabled: nextEnabled }, () => {
            if (chrome.runtime.lastError) {
                showFeedback("Could not update extension status.", true);
                return;
            }

            renderEnabledState(nextEnabled);
            showFeedback(nextEnabled ? "Toolbar is back on." : "Toolbar is turned off.");
        });
    });
});

document.getElementById("reset").addEventListener("click", () => {
    chrome.storage.local.set({ steps: [] }, () => {
        if (chrome.runtime.lastError) {
            showFeedback("Could not clear captured steps.", true);
            return;
        }

        renderStepCount([]);
        showFeedback("Captured steps cleared.");
    });
});
