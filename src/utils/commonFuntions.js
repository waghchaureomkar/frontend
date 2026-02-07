//  String manipulation function ==============================>>

export function capitalizeWordsFormat(str) {
  return str
    .replace(/^\s+/, "") // Only remove leading spaces
    .split(" ")
    .map((word) =>
      word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : ""
    )
    .join(" ");
}

// ==============================================================>>>
export const handleKeyDownMobile = (e) => {
  const allowedKeys = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"];
  if (e.ctrlKey || e.metaKey) return;
  if (!/[0-9]/.test(e.key) && !allowedKeys.includes(e.key)) {
    e.preventDefault();
  }
};
