
const story = document.getElementById('story');
const style = document.getElementById('style');
const language = document.getElementById('language');
const duration = document.getElementById('duration');
const result = document.getElementById('result');
const copy = document.getElementById('copy');

let project = '';

document.getElementById('generate').addEventListener('click', () => {
  const text = story.value.trim();

  if (!text) {
    result.textContent = 'पहले अपनी कहानी लिखें।';
    copy.disabled = true;
    return;
  }

  const length = duration.value === 'custom'
    ? 'कई सीन जोड़कर लंबा वीडियो'
    : duration.value + ' सेकंड';

  project = `Tiger AI Animation Project

कहानी:
${text}

स्टाइल: ${style.value}
भाषा: ${language.value}
लंबाई: ${length}

अगला चरण: AI Video Generation से जोड़ना।`;

  result.textContent = project;
  copy.disabled = false;
});

copy.addEventListener('click', async () => {
  if (!project) return;

  try {
    await navigator.clipboard.writeText(project);
    copy.textContent = 'कॉपी हो गया ✓';
  } catch (e) {
    result.textContent = project + '\n\nटेक्स्ट को दबाकर कॉपी करें।';
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

