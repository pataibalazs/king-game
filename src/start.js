// Begins the game as soon as today's guests are known, see day-plan.js. So nobody in the hall has to be swapped later.
async function beginGame() {
  if (DayPlan.hasServer) await dayPlanOpened;
  const script = document.createElement('script');
  script.src = 'src/main.js';
  document.body.append(script);
}

// A page can stay open for days. On a new date it begins again from what was saved, so that the guests of this date come
// before anybody has been seen. Nothing happens when the kingdom could not be saved or the page could not be loaded.
const openedOn = localDate();
function lookForNewDate() {
  const isNewDate = localDate() !== openedOn;
  const isSaved = kingdomSave.text !== null && !kingdomSave.isOff;
  const canLoad = DayPlan.hasServer && navigator.onLine;
  if (!document.hidden && isNewDate && isSaved && canLoad) location.reload();
}

document.addEventListener('visibilitychange', lookForNewDate);
beginGame();
