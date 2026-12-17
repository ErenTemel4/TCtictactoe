const startScreen = document.getElementById("start-screen");
const gameScreen = document.getElementById("game-screen");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const statusText = document.getElementById("status");
const cells = document.querySelectorAll(".cell");

const copyCodeBtn = document.getElementById("copy-code-btn");
const javaCodeEl = document.getElementById("java-code");

let tahta;
let oyuncu;
let oyunBitti;
let hamle;

const kazananKombinasyonlar = [
  // Satırlar
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  // Sütunlar
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  // Çaprazlar
  [0, 4, 8],
  [2, 4, 6]
];

function oyunuSifirla() {
  tahta = ["", "", "", "", "", "", "", "", ""];
  oyuncu = "X";
  oyunBitti = false;
  hamle = 0;
  statusText.textContent = `Oyuncu ${oyuncu} sırası`;

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
  });
}

function kazandiMi() {
  return kazananKombinasyonlar.some(([a, b, c]) => {
    return (
      tahta[a] === oyuncu &&
      tahta[b] === oyuncu &&
      tahta[c] === oyuncu
    );
  });
}

function hucreyeTiklandi(e) {
  const cell = e.target;
  const index = Number(cell.dataset.index);

  if (oyunBitti || tahta[index] !== "") {
    return;
  }

  tahta[index] = oyuncu;
  cell.textContent = oyuncu;
  cell.disabled = true;
  hamle++;

  if (kazandiMi()) {
    oyunBitti = true;
    statusText.textContent = `Oyuncu ${oyuncu} KAZANDI!`;
    tumHucreleriKilitle();
  } else if (hamle === 9) {
    oyunBitti = true;
    statusText.textContent = "Oyun berabere!";
  } else {
    oyuncu = oyuncu === "X" ? "O" : "X";
    statusText.textContent = `Oyuncu ${oyuncu} sırası`;
  }
}

function tumHucreleriKilitle() {
  cells.forEach((cell) => {
    cell.disabled = true;
  });
}

startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  oyunuSifirla();
});

restartBtn.addEventListener("click", oyunuSifirla);

cells.forEach((cell) => {
  cell.addEventListener("click", hucreyeTiklandi);
});

if (copyCodeBtn && javaCodeEl) {
  copyCodeBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(javaCodeEl.textContent);
      const originalText = copyCodeBtn.textContent;
      copyCodeBtn.textContent = "Kopyalandı!";
      setTimeout(() => {
        copyCodeBtn.textContent = originalText;
      }, 1500);
    } catch (err) {
      copyCodeBtn.textContent = "Kopyalanamadı";
    }
  });
}