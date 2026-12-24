// The windows of the game slide in when they open. A click that is aimed at a moving button can hit its neighbour, so a
// test waits until the window stands still.
export async function openWindow(tab, button, dialog) {
  await tab.click(button);
  await tab.until(`document.querySelector('${dialog}').open`);
  await tab.run(`(async () => {
    const motions = document.querySelector('${dialog}').getAnimations();
    await Promise.all(motions.map((motion) => motion.finished));
  })()`);
}

export async function turnToPage(tab, page) {
  const button = `[data-page="${page}"]`;
  await tab.click(button);
  await tab.until(`document.querySelector('${button}').getAttribute('aria-current') === 'page'`, 2);
}
