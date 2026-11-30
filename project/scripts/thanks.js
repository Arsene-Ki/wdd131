// Confirmation page: show what was sent and count the questions asked.

const params = new URLSearchParams(window.location.search);
const countMessage = document.querySelector(`#count-message`);
const summary = document.querySelector(`#summary`);

function getQuestionCount() {
  return Number(localStorage.getItem(storageKeys.questions)) || 0;
}

// Add one to the saved total each time a question is sent.
function addQuestion() {
  const total = getQuestionCount() + 1;

  localStorage.setItem(storageKeys.questions, total);
  return total;
}

function showCount(total) {
  const word = total === 1 ? `question` : `questions`;

  countMessage.textContent = `You have sent ${total} ${word} from this browser.`;
}

function buildEntries() {
  const interests = params.getAll(`interests`);

  return [
    [`Name`, params.get(`name`)],
    [`Email`, params.get(`email`)],
    [`Travel month`, params.get(`travel-month`)],
    [`Number of travelers`, params.get(`travelers`)],
    [`Interests`, interests.length > 0 ? interests.join(`, `) : `None selected`],
    [`Saved destinations`, params.get(`saved-parks`) || `None saved`],
    [`Your question`, params.get(`message`) || `No message`]
  ];
}

function showSummary(entries) {
  entries.forEach(([label, value]) => {
    const term = document.createElement(`dt`);
    const detail = document.createElement(`dd`);

    term.textContent = label;
    detail.textContent = value;
    summary.append(term, detail);
  });
}

if (params.has(`name`)) {
  localStorage.setItem(storageKeys.name, params.get(`name`));
  showCount(addQuestion());
  showSummary(buildEntries());
} else {
  showCount(getQuestionCount());
  summary.textContent = `No question was sent. Please use the contact form.`;
}
