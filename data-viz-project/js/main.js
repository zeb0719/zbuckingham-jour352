// =========================================
// Interactive Narrator: "Penny's Insight"
// Syncs reliably with chapter scroll position AND supports Prev / Next buttons
// =========================================

const pennyInsights = [
  {
    title: `My Scales!`,
    text: `Did you know Pangolins are the only mammals in the world fully covered by scales? My scales are made of Keratin, just like your hair and nails!`
  },
  {
    title: `Danger Everywhere!`,
    text: `Our poaching problem isn't just in my home of Africa. An estimated 170,000 to 180,000 pangolins were captured every year in China during the 1960s. That was a big hit to our population that's been hard to recover from!`
  },
  {
    title: `Mama Pango!`,
    text: `Baby pangolins will ride their mother's back for 3-4 months! We stay with our moms for about the first two years of our lives.`
  },
  {
    title: `Penny Out!`,
    text: `Please look into the conservation groups working to save me and my family! Thanks for learning about me!`
  }
];

let currentIndex = -1;

const topicEl = document.getElementById("penny-topic");
const textEl = document.getElementById("penny-text");
const counterEl = document.getElementById("penny-counter");
const prevBtn = document.getElementById("penny-prev");
const nextBtn = document.getElementById("penny-next");
const chapters = Array.from(document.querySelectorAll(".story-chapter"));

// Render the selected insight into Penny's sticky sidebar card
function updatePennyCard(index) {
  if (index === currentIndex || !pennyInsights[index]) return;
  currentIndex = index;
  topicEl.textContent = pennyInsights[currentIndex].title;
  textEl.textContent = pennyInsights[currentIndex].text;
  counterEl.textContent = `${currentIndex + 1} / ${pennyInsights.length}`;
}

// Button click controls (wraps around at start/end)
prevBtn.addEventListener("click", () => {
  const baseIndex = currentIndex < 0 ? 0 : currentIndex;
  const newIndex = (baseIndex - 1 + pennyInsights.length) % pennyInsights.length;
  updatePennyCard(newIndex);
});

nextBtn.addEventListener("click", () => {
  const baseIndex = currentIndex < 0 ? 0 : currentIndex;
  const newIndex = (baseIndex + 1) % pennyInsights.length;
  updatePennyCard(newIndex);
});

// Scroll-position sync: finds whichever chapter is currently active in the viewport
function syncPennyWithScroll() {
  const triggerPoint = window.innerHeight * 0.35;
  let activeChapterIndex = 0;

  chapters.forEach((chapter, idx) => {
    const rect = chapter.getBoundingClientRect();
    if (rect.top <= triggerPoint) {
      activeChapterIndex = idx;
    }
  });

  updatePennyCard(activeChapterIndex);
}

window.addEventListener("scroll", syncPennyWithScroll, { passive: true });
window.addEventListener("load", syncPennyWithScroll);
syncPennyWithScroll();
// Mobile Pop-Up Minimize / Expand Toggle
const pennyCard = document.getElementById("penny-card");
const pennyToggle = document.getElementById("penny-toggle");

if (pennyCard && pennyToggle) {
  // Start collapsed as a compact pill on mobile screens so it doesn't cover the hero
  if (window.innerWidth < 992) {
    pennyCard.classList.add("is-collapsed");
    pennyToggle.textContent = "+";
    pennyToggle.setAttribute("aria-expanded", "false");
    pennyToggle.setAttribute("aria-label", "Expand Penny's Insight");
  }

  pennyToggle.addEventListener("click", () => {
    const collapsed = pennyCard.classList.toggle("is-collapsed");
    pennyToggle.textContent = collapsed ? "+" : "\u2212";
    pennyToggle.setAttribute("aria-expanded", String(!collapsed));
    pennyToggle.setAttribute("aria-label", collapsed ? "Expand Penny's Insight" : "Minimize Penny's Insight");
  });
}