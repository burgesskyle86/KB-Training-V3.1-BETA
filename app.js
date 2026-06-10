const APP_DATA_VERSION = 3;
const STORAGE_APP_KEY = "kb-training-app-data-v3";
const STORAGE_HISTORY_KEY = "kb-training-history-v1";
const STORAGE_TEMPLATES_KEY = "kb-training-templates-v2";
const BACKUP_INTERVAL_DAYS = 30;

const evenKg = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26];
const weightOptions = [
  "", "Bodyweight", "Band",
  ...evenKg.map(kg => `Single ${kg} kg`),
  ...evenKg.map(kg => `Double ${kg} kg`),
  ...evenKg.map(kg => `${kg} kg`),
  ...evenKg.map(kg => `${kg} kg + ${kg} kg`),
  "Custom"
];

const exerciseLibrary = [
  { id: "double_kb_front_squat", name: "Double KB Front Squat", category: "Squat", equipment: "Double KB", muscles: ["Quads", "Glutes", "Core"], defaultWeight: "Double 12 kg", defaultTarget: "2 sets AMRAP", progressionType: "strength" },
  { id: "kb_bench_press", name: "KB Bench Press", category: "Press", equipment: "Single/Double KB", muscles: ["Chest", "Triceps", "Shoulders"], defaultWeight: "", defaultTarget: "2 sets AMRAP", progressionType: "strength" },
  { id: "double_kb_strict_press", name: "Double KB Strict Press", category: "Press", equipment: "Double KB", muscles: ["Shoulders", "Triceps", "Core"], defaultWeight: "Double 10 kg", defaultTarget: "2 sets AMRAP", progressionType: "strength" },
  { id: "lean_away_lateral_raise", name: "Lean-Away Lateral Raise", category: "Shoulders", equipment: "KB/DB", muscles: ["Side Delts"], defaultWeight: "", defaultTarget: "2 sets AMRAP", progressionType: "accessory" },
  { id: "single_leg_calf_raise", name: "Single-Leg Calf Raise", category: "Calves", equipment: "Bodyweight/KB", muscles: ["Calves"], defaultWeight: "Bodyweight", defaultTarget: "4 x 15", progressionType: "accessory" },
  { id: "box_jump", name: "Box Jump", category: "Athletic", equipment: "Box", muscles: ["Quads", "Glutes", "Calves"], defaultWeight: "Bodyweight", defaultTarget: "4 x 5", progressionType: "fixed" },
  { id: "jump_rope_finisher", name: "Jump Rope Finisher", category: "Conditioning", equipment: "Jump Rope", muscles: ["Calves", "Conditioning"], defaultWeight: "", defaultTarget: "8 rounds: 30 sec on / 30 sec off", progressionType: "fixed" },
  { id: "dead_bug", name: "Dead Bug", category: "Core", equipment: "Bodyweight", muscles: ["Core"], defaultWeight: "Bodyweight", defaultTarget: "2 x 10 per side", progressionType: "accessory" },
  { id: "suitcase_carry", name: "Suitcase Carry", category: "Carry", equipment: "Single KB", muscles: ["Core", "Obliques", "Grip"], defaultWeight: "", defaultTarget: "2 carries per side, 30-50 steps", progressionType: "carry" },
  { id: "reverse_crunch", name: "Reverse Crunch", category: "Core", equipment: "Bodyweight", muscles: ["Abs"], defaultWeight: "Bodyweight", defaultTarget: "2 sets AMRAP", progressionType: "accessory" },
  { id: "heavy_kb_swing", name: "Heavy KB Swing", category: "Hinge", equipment: "Single KB", muscles: ["Glutes", "Hamstrings", "Back", "Grip"], defaultWeight: "Single 16 kg", defaultTarget: "4 x 15", progressionType: "fixed" },
  { id: "nordic_curl", name: "Nordic Curl", category: "Hamstrings", equipment: "Nordic Bench", muscles: ["Hamstrings"], defaultWeight: "Bodyweight", defaultTarget: "2 sets AMRAP", progressionType: "strength" },
  { id: "rear_delt_row", name: "Rear Delt Row", category: "Back", equipment: "KB", muscles: ["Rear Delts", "Upper Back"], defaultWeight: "", defaultTarget: "2 sets AMRAP", progressionType: "accessory" },
  { id: "band_face_pull", name: "Band Face Pull", category: "Back", equipment: "Band", muscles: ["Rear Delts", "Upper Back"], defaultWeight: "Band", defaultTarget: "2-3 sets AMRAP", progressionType: "accessory" },
  { id: "trx_reverse_fly", name: "TRX Reverse Fly", category: "Back", equipment: "TRX", muscles: ["Rear Delts", "Upper Back"], defaultWeight: "Bodyweight", defaultTarget: "2-3 sets AMRAP", progressionType: "accessory" },
  { id: "band_pull_apart", name: "Band Pull-Apart", category: "Back", equipment: "Band", muscles: ["Rear Delts", "Upper Back"], defaultWeight: "Band", defaultTarget: "2-3 sets AMRAP", progressionType: "accessory" },
  { id: "farmer_carry", name: "Farmer Carry", category: "Carry", equipment: "Double KB", muscles: ["Traps", "Grip", "Core"], defaultWeight: "Double 12 kg", defaultTarget: "4 x 40 steps", progressionType: "carry" },
  { id: "bottom_up_carry", name: "Bottom-Up Carry", category: "Carry", equipment: "Single KB", muscles: ["Grip", "Shoulder Stability", "Core"], defaultWeight: "Single 10 kg", defaultTarget: "3 x 20-30 steps per side", progressionType: "carry" },
  { id: "rack_carry", name: "Rack Carry", category: "Carry", equipment: "Single/Double KB", muscles: ["Core", "Upper Back", "Grip"], defaultWeight: "", defaultTarget: "2-4 carries", progressionType: "carry" },
  { id: "kb_shrug_hold", name: "KB Shrug Hold", category: "Traps", equipment: "KB", muscles: ["Traps", "Grip"], defaultWeight: "", defaultTarget: "4 x 15", progressionType: "accessory" },
  { id: "roman_chair_extension", name: "Roman Chair Extension", category: "Posterior Chain", equipment: "Roman Chair", muscles: ["Low Back", "Glutes", "Hamstrings"], defaultWeight: "Bodyweight", defaultTarget: "3 x 12", progressionType: "accessory" },
  { id: "rice_bucket", name: "Rice Bucket", category: "Forearms", equipment: "Rice Bucket", muscles: ["Forearms", "Grip", "Wrist"], defaultWeight: "", defaultTarget: "3 rounds", progressionType: "fixed" },
  { id: "double_kb_squat_pulse", name: "Double KB Squat Pulse", category: "Squat", equipment: "Double KB", muscles: ["Quads", "Glutes", "Core"], defaultWeight: "", defaultTarget: "4 x 12", progressionType: "strength" },
  { id: "bulgarian_split_squat", name: "Bulgarian Split Squat", category: "Squat", equipment: "KB/Bench", muscles: ["Quads", "Glutes"], defaultWeight: "", defaultTarget: "4 x 10", progressionType: "strength" },
  { id: "kb_squeeze_press", name: "KB Squeeze Press", category: "Press", equipment: "KB", muscles: ["Chest", "Triceps"], defaultWeight: "", defaultTarget: "4 x 12", progressionType: "strength" },
  { id: "kb_pullover", name: "KB Pullover", category: "Chest/Back", equipment: "KB/Bench", muscles: ["Lats", "Chest", "Core"], defaultWeight: "", defaultTarget: "3 x 12", progressionType: "accessory" },
  { id: "lateral_raise", name: "Lateral Raise", category: "Shoulders", equipment: "KB/DB", muscles: ["Side Delts"], defaultWeight: "", defaultTarget: "4 x 12", progressionType: "accessory" },
  { id: "calf_pause", name: "Calf Pause", category: "Calves", equipment: "Bodyweight/KB", muscles: ["Calves"], defaultWeight: "Bodyweight", defaultTarget: "5 x 15", progressionType: "accessory" },
  { id: "conditioning_circuit", name: "Conditioning Circuit", category: "Conditioning", equipment: "KB/Box/Rope", muscles: ["Full Body", "Conditioning"], defaultWeight: "", defaultTarget: "8-10 min: 12 swings / 10 step-ups / 30 sec rope", progressionType: "fixed" },
  { id: "single_arm_row", name: "Single-Arm Row", category: "Back", equipment: "Single KB", muscles: ["Lats", "Upper Back", "Grip"], defaultWeight: "", defaultTarget: "2-4 sets", progressionType: "strength" },
  { id: "double_clean", name: "Double KB Clean", category: "Clean", equipment: "Double KB", muscles: ["Glutes", "Hamstrings", "Upper Back", "Core"], defaultWeight: "", defaultTarget: "3-4 sets", progressionType: "strength" },
  { id: "double_long_cycle", name: "Double KB Long Cycle", category: "Clean + Jerk", equipment: "Double KB", muscles: ["Full Body", "Shoulders", "Legs", "Conditioning"], defaultWeight: "", defaultTarget: "5 min practice", progressionType: "fixed" },
  { id: "goblet_squat", name: "Goblet Squat", category: "Squat", equipment: "Single KB", muscles: ["Quads", "Glutes", "Core"], defaultWeight: "", defaultTarget: "3-4 sets", progressionType: "strength" },
  { id: "kb_clean", name: "KB Clean", category: "Clean", equipment: "Single KB", muscles: ["Glutes", "Hamstrings", "Upper Back", "Core"], defaultWeight: "", defaultTarget: "3-4 sets", progressionType: "strength" },
  { id: "kb_snatch", name: "KB Snatch", category: "Ballistic", equipment: "Single KB", muscles: ["Full Body", "Shoulders", "Grip"], defaultWeight: "", defaultTarget: "3-4 sets", progressionType: "strength" },
  { id: "kb_high_pull", name: "KB High Pull", category: "Ballistic", equipment: "Single KB", muscles: ["Upper Back", "Shoulders", "Grip"], defaultWeight: "", defaultTarget: "3-4 sets", progressionType: "strength" },
  { id: "halo", name: "KB Halo", category: "Mobility", equipment: "Single KB", muscles: ["Shoulders", "Upper Back", "Core"], defaultWeight: "", defaultTarget: "2-3 rounds", progressionType: "fixed" }
];

function libraryItem(id) { return exerciseLibrary.find(e => e.id === id); }
function item(id) {
  const ex = libraryItem(id);
  return {
    id,
    primaryId: id,
    name: ex?.name || id,
    primaryName: ex?.name || id,
    weight: ex?.defaultWeight || "",
    target: ex?.defaultTarget || "",
    progressionType: ex?.progressionType || "strength"
  };
}

const defaultTemplates = {
  "Strength Day": [
    item("double_kb_front_squat"), item("kb_bench_press"), item("double_kb_strict_press"), item("lean_away_lateral_raise"),
    item("single_leg_calf_raise"), item("box_jump"), item("jump_rope_finisher"), item("dead_bug"), item("suitcase_carry"), item("reverse_crunch")
  ],
  "Athletic Day": [
    item("heavy_kb_swing"), item("nordic_curl"), item("rear_delt_row"), item("farmer_carry"), item("bottom_up_carry"),
    item("kb_shrug_hold"), item("roman_chair_extension"), item("rice_bucket")
  ],
  "Growth Day": [
    item("double_kb_squat_pulse"), item("bulgarian_split_squat"), item("kb_squeeze_press"), item("kb_pullover"), item("lateral_raise"),
    item("rear_delt_row"), item("calf_pause"), item("conditioning_circuit")
  ]
};

let appData = null;
let pendingReplace = null;
let workoutStartTime = null;
let timerInterval = null;
let lastSummary = null;

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
function todayIso() { return new Date().toISOString(); }
function formatDuration(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
function nextAfter(workout) {
  if (workout === "Strength Day") return "Athletic Day";
  if (workout === "Athletic Day") return "Growth Day";
  return "Strength Day";
}

function normalizeWeight(value) {
  if (!value) return "";
  const v = String(value).trim();
  const doubleMatch = v.match(/^(\d+)\s*kg\s*\+\s*\1\s*kg$/i);
  if (doubleMatch) return `Double ${doubleMatch[1]} kg`;
  const kgMatch = v.match(/^(\d+)\s*kg$/i);
  if (kgMatch) return `Single ${kgMatch[1]} kg`;
  return v;
}
function normalizeExercise(ex) {
  const lib = libraryItem(ex.id) || exerciseLibrary.find(e => e.name === ex.name);
  const primaryLib = libraryItem(ex.primaryId) || lib;
  return {
    id: ex.id || lib?.id || ex.name,
    primaryId: ex.primaryId || ex.id || lib?.id || ex.name,
    name: ex.name || lib?.name || ex.id,
    primaryName: ex.primaryName || primaryLib?.name || ex.name || ex.id,
    weight: normalizeWeight(ex.weight || lib?.defaultWeight || ""),
    target: ex.target || lib?.defaultTarget || "",
    progressionType: ex.progressionType || lib?.progressionType || "strength"
  };
}
function normalizeTemplates(rawTemplates) {
  const base = rawTemplates || defaultTemplates;
  const normalized = {};
  Object.keys(base).forEach(day => {
    normalized[day] = (base[day] || []).map(normalizeExercise);
  });
  return normalized;
}
function newDefaultData() {
  return {
    appDataVersion: APP_DATA_VERSION,
    createdAt: todayIso(),
    updatedAt: todayIso(),
    settings: { lastBackupDate: null },
    templates: normalizeTemplates(defaultTemplates),
    history: []
  };
}
function migrateToV3(data) {
  const next = data && typeof data === "object" ? data : {};
  if (!next.templates) {
    try { next.templates = JSON.parse(localStorage.getItem(STORAGE_TEMPLATES_KEY) || "null"); } catch { next.templates = null; }
  }
  if (!next.history) {
    try { next.history = JSON.parse(localStorage.getItem(STORAGE_HISTORY_KEY) || "[]"); } catch { next.history = []; }
  }
  next.appDataVersion = APP_DATA_VERSION;
  next.settings = next.settings || {};
  next.settings.lastBackupDate = next.settings.lastBackupDate || null;
  next.templates = normalizeTemplates(next.templates || defaultTemplates);
  next.history = Array.isArray(next.history) ? next.history.map(w => ({ ...w, exercises: (w.exercises || []).map(e => ({ ...e, weight: normalizeWeight(e.weight) })) })) : [];
  next.updatedAt = todayIso();
  return next;
}
function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_APP_KEY) || "null");
    if (saved) return migrateToV3(saved);
  } catch {}
  return migrateToV3(newDefaultData());
}
function saveData() {
  appData.updatedAt = todayIso();
  localStorage.setItem(STORAGE_APP_KEY, JSON.stringify(appData));
  localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(appData.history || []));
  localStorage.setItem(STORAGE_TEMPLATES_KEY, JSON.stringify(appData.templates || {}));
}
function templates() { return appData.templates; }
function history() { return appData.history; }
function saveTemplates(data) { appData.templates = normalizeTemplates(data); saveData(); }
function saveHistory(data) { appData.history = data; saveData(); }

function progressionRange(exercise) {
  const type = exercise.progressionType || libraryItem(exercise.id)?.progressionType || "strength";
  if (type === "strength") return { min: 8, max: 15, label: "8-15 reps" };
  if (type === "accessory") return { min: 12, max: 20, label: "12-20 reps" };
  return null;
}
function qualityAllowsProgress(difficulty) { return difficulty === "Easy" || difficulty === "Good"; }
function progressionAdvice(exercise, result = null) {
  const range = progressionRange(exercise);
  if (!range) return { range: "Fixed / skill work", goal: "Complete as planned", recommendation: "Track quality and consistency.", prEligible: false };
  const prev = lastExerciseResult(exercise.name);
  if (!result) {
    if (!prev) return { range: range.label, goal: `Build both sets into ${range.label}`, recommendation: "First logged result for this exercise.", prEligible: true };
    const weakSet = (prev.set1 || 0) < range.max ? "Set 1" : ((prev.set2 || 0) < range.max ? "Set 2" : "both sets");
    const goal = (prev.set1 >= range.max && prev.set2 >= range.max) ? `Repeat ${range.max}/${range.max} with Easy or Good difficulty` : `Bring ${weakSet} to ${range.max}`;
    return { range: range.label, goal, recommendation: `Stay at ${prev.weight || "current weight"} until both sets reach ${range.max}.`, prEligible: true };
  }
  const s1 = result.set1 || 0;
  const s2 = result.set2 || 0;
  const difficulty = result.difficulty || "";
  const topBoth = s1 >= range.max && s2 >= range.max;
  const belowOne = s1 < range.max || s2 < range.max;
  if (difficulty === "Pain") return { range: range.label, goal: "Do not chase load next time", recommendation: "Pain logged. Stay at this weight, modify, or replace if needed.", moveUp: false, prEligible: true };
  if (difficulty === "Form broke") return { range: range.label, goal: `Repeat with cleaner form`, recommendation: "Reps do not count toward moving up because form broke.", moveUp: false, prEligible: true };
  if (topBoth && qualityAllowsProgress(difficulty)) return { range: range.label, goal: "Move up next time", recommendation: `Both sets reached ${range.max} with ${difficulty} difficulty. Increase weight next time.`, moveUp: true, prEligible: true };
  if (topBoth) return { range: range.label, goal: `Repeat ${range.max}/${range.max} with Easy or Good difficulty`, recommendation: "You hit the reps, but quality was not Easy/Good. Stay at this weight.", moveUp: false, prEligible: true };
  if (belowOne) {
    const weakSet = s1 < range.max ? "Set 1" : "Set 2";
    const overNote = s1 > range.max || s2 > range.max ? " One set exceeded the range, but that does not count toward moving up until both sets hit the top." : "";
    return { range: range.label, goal: `Bring ${weakSet} to ${range.max}`, recommendation: `Stay at current weight. Goal next time: bring ${weakSet} to ${range.max}.${overNote}`, moveUp: false, prEligible: true };
  }
  return { range: range.label, goal: `Keep building toward ${range.max}/${range.max}`, recommendation: "Stay at current weight.", moveUp: false, prEligible: true };
}
function isRepPr(exerciseName, result) {
  const h = history();
  let bestSet = 0;
  h.forEach(w => (w.exercises || []).forEach(e => {
    if (e.name === exerciseName) bestSet = Math.max(bestSet, e.set1 || 0, e.set2 || 0);
  }));
  const currentBest = Math.max(result.set1 || 0, result.set2 || 0);
  return currentBest > bestSet && currentBest > 0;
}

function navigate(id) {
  document.querySelectorAll(".screen").forEach(screen => screen.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  if (id === "historyScreen") renderHistory();
  if (id === "progressScreen") renderProgress();
  if (id === "homeScreen") renderDashboard();
  if (id === "libraryScreen") renderLibrary();
  if (id === "summaryScreen") renderSummary();
}
function renderDashboard() {
  const h = history();
  const last = h[h.length - 1];
  document.getElementById("lastWorkout").textContent = last ? `${last.workout} on ${new Date(last.date).toLocaleDateString()}` : "None yet";
  document.getElementById("nextWorkout").textContent = last ? nextAfter(last.workout) : "Strength Day";
  const backup = appData.settings?.lastBackupDate;
  document.getElementById("lastBackup").textContent = backup ? new Date(backup).toLocaleDateString() : "Never";
}
function startWorkout() {
  workoutStartTime = Date.now();
  updateTimer();
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(updateTimer, 1000);
  navigate("workoutScreen");
}
function updateTimer() {
  const el = document.getElementById("workoutTimer");
  if (!el) return;
  el.textContent = workoutStartTime ? formatDuration(Date.now() - workoutStartTime) : "00:00";
}
function stopTimer() {
  const durationMs = workoutStartTime ? Date.now() - workoutStartTime : 0;
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = null;
  workoutStartTime = null;
  updateTimer();
  return durationMs;
}
function renderWorkoutSelect() {
  const select = document.getElementById("workoutSelect");
  const current = select.value || "Strength Day";
  select.innerHTML = Object.keys(templates()).map(name => `<option${name === current ? " selected" : ""}>${escapeHtml(name)}</option>`).join("");
}
function lastExerciseResult(exerciseName) {
  const h = history();
  for (let i = h.length - 1; i >= 0; i--) {
    const match = (h[i].exercises || []).find(e => e.name === exerciseName && (e.set1 || e.set2));
    if (match) return match;
  }
  return null;
}
function weightSelectHtml(index, value) {
  const normalized = normalizeWeight(value || "");
  const known = weightOptions.includes(normalized);
  const selectedValue = known ? normalized : "Custom";
  const options = weightOptions.map(w => `<option value="${escapeHtml(w)}"${w === selectedValue ? " selected" : ""}>${w || "Select weight"}</option>`).join("");
  const customStyle = selectedValue === "Custom" ? "" : "display:none";
  return `<select data-index="${index}" data-field="weightSelect" onchange="toggleCustomWeight(${index})">${options}</select><input style="${customStyle}" data-index="${index}" data-field="weightCustom" placeholder="Custom weight" value="${known ? "" : escapeHtml(normalized)}" />`;
}
function renderWorkout() {
  renderWorkoutSelect();
  const selected = document.getElementById("workoutSelect").value;
  const list = document.getElementById("exerciseList");
  const workout = templates()[selected] || [];
  list.innerHTML = workout.map((exercise, index) => {
    const previous = lastExerciseResult(exercise.name);
    const advice = progressionAdvice(exercise);
    const replaced = exercise.primaryName && exercise.primaryName !== exercise.name;
    const lastLine = previous ? `Last: ${previous.set1 || 0} / ${previous.set2 || 0} at ${escapeHtml(previous.weight || "-")}.` : "No previous result yet.";
    return `
      <div class="exercise-card">
        <div class="exercise-top">
          <div>
            <div class="exercise-title">${escapeHtml(exercise.name)}</div>
            ${replaced ? `<div class="exercise-meta">Replaced: ${escapeHtml(exercise.primaryName)}</div>` : `<div class="exercise-meta">Primary exercise</div>`}
            <div class="target">Target: ${escapeHtml(exercise.target)}</div>
            <div class="target"><strong>Progression Range:</strong> ${escapeHtml(advice.range)}</div>
            <div class="target"><strong>Goal Today:</strong> ${escapeHtml(advice.goal)}</div>
          </div>
          <div class="mini-buttons">
            <button type="button" onclick="moveExercise(${index}, -1)">↑</button>
            <button type="button" onclick="moveExercise(${index}, 1)">↓</button>
          </div>
        </div>
        <div class="previous">${lastLine}<br>${escapeHtml(advice.recommendation)}</div>
        <div class="button-row">
          <button type="button" onclick="editExercise(${index})">Edit</button>
          <button type="button" onclick="openReplace(${index})">Replace</button>
          <button type="button" onclick="restorePrimary(${index})">Restore</button>
        </div>
        <label>Weight</label>
        ${weightSelectHtml(index, previous?.weight || exercise.weight)}
        <div class="row">
          <div><label>Set 1</label><input type="number" inputmode="numeric" data-index="${index}" data-field="set1" /></div>
          <div><label>Set 2</label><input type="number" inputmode="numeric" data-index="${index}" data-field="set2" /></div>
        </div>
        <label>Difficulty</label>
        <select data-index="${index}" data-field="difficulty"><option></option><option>Easy</option><option>Good</option><option>Hard</option><option>Form broke</option><option>Pain</option></select>
        <label>Notes</label><textarea data-index="${index}" data-field="notes"></textarea>
      </div>`;
  }).join("");
}
function selectedWorkoutItems() { return templates()[document.getElementById("workoutSelect").value] || []; }
function updateSelectedWorkout(items) { const t = templates(); t[document.getElementById("workoutSelect").value] = items.map(normalizeExercise); saveTemplates(t); renderWorkout(); }
function toggleCustomWeight(index) {
  const sel = document.querySelector(`[data-index="${index}"][data-field="weightSelect"]`);
  const custom = document.querySelector(`[data-index="${index}"][data-field="weightCustom"]`);
  if (custom) custom.style.display = sel?.value === "Custom" ? "" : "none";
}
function getField(index, field) { const el = document.querySelector(`[data-index="${index}"][data-field="${field}"]`); return el ? el.value.trim() : ""; }
function getWeight(index) { const selected = getField(index, "weightSelect"); return selected === "Custom" ? getField(index, "weightCustom") : selected; }
function editExercise(index) {
  const items = selectedWorkoutItems();
  const ex = items[index];
  const newName = prompt("Exercise name", ex.name);
  if (newName === null || !newName.trim()) return;
  const newTarget = prompt("Target / sets / reps", ex.target || "");
  if (newTarget === null) return;
  items[index] = normalizeExercise({ ...ex, name: newName.trim(), target: newTarget.trim() });
  updateSelectedWorkout(items);
}
function moveExercise(index, direction) {
  const items = selectedWorkoutItems();
  const newIndex = index + direction;
  if (newIndex < 0 || newIndex >= items.length) return;
  [items[index], items[newIndex]] = [items[newIndex], items[index]];
  updateSelectedWorkout(items);
}
function restorePrimary(index) {
  const items = selectedWorkoutItems();
  const current = items[index];
  const primaryId = current.primaryId || current.id;
  const primary = libraryItem(primaryId);
  if (!primary) { alert("Original primary exercise could not be found in the library."); return; }
  items[index] = normalizeExercise({ ...current, id: primary.id, name: primary.name, weight: primary.defaultWeight, target: primary.defaultTarget, progressionType: primary.progressionType });
  updateSelectedWorkout(items);
}
function openReplace(index) { pendingReplace = index; document.getElementById("libraryTitle").textContent = "Replace Exercise"; navigate("libraryScreen"); }
function openAddExercise() { pendingReplace = "add"; document.getElementById("libraryTitle").textContent = "Add Exercise"; navigate("libraryScreen"); }
function chooseExercise(id) {
  const ex = libraryItem(id);
  if (!ex) return;
  const items = selectedWorkoutItems();
  if (pendingReplace === "add") {
    items.push(item(id));
  } else {
    const current = items[pendingReplace];
    items[pendingReplace] = normalizeExercise({ ...current, id: ex.id, name: ex.name, weight: ex.defaultWeight, target: ex.defaultTarget, progressionType: ex.progressionType });
  }
  pendingReplace = null;
  updateSelectedWorkout(items);
  navigate("workoutScreen");
}
function renderLibrary() {
  const search = (document.getElementById("librarySearch")?.value || "").toLowerCase();
  const category = document.getElementById("categoryFilter")?.value || "";
  const categories = [...new Set(exerciseLibrary.map(e => e.category))].sort();
  document.getElementById("categoryFilter").innerHTML = `<option value="">All categories</option>` + categories.map(c => `<option${c === category ? " selected" : ""}>${escapeHtml(c)}</option>`).join("");
  const filtered = exerciseLibrary.filter(e => {
    const haystack = `${e.name} ${e.category} ${e.equipment} ${e.muscles.join(" ")}`.toLowerCase();
    return (!search || haystack.includes(search)) && (!category || e.category === category);
  });
  document.getElementById("libraryList").innerHTML = filtered.map(e => `<div class="library-card"><strong>${escapeHtml(e.name)}</strong><br><span class="small">${escapeHtml(e.category)} • ${escapeHtml(e.equipment)}</span><br><span class="small">Muscles: ${escapeHtml(e.muscles.join(", "))}</span><button type="button" class="primary choose-btn" onclick="chooseExercise('${e.id}')">${pendingReplace === null ? "Use" : "Select"}</button></div>`).join("") || "No exercises found.";
}
function saveWorkout() {
  const workout = document.getElementById("workoutSelect").value;
  const beforeHistory = clone(history());
  const exercises = selectedWorkoutItems().map((exercise, index) => {
    const set1 = Number(getField(index, "set1") || 0);
    const set2 = Number(getField(index, "set2") || 0);
    const result = { id: exercise.id, primaryId: exercise.primaryId, name: exercise.name, primaryName: exercise.primaryName, target: exercise.target, progressionType: exercise.progressionType, weight: normalizeWeight(getWeight(index)), set1, set2, total: set1 + set2, difficulty: getField(index, "difficulty"), notes: getField(index, "notes") };
    const advice = progressionAdvice(exercise, result);
    return { ...result, progressionRange: advice.range, progressionGoal: advice.goal, progressionRecommendation: advice.recommendation, moveUpNext: !!advice.moveUp, isPr: isRepPr(exercise.name, result) };
  });
  const hasInput = exercises.some(e => e.set1 || e.set2 || e.difficulty || e.notes);
  if (!hasInput) { alert("Enter at least one rep, difficulty, or note before saving."); return; }
  const durationMs = stopTimer();
  const saved = { date: todayIso(), workout, durationMs, exercises };
  const h = history();
  h.push(saved);
  saveHistory(h);
  lastSummary = buildSummary(saved, beforeHistory);
  renderWorkout();
  renderDashboard();
  maybePromptBackup();
  navigate("summaryScreen");
}
function buildSummary(workout, oldHistory) {
  const oldBest = {};
  oldHistory.forEach(w => (w.exercises || []).forEach(e => {
    oldBest[e.name] = Math.max(oldBest[e.name] || 0, e.set1 || 0, e.set2 || 0);
  }));
  const logged = workout.exercises.filter(e => e.set1 || e.set2 || e.difficulty || e.notes);
  const prs = logged.filter(e => Math.max(e.set1 || 0, e.set2 || 0) > (oldBest[e.name] || 0) && Math.max(e.set1 || 0, e.set2 || 0) > 0);
  return { workout: workout.workout, date: workout.date, durationMs: workout.durationMs, logged, prs, next: nextAfter(workout.workout) };
}
function renderSummary() {
  if (!lastSummary) { document.getElementById("summaryContent").innerHTML = "No summary available yet."; return; }
  document.getElementById("summaryTitle").textContent = `${lastSummary.workout} Complete ✅`;
  const prHtml = lastSummary.prs.length ? lastSummary.prs.map(e => `<div class="summary-line">🏆 <strong>${escapeHtml(e.name)}</strong>: ${Math.max(e.set1 || 0, e.set2 || 0)} reps at ${escapeHtml(e.weight || "-")}</div>`).join("") : `<div class="summary-line">No new PRs today.</div>`;
  const adviceHtml = lastSummary.logged.map(e => `<div class="summary-advice"><strong>${escapeHtml(e.name)}</strong><br><span class="small">${escapeHtml(e.set1 || 0)} / ${escapeHtml(e.set2 || 0)} at ${escapeHtml(e.weight || "-")}</span><br>${escapeHtml(e.progressionRecommendation || "")}</div>`).join("");
  document.getElementById("summaryContent").innerHTML = `
    <div class="summary-card"><span class="label">Duration</span><strong>${formatDuration(lastSummary.durationMs)}</strong></div>
    <div class="summary-card"><span class="label">Personal Records</span>${prHtml}</div>
    <div class="summary-card"><span class="label">Progression Recommendations</span>${adviceHtml}</div>
    <div class="summary-card"><span class="label">Next suggested</span><strong>${escapeHtml(lastSummary.next)}</strong></div>`;
}
function clearWorkout() { if (confirm("Clear current inputs? Saved history will stay.")) renderWorkout(); }
function resetTemplates() {
  if (!confirm("Reset workouts back to the original default templates? History will stay.")) return;
  appData.templates = normalizeTemplates(defaultTemplates);
  saveData();
  renderWorkout();
}
function renderHistory() {
  const h = history().slice().reverse();
  const container = document.getElementById("historyList");
  if (!h.length) { container.innerHTML = "No saved workouts yet."; return; }
  container.innerHTML = h.map(w => {
    const exercises = (w.exercises || []).filter(e => e.set1 || e.set2 || e.difficulty || e.notes).map(e => `<div class="small"><strong>${escapeHtml(e.name)}</strong><br>Weight: ${escapeHtml(e.weight || "-")}<br>Set 1: ${e.set1 || 0} | Set 2: ${e.set2 || 0} | Total: ${e.total || 0}${e.difficulty ? `<br>Difficulty: ${escapeHtml(e.difficulty)}` : ""}${e.progressionRecommendation ? `<br>Advice: ${escapeHtml(e.progressionRecommendation)}` : ""}${e.notes ? `<br>Notes: ${escapeHtml(e.notes)}` : ""}</div>`).join("<hr>");
    return `<div class="history-card"><strong>${escapeHtml(w.workout)}</strong><br><span class="small">${new Date(w.date).toLocaleString()}${w.durationMs ? ` • ${formatDuration(w.durationMs)}` : ""}</span><hr>${exercises}</div>`;
  }).join("");
}
function renderProgress() {
  const h = history();
  const byExercise = {};
  h.forEach(workout => (workout.exercises || []).forEach(e => { if (e.total) { if (!byExercise[e.name]) byExercise[e.name] = []; byExercise[e.name].push(e); } }));
  const container = document.getElementById("progressList");
  const names = Object.keys(byExercise);
  if (!names.length) { container.innerHTML = "No rep data saved yet."; return; }
  container.innerHTML = names.map(name => {
    const entries = byExercise[name];
    const latest = entries[entries.length - 1];
    const best = entries.reduce((a, b) => Math.max(b.set1 || 0, b.set2 || 0) > Math.max(a.set1 || 0, a.set2 || 0) ? b : a, entries[0]);
    return `<div class="progress-card"><strong>${escapeHtml(name)}</strong><br><span class="small">Latest: ${latest.set1 || 0} / ${latest.set2 || 0} at ${escapeHtml(latest.weight || "-")}</span><br><span class="small">Best set: ${Math.max(best.set1 || 0, best.set2 || 0)} reps at ${escapeHtml(best.weight || "-")}</span><br><span class="small">${escapeHtml(latest.progressionRecommendation || "Keep working the plan.")}</span></div>`;
  }).join("");
}
function deleteAllHistory() {
  if (!confirm("Delete all saved history? This cannot be undone unless you have a backup.")) return;
  appData.history = [];
  saveData();
  renderDashboard(); renderHistory(); renderProgress();
}
function exportBackup() {
  const backup = { ...appData, exportedAt: todayIso() };
  const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const date = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `kb-training-backup-${date}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  appData.settings.lastBackupDate = todayIso();
  saveData();
  renderDashboard();
}
function importBackup() { document.getElementById("importFile").click(); }
function handleImportFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      const migrated = migrateToV3(imported);
      if (!confirm("Import this backup? This will replace current app data.")) return;
      appData = migrated;
      saveData();
      renderDashboard(); renderWorkout(); renderHistory(); renderProgress();
      alert("Backup imported successfully.");
    } catch {
      alert("Import failed. This does not look like a valid KB Training backup.");
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}
function daysSince(dateString) {
  if (!dateString) return Infinity;
  return (Date.now() - new Date(dateString).getTime()) / (1000 * 60 * 60 * 24);
}
function maybePromptBackup() {
  if (daysSince(appData.settings.lastBackupDate) >= BACKUP_INTERVAL_DAYS) {
    setTimeout(() => {
      if (confirm("It has been 30+ days since your last backup. Download a backup now?")) exportBackup();
    }, 300);
  }
}

window.toggleCustomWeight = toggleCustomWeight;
window.editExercise = editExercise;
window.moveExercise = moveExercise;
window.restorePrimary = restorePrimary;
window.openReplace = openReplace;
window.openAddExercise = openAddExercise;
window.chooseExercise = chooseExercise;
if (typeof structuredClone === "undefined") window.structuredClone = obj => JSON.parse(JSON.stringify(obj));

document.addEventListener("DOMContentLoaded", () => {
  appData = loadData();
  saveData();
  document.querySelectorAll("[data-nav]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.nav)));
  document.getElementById("startWorkout").addEventListener("click", startWorkout);
  document.getElementById("workoutSelect").addEventListener("change", renderWorkout);
  document.getElementById("saveWorkout").addEventListener("click", saveWorkout);
  document.getElementById("clearWorkout").addEventListener("click", clearWorkout);
  document.getElementById("deleteHistory").addEventListener("click", deleteAllHistory);
  document.getElementById("resetTemplates").addEventListener("click", resetTemplates);
  document.getElementById("addExercise").addEventListener("click", openAddExercise);
  document.getElementById("exportBackup").addEventListener("click", exportBackup);
  document.getElementById("importBackup").addEventListener("click", importBackup);
  document.getElementById("importFile").addEventListener("change", handleImportFile);
  document.getElementById("librarySearch").addEventListener("input", renderLibrary);
  document.getElementById("categoryFilter").addEventListener("change", renderLibrary);
  renderDashboard();
  renderWorkout();
});
