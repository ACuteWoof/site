function setDateTheme() {
  const today = new Date();
  const day = today.getDate(); // 1 - 31

  let theme = "default";

  if (day === 12) {
    theme = "rose-pine";
  }

  document.documentElement.setAttribute("data-theme", theme);
}

setDateTheme();
