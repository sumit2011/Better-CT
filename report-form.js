<<<<<<< HEAD
let steps = [];

const stepInput = document.getElementById("stepInput");
const addStepBtn = document.getElementById("addStepBtn");
const stepsList = document.getElementById("stepsList");
const stepCount = document.getElementById("stepCount");

const tabStepsBtn = document.getElementById("tabStepsBtn");
const tabNotesBtn = document.getElementById("tabNotesBtn");
const tabStepsPane = document.getElementById("tabStepsPane");
const tabNotesPane = document.getElementById("tabNotesPane");

const previewModal = document.getElementById("previewModal");
const previewTitle = document.getElementById("previewTitle");
const previewImage = document.getElementById("previewImage");
const previewCloseBtn = document.getElementById("previewCloseBtn");

function openPreviewModal(imageSrc, labelText) {
    if (!imageSrc) return;
    previewImage.src = imageSrc;
    previewImage.alt = labelText || "Captured step screenshot";
    previewTitle.textContent = labelText || "Screenshot Preview";
    previewModal.classList.add("open");
}

function closePreviewModal() {
    previewModal.classList.remove("open");
    previewImage.src = "";
}

previewCloseBtn.addEventListener("click", closePreviewModal);

previewModal.addEventListener("click", (event) => {
    if (event.target === previewModal) {
        closePreviewModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && previewModal.classList.contains("open")) {
        closePreviewModal();
    }
});

function setActiveTab(tab) {
    const isSteps = tab === "steps";
    tabStepsBtn.classList.toggle("active", isSteps);
    tabStepsBtn.setAttribute("aria-selected", String(isSteps));
    tabStepsPane.classList.toggle("active", isSteps);

    tabNotesBtn.classList.toggle("active", !isSteps);
    tabNotesBtn.setAttribute("aria-selected", String(!isSteps));
    tabNotesPane.classList.toggle("active", !isSteps);
}

tabStepsBtn.addEventListener("click", () => setActiveTab("steps"));
tabNotesBtn.addEventListener("click", () => setActiveTab("notes"));

function getStepDescription(step) {
    if (typeof step === "string") return step.trim();
    if (step && typeof step === "object") {
        return String(step.title || step.pageTitle || step.url || "").trim();
    }
    return "";
}

function normalizeStepObject(rawStep, index) {
    const desc = getStepDescription(rawStep);
    if (rawStep && typeof rawStep === "object") {
        return {
            ...rawStep,
            id: index + 1,
            title: desc || `Step ${index + 1}`
        };
    }
    return {
        id: index + 1,
        title: desc || `Step ${index + 1}`,
        pageTitle: "",
        url: "",
        image: null,
        timestamp: new Date().toLocaleString()
    };
}

function reindexSteps() {
    steps = steps.map((item, idx) => normalizeStepObject(item, idx));
}

function persistSteps() {
    reindexSteps();
    if (!chrome?.storage?.local) return;
    chrome.storage.local.set({ steps });
}

function updateStepCount() {
    stepCount.textContent = `${steps.length}`;
}

function placeCaretAtEnd(el) {
    el.focus();
    const range = document.createRange();
    range.selectNodeContents(el);
    range.collapse(false);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
}

function renderSteps() {
    stepsList.innerHTML = "";
    updateStepCount();

    if (steps.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-steps";
        empty.textContent = "No captured steps found in storage yet.";
        stepsList.appendChild(empty);
        return;
    }

    steps.forEach((stepObj, index) => {
        const li = document.createElement("li");
        li.className = "step-item";

        const mainWrap = document.createElement("div");
        mainWrap.className = "step-main";

        const numSpan = document.createElement("span");
        numSpan.className = "step-num";
        numSpan.textContent = `${index + 1}.`;

        const contentWrap = document.createElement("div");
        contentWrap.className = "step-content";

        const descDiv = document.createElement("div");
        descDiv.className = "step-desc";
        descDiv.contentEditable = "true";
        descDiv.spellcheck = true;
        descDiv.textContent = getStepDescription(stepObj);
        descDiv.title = "Click to edit step description";
        descDiv.setAttribute("aria-label", `Step ${index + 1} description`);

        descDiv.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                descDiv.blur();
            }
        });

        descDiv.addEventListener("blur", () => {
            const currentDesc = getStepDescription(steps[index]);
            const updatedText = descDiv.textContent.trim();

            if (!updatedText) {
                descDiv.textContent = currentDesc;
                return;
            }

            if (updatedText !== currentDesc) {
                steps[index] = {
                    ...steps[index],
                    title: updatedText
                };
                persistSteps();
            }
            descDiv.textContent = updatedText;
        });

        contentWrap.appendChild(descDiv);

        if (stepObj.image) {
            const thumbBtn = document.createElement("button");
            thumbBtn.type = "button";
            thumbBtn.className = "step-thumb-btn";
            thumbBtn.title = "Click to preview screenshot";
            thumbBtn.setAttribute("aria-label", `Preview screenshot for step ${index + 1}`);

            const thumbImg = document.createElement("img");
            thumbImg.className = "step-thumb-img";
            thumbImg.src = stepObj.image;
            thumbImg.alt = `Step ${index + 1} thumbnail`;

            thumbBtn.appendChild(thumbImg);
            thumbBtn.addEventListener("click", () => {
                openPreviewModal(
                    stepObj.image,
                    `Step ${index + 1}: ${getStepDescription(stepObj)}`
                );
            });

            contentWrap.appendChild(thumbBtn);
        }

        mainWrap.appendChild(numSpan);
        mainWrap.appendChild(contentWrap);

        const actionsWrap = document.createElement("div");
        actionsWrap.className = "step-actions";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.className = "edit-step-btn";
        editBtn.title = `Edit step ${index + 1} description`;
        editBtn.setAttribute("aria-label", `Edit step ${index + 1} description`);
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => {
            placeCaretAtEnd(descDiv);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "delete-step-btn";
        deleteBtn.title = `Delete step ${index + 1}`;
        deleteBtn.setAttribute("aria-label", `Delete step ${index + 1}`);
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => {
            steps.splice(index, 1);
            persistSteps();
            renderSteps();
        });

        actionsWrap.appendChild(editBtn);
        actionsWrap.appendChild(deleteBtn);

        li.appendChild(mainWrap);
        li.appendChild(actionsWrap);
        stepsList.appendChild(li);
    });
}

