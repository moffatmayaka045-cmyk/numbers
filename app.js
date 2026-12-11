const input = document.getElementById("numbersInput");
const output = document.getElementById("resultsOutput");
const inputCount = document.getElementById("inputCount");
const totalCount = document.getElementById("totalCount");
const invalidCount = document.getElementById("invalidCount");
const duplicateCount = document.getElementById("duplicateCount");
const outputStatus = document.getElementById("outputStatus");
const notice = document.getElementById("notice");
const copyBtn = document.getElementById("copyBtn");
const clearOutputBtn = document.getElementById("clearOutputBtn");

let cleanedNumbers = [];

function extractEntries(value) {
  return value
    .split(/[\n\r,;\t]+/)
    .map(item => item.trim())
    .filter(Boolean);
}

function digitsOnly(value) {
  return value.replace(/\D/g, "");
}

function formatNumber(raw) {
  const digits = digitsOnly(raw);
  if (!digits) return "";

  // Avoid adding the prefix a second time to numbers already formatted
  // by this tool (4 followed by a Kenyan 254... number).
  if (digits.length === 13 && digits.startsWith("425")) return digits;

  return `4${digits}`;
}

function updateInputCount() {
  const count = extractEntries(input.value).length;
  inputCount.textContent = `${count} ${count === 1 ? "entry" : "entries"} detected`;
}

function cleanNumbers() {
  const entries = extractEntries(input.value);
  const formatted = [];
  let invalid = 0;

  for (const entry of entries) {
    const number = formatNumber(entry);
    if (!number || number.length < 5) {
      invalid++;
      continue;
    }
    formatted.push(number);
  }

  const seen = new Set();
  let duplicates = 0;
  for (const number of formatted) {
    if (seen.has(number)) duplicates++;
    seen.add(number);
  }

  cleanedNumbers = formatted;
  output.value = formatted.join("\n");
  totalCount.textContent = formatted.length;
  invalidCount.textContent = invalid;
  duplicateCount.textContent = duplicates;
  outputStatus.textContent = formatted.length
    ? `${formatted.length} number${formatted.length === 1 ? "" : "s"} ready`
    : "No valid numbers found";
  copyBtn.disabled = formatted.length === 0;
  clearOutputBtn.disabled = entries.length === 0;

  notice.textContent = formatted.length
    ? "Numbers cleaned. Duplicates are kept in the output; the duplicate counter helps you review them."
    : "No valid numbers were found. Check the input and try again.";
}

function clearOutput() {
  cleanedNumbers = [];
  output.value = "";
  totalCount.textContent = "0";
  invalidCount.textContent = "0";
  duplicateCount.textContent = "0";
  outputStatus.textContent = "No numbers processed yet";
  copyBtn.disabled = true;
  clearOutputBtn.disabled = true;
  notice.textContent = "Output cleared. Your input is unchanged.";
}

async function copyAll() {
  if (!cleanedNumbers.length) return;
  const text = cleanedNumbers.join("\n");

  try {
    await navigator.clipboard.writeText(text);
    notice.textContent = `Copied ${cleanedNumbers.length} number${cleanedNumbers.length === 1 ? "" : "s"} to your clipboard.`;
  } catch {
    output.focus();
    output.select();
    const copied = document.execCommand("copy");
    notice.textContent = copied
      ? `Copied ${cleanedNumbers.length} numbers to your clipboard.`
      : "Copy was blocked by your browser. Select the output and press Ctrl+C.";
  }
}

document.getElementById("cleanBtn").addEventListener("click", cleanNumbers);
clearOutputBtn.addEventListener("click", clearOutput);
document.getElementById("clearInputBtn").addEventListener("click", () => {
  input.value = "";
  updateInputCount();
  input.focus();
});
copyBtn.addEventListener("click", copyAll);
input.addEventListener("input", updateInputCount);
input.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") cleanNumbers();
});

updateInputCount();
