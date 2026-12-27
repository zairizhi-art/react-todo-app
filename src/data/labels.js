export const labels = [
  { value: "none", text: "なし", color: "#e5e5e5" },
  { value: "work", text: "仕事", color: "#dbeafe" },
  { value: "private", text: "プライベート", color: "#fce7f3" },
  { value: "study", text: "勉強", color: "#dcfce7" },
];

export const getLabelColor = (value) =>
  labels.find((label) => label.value === value)?.color || "#e5e5e5";