# Better-CT: Oracle Fusion Test Capture Tool

A lightweight Chrome extension for capturing Oracle Fusion test execution screenshots and generating a professional PDF evidence report.

---

## Features

- One-click screenshot capture
- Delayed screenshot capture (3 seconds)
- Keyboard shortcut capture
- Draggable floating toolbar
- Automatic step numbering
- Test execution details form
- PDF report generation
- Enable/Disable extension
- Clear captured screenshots
- Optimized image compression

---

## Installation

1. Open Chrome Extensions:
   ```
   chrome://extensions
   ```

2. Enable **Developer Mode**.

3. Click **Load unpacked**.

4. Select the extension folder.

5. Pin the extension for easy access.

---

## Toolbar

The floating toolbar contains:

| Icon | Description |
|--------|-------------|
| ☰ | Drag toolbar |
| 📸 | Capture screenshot |
| ⏱ | Delayed capture (3 sec) |
| 📄 | Generate PDF report |

---

## How to Use

### Step 1: Start a New Test

Click the extension icon and select **Clear Steps** before starting. Use
**Turn off** to hide the floating toolbar and disable the capture shortcut;
select **Turn on** to restore them.

**Clear Steps** removes screenshots from previous executions.

---

### Step 2: Capture Screens

Navigate through Oracle Fusion and capture screenshots using one of the following methods:

#### Normal Capture

Click:

```
📸
```

Enter the step description and click **OK**.

---

#### Delayed Capture

Click:

```
⏱
```

The extension waits **3 seconds** before capturing.

Use this for:

- Calendar popups
- Navigator menu
- Dropdown values
- LOV search dialogs
- Action menus

---

#### Keyboard Shortcut

Press:

```
Ctrl + Shift + s
```

Use when Oracle Fusion menus or popups close on mouse click.

---

### Step 3: Continue Execution

Repeat screenshot capture for every test step.

---

### Step 4: Generate Report

Click:

```
📄
```

---

### Step 5: Fill Test Details

Enter:

- Test Case Name
- Test Case ID
- Module
- Environment
- Executed By
- Execution Status

Click:

```
Generate Report
```

---

## Generated PDF Structure

### Page 1

Execution Summary

Contains:

- Test Case Name
- Test Case ID
- Application
- Module
- Environment
- Executed By
- Execution Date
- Execution Status
- Browser Information
- Total Steps

### Remaining Pages

Each step contains:

- Step Number
- Step Description
- Status
- Screenshot

---

## Extension Popup

Click the extension icon to access:

### Turn OFF

Disables the floating toolbar.

### Turn ON

Enables the floating toolbar.

### Clear Steps

Removes all captured screenshots.

### Captured Steps Count

Displays the total number of screenshots currently captured.

---

## Recommended Usage

### Use 📸 Capture For

- Forms
- Data Entry Screens
- Confirmation Pages

### Use ⏱ Delayed Capture For

- Calendar Popups
- Navigator Menu
- Dropdown Lists
- LOV Windows
- Action Menus

### Use Ctrl + Shift + S For

- Screens that lose focus when clicking the toolbar
- Dynamic Oracle Fusion popups
- Temporary menus

---

## Best Practices

- Clear screenshots before starting a new test case.
- Use meaningful step descriptions.
- Generate the PDF immediately after test execution.
- Use delayed capture for popup windows and dropdown lists.

---

## Troubleshooting

### Toolbar Not Visible

- Verify the extension is turned ON.
- Refresh the Oracle Fusion page.

### PDF Not Generated

- Verify `jspdf.umd.min.js` exists in the `libs` folder.

### Popup/Menu Missing in Screenshot

- Use **⏱ Delayed Capture**
- Or use **Ctrl + Shift + 1**

---

## Version

**Version:** 2.0  
**Platform:** Google Chrome  
**Purpose:** Oracle Fusion Manual Testing Evidence Generation