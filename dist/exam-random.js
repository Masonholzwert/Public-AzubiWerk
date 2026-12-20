// Randomised exams: every attempt gets a seed. From it the app draws new numbers for generated
// tasks, picks one version from each question pool and shuffles answer options, so an attempt
// never repeats the last one exactly. Seed 0 means "as written" (attempts saved before this change).
//
// In an exam definition:
//   cases: [ r => hs(...) ]          a whole Aufgabe built from random values (shared by its tasks)
//   tasks: [ r => calcTask(...) ]    one task built from random values
//   pool(taskA, taskB, ...)          one of several versions of a task (each may be a function too)
//   poolCase(caseA, caseB, ...)      one of several versions of an Aufgabe
//   exam.draw = { count, from }      draw `count` tasks per case from a larger bank (keeps points)

function seededRng(seed) {
  let state = (Number(seed) >>> 0) || 1;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const r = {
    seed: Number(seed) || 0,
    fixed: !seed,
    next,
    // Whole number between min and max (both included). With seed 0 the lower value.
    int: (min, max) => r.fixed ? min : min + Math.floor(next() * (max - min + 1)),
    // Value between min and max in steps, e.g. step(20, 40, 0.5).
    step: (min, max, size) => r.fixed ? min : Math.round((min + size * Math.floor(next() * (Math.round((max - min) / size) + 1))) * 1e6) / 1e6,
    pick: list => list[r.fixed ? 0 : Math.floor(next() * list.length)],
    chance: (p = 0.5) => !r.fixed && next() < p,
    shuffle: list => {
      const copy = [...list];
      if (r.fixed) return copy;
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    },
    sample: (list, count) => r.shuffle(list).slice(0, count)
  };
  return r;
}

function newExamSeed() {
  return 1 + Math.floor(Math.random() * 2147483646);
}

// German number format: de(1234.5, 2) -> "1.234,50"; de(12.0) -> "12".
function de(value, digits) {
  const options = digits === undefined ? { maximumFractionDigits: 3 } : { minimumFractionDigits: digits, maximumFractionDigits: digits };
  return Number(value).toLocaleString('de-DE', options);
}
const euro = value => de(value, 2) + ' €';
const roundTo = (value, digits = 2) => Math.sign(value) * Math.round(Number((Math.abs(value) * 10 ** digits).toPrecision(15))) / 10 ** digits;

const pool = (...versions) => ({ pool: versions });
const poolCase = (...versions) => ({ poolCase: versions });

// Options like "Keine der genannten" must stay at the end, so such lists are not shuffled.
const fixedOption = text => /^(keine|alle|beide|nicht bewertbar)\b/i.test(String(text).trim());
// Short value lists (B10, B13, B16 …) read better in their natural order.
const keepListOrder = choices => choices.some(fixedOption) || choices.every(text => String(text).length <= 8);

function permuted(list, order) {
  return order.map(index => list[index]);
}

function shuffleTask(task, r) {
  if (r.fixed || !task || task.keepOrder) return task;
  if (!task.type && Array.isArray(task.choices) && Number.isInteger(task.correct) && !keepListOrder(task.choices)) {
    const order = r.shuffle(task.choices.map((_, index) => index));
    return { ...task, choices: permuted(task.choices, order), correct: order.indexOf(task.correct) };
  }
  if (task.type === 'multi' && !keepListOrder(task.choices)) {
    const order = r.shuffle(task.choices.map((_, index) => index));
    return { ...task, choices: permuted(task.choices, order), correct: task.correct.map(index => order.indexOf(index)) };
  }
  if (task.type === 'match' || task.type === 'order') {
    const order = r.shuffle(task.items.map((_, index) => index));
    return { ...task, items: permuted(task.items, order), correct: permuted(task.correct, order) };
  }
  return task;
}

function resolveTask(task, r) {
  let item = task;
  for (let guard = 0; guard < 5; guard++) {
    if (typeof item === 'function') item = item(r);
    else if (item?.pool) item = r.pick(item.pool);
    else break;
  }
  return shuffleTask(item, r);
}

function resolveCase(item, r) {
  let resolved = item;
  for (let guard = 0; guard < 5; guard++) {
    if (typeof resolved === 'function') resolved = resolved(r);
    else if (resolved?.poolCase) resolved = r.pick(resolved.poolCase);
    else break;
  }
  let tasks = resolved.tasks;
  if (resolved.draw && !r.fixed) tasks = r.sample(tasks, resolved.draw);
  else if (resolved.draw) tasks = tasks.slice(0, resolved.draw);
  return { ...resolved, tasks: tasks.map(task => resolveTask(task, r)) };
}

const examInstances = new Map();
// The exam as one attempt sees it. Always use this before reading exam.cases.
function examVersion(exam, seed = 0) {
  if (!exam) return exam;
  if (exam.instanceSeed !== undefined) exam = exam.base;
  const key = `${exam.id}|${seed}`;
  if (!examInstances.has(key)) {
    if (examInstances.size > 60) examInstances.clear();
    const r = seededRng(seed);
    const source = typeof exam.build === 'function' ? exam.build(r) : exam.cases;
    examInstances.set(key, { ...exam, base: exam, instanceSeed: seed, cases: source.map(item => resolveCase(item, r)) });
  }
  return examInstances.get(key);
}

// One seed per app session for pages without an attempt (intro, training, printing a blank set).
const sessionExamSeed = newExamSeed();