function syncEditsFromDom() {
    const items = stepsList.querySelectorAll(".step-item");
    items.forEach((li, idx) => {
        const descEl = li.querySelector(".step-desc");
        if (descEl && idx < steps.length) {
            const trimmed = descEl.textContent.trim();
            if (trimmed) {
                steps[idx] = {
                    ...steps[idx],
                    title: trimmed
                };
            }
        }
    });
    reindexSteps();
}

function addStep() {
    const value = stepInput.value.trim();
    if (!value) return;

    steps.push(
        normalizeStepObject(
            {
                title: value,
                pageTitle: document.title || "",
                url: window.location.href,
                image: null,
                timestamp: new Date().toLocaleString()
            },
            steps.length
        )
    );

    stepInput.value = "";
    stepInput.focus();
    persistSteps();
    renderSteps();
}

function loadStepsFromStorage() {
    if (!chrome?.storage?.local) {
        renderSteps();
        return;
    }

    chrome.storage.local.get(["steps"], (result) => {
        if (chrome.runtime?.lastError) {
            renderSteps();
            return;
        }

        const rawSteps = Array.isArray(result.steps) ? result.steps : [];
        steps = rawSteps.map((item, idx) => normalizeStepObject(item, idx));
        renderSteps();
    });
}

if (chrome?.storage?.onChanged) {
    chrome.storage.onChanged.addListener((changes, areaName) => {
        if (areaName !== "local" || !changes.steps) return;
        if (document.activeElement?.classList.contains("step-desc")) return;

        const nextRaw = Array.isArray(changes.steps.newValue) ? changes.steps.newValue : [];
        steps = nextRaw.map((item, idx) => normalizeStepObject(item, idx));
        renderSteps();
    });
}

addStepBtn.addEventListener("click", addStep);

stepInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        addStep();
    }
});

loadStepsFromStorage();

document
    .getElementById("generateBtn")
    .addEventListener("click", () => {
        syncEditsFromDom();

        const pendingText = stepInput.value.trim();
        const finalSteps = [...steps];

        if (pendingText) {
            finalSteps.push(
                normalizeStepObject(
                    {
                        title: pendingText,
                        pageTitle: document.title || "",
                        url: window.location.href,
                        image: null,
                        timestamp: new Date().toLocaleString()
                    },
                    finalSteps.length
                )
            );
        }

        const reindexedFinalSteps = finalSteps.map((item, idx) =>
            normalizeStepObject(item, idx)
        );

        const reportInfo = {
            testCaseName: document.getElementById("testCaseName").value,
            testCaseId: document.getElementById("testCaseId").value,
            module: document.getElementById("module").value,
            environment: document.getElementById("environment").value,
            executedBy: document.getElementById("executedBy").value,
            status: document.getElementById("status").value,
            remarks: document.getElementById("remarks").value,
            steps: reindexedFinalSteps,
            executionDate: new Date().toLocaleString(),
            browser: navigator.userAgent
        };

        chrome.storage.local.set(
            {
                reportInfo,
                steps: reindexedFinalSteps
            },
            () => {
                window.location.href = chrome.runtime.getURL("pdf.html");
            }
        );
    });
=======
document
.getElementById("generateBtn")
.addEventListener("click", () => {

    const reportInfo = {

        testCaseName:
            document.getElementById(
                "testCaseName"
            ).value,

        testCaseId:
            document.getElementById(
                "testCaseId"
            ).value,

        module:
            document.getElementById(
                "module"
            ).value,

        environment:
            document.getElementById(
                "environment"
            ).value,

        executedBy:
            document.getElementById(
                "executedBy"
            ).value,

        status:
            document.getElementById(
                "status"
            ).value,

        executionDate:
            new Date()
            .toLocaleString(),

        browser:
            navigator.userAgent
    };

    chrome.storage.local.set(
        { reportInfo },
        () => {

            window.location.href =
                chrome.runtime.getURL(
                    "pdf.html"
                );
        }
    );
});
>>>>>>> origin/main
