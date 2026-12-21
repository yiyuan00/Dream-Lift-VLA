const tasks = [
  {
    id: "bear",
    title: "Put Bear in Box",
    description: "Pick up the toy bear and place it in the box.",
    conditions: [["background", "Background"], ["light", "Lighting"], ["height", "Box height"]],
  },
  {
    id: "bowls",
    title: "Stack Bowls",
    description: "Pick up one bowl and stack it on the other.",
    conditions: [
      ["background", "Background"], ["light", "Lighting"], ["height-1", "Height 1"],
      ["height-2", "Height 2"], ["height-3", "Height 3"],
      ["novel-1", "Novel object 1"], ["novel-2", "Novel object 2"],
    ],
  },
  {
    id: "serve",
    title: "Serve Food",
    description: "Place a plate on the table, then set the bowl of food onto it.",
    conditions: [
      ["background", "Background"], ["light", "Lighting"],
      ["novel-1", "Novel object 1"], ["novel-2", "Novel object 2"],
    ],
  },
  {
    id: "hotdog",
    title: "Put Hotdog in Drawer",
    description: "Grasp the hotdog from the rotating turntable, place it in the drawer, and close the drawer.",
    conditions: [["light", "Lighting"], ["height", "Drawer height"]],
  },
];

const demoGrid = document.querySelector("#demo-grid");
const interactionDemo = document.querySelector("#interaction-demo");

for (const task of tasks) {
  const card = document.createElement("article");
  card.className = "demo-card";
  card.innerHTML = `
    <h3></h3>
    <video controls muted playsinline preload="none"></video>
    <p></p>
    <div class="condition-row">
      <label for="condition-${task.id}">Condition</label>
      <select id="condition-${task.id}" aria-label="${task.title} condition"></select>
    </div>`;
  card.querySelector("h3").textContent = task.title;
  card.querySelector("p").textContent = task.description;

  const video = card.querySelector("video");
  const select = card.querySelector("select");
  for (const [id, label] of [["id", "In-distribution"], ...task.conditions]) {
    select.add(new Option(label, id));
  }

  function setClip() {
    const basename = `${task.id}-${select.value}`;
    video.pause();
    video.poster = `assets/images/${basename}.jpg`;
    video.src = `assets/video/${basename}.mp4`;
    video.setAttribute("aria-label", `${task.title}, ${select.selectedOptions[0].text}`);
  }

  select.addEventListener("change", setClip);
  setClip();
  demoGrid.insertBefore(card, interactionDemo);
}

const videos = [...document.querySelectorAll("video")];
const demos = demoGrid.querySelectorAll("video");
const speed = document.querySelector("#playback-speed");

function applySpeed() {
  const rate = Number(speed.value);
  for (const video of demos) {
    video.defaultPlaybackRate = rate;
    video.playbackRate = rate;
  }
}

speed.addEventListener("change", applySpeed);
applySpeed();

for (const video of videos) {
  video.addEventListener("play", () => {
    for (const other of videos) {
      if (other !== video) other.pause();
    }
  });
}

