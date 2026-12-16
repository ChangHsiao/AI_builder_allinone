// 說明段落的程式碼區塊複製鈕；不支援 JavaScript 時區塊仍可手動選取。
function addCopyButton(block) {
  const code = block.querySelector("code");
  if (!code) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "copy-code";
  button.textContent = "複製";
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "已複製";
      button.dataset.copied = "";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "已選取";
    }
    setTimeout(() => {
      button.textContent = "複製";
      delete button.dataset.copied;
    }, 1600);
  });
  block.append(button);
}

for (const block of document.querySelectorAll(".code-block")) addCopyButton(block);

const installHelp = document.querySelector("#detail-install-help");
installHelp?.addEventListener("click", () => document.querySelector("#detail")?.close());
