function fact(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("fact(n) requires a positive integer or zero");
  }
  if (n === 0 || n === 1) {
    return 1;
  }
  let result = 1;
  for (let i = 2; i <= n; i += 1) {
    result *= i;
  }
  return result;
}

function applique(f, tab) {
  return tab.map(function (value) {
    return f(value);
  });
}

console.log("factorielle(6)=", fact(6));
console.log("applique(fact,[1..6])=", applique(fact, [1, 2, 3, 4, 5, 6]));
console.log(
  "applique(anonyme,[1..6])=",
  applique(function (n) {
    return n + 1;
  }, [1, 2, 3, 4, 5, 6])
);

let msgs = [
  { msg: "Hello World", pseudo: "system", date: new Date().toISOString() },
  { msg: "Blah Blah", pseudo: "system", date: new Date().toISOString() },
  { msg: "I love cats", pseudo: "system", date: new Date().toISOString() },
];

let darkTheme = false;

const listEl = document.getElementById("messages-list");
const sendBtn = document.getElementById("send-btn");
const refreshBtn = document.getElementById("refresh-btn");
const themeBtn = document.getElementById("theme-btn");
const textareaEl = document.getElementById("new-message");
const pseudoEl = document.getElementById("pseudo");
const apiUrlEl = document.getElementById("api-url");

function normalizeBaseUrl(url) {
  const value = url.trim();
  return value ? value.replace(/\/+$/, "") : window.location.origin;
}

function formatDate(isoDate) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return "date inconnue";
  }
  return date.toLocaleString("fr-FR");
}

function update(tab) {
  listEl.innerHTML = "";
  tab.forEach(function (entry, index) {
    const li = document.createElement("li");
    li.textContent =
      "#" +
      index +
      " [" +
      formatDate(entry.date) +
      "] " +
      (entry.pseudo || "anonymous") +
      " : " +
      entry.msg;
    listEl.appendChild(li);
  });
}

async function fetchMessages() {
  const baseUrl = normalizeBaseUrl(apiUrlEl.value);
  const response = await fetch(baseUrl + "/msg/getAll");
  if (!response.ok) {
    throw new Error("Impossible de recuperer /msg/getAll");
  }
  msgs = await response.json();
  update(msgs);
}

async function sendMessage() {
  const message = textareaEl.value.trim();
  if (!message) {
    return;
  }

  const baseUrl = normalizeBaseUrl(apiUrlEl.value);
  const pseudo = (pseudoEl.value.trim() || "anonymous");
  const targetUrl =
    baseUrl +
    "/msg/post/" +
    encodeURIComponent(message) +
    "?pseudo=" +
    encodeURIComponent(pseudo);

  const response = await fetch(targetUrl);
  if (!response.ok) {
    throw new Error("Impossible de poster le message");
  }

  textareaEl.value = "";
  await fetchMessages();
}

sendBtn.addEventListener("click", function () {
  sendMessage().catch(function (error) {
    console.error(error);
    alert("Erreur lors de l'envoi du message.");
  });
});

refreshBtn.addEventListener("click", function () {
  fetchMessages().catch(function (error) {
    console.error(error);
    alert("Erreur lors du rafraichissement.");
  });
});

themeBtn.addEventListener("click", function () {
  darkTheme = !darkTheme;
  document.body.classList.toggle("theme-dark", darkTheme);
  document.body.classList.toggle("theme-light", !darkTheme);
});

apiUrlEl.value = window.location.origin;
fetchMessages().catch(function (error) {
  console.error(error);
  update(msgs);
});
