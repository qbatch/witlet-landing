/**
 * Facts behind the guide pages. Nothing here is written by hand except what the Mac app
 * itself fixes in code: its limits, shortcuts and file types (docs/CHANGELOG.md in the app
 * repo), and the memory formula from ModelFootprint, MacProfile and ModelFit.
 *
 * Model facts come from models.json (see scripts/sync-guide-models.mjs).
 * Keep this file free of browser-only APIs: vite.config.js imports it at build time.
 */
import catalog from './models.json' with { type: 'json' };

export const catalogChecked = catalog.checked;
export const memorySizes = [8, 16, 24, 32, 64];

const GIB = 1_073_741_824;
/** Shortlister.baseline in the Mac app: memory kept for macOS and everyday apps, in GB. */
const baseline = { 8: [3, 2], 16: [3.5, 3.5], 24: [4, 4], 32: [4, 5], 64: [4.5, 6] };

/** ModelFootprint.runningBytes: weights, working space and a long everyday conversation. */
function runningBytes(bytes, specs) {
  const weights = Math.floor(bytes * 1.05);
  const perToken = specs.layers && specs.kvHeads && specs.headDim ? 2 * specs.layers * specs.kvHeads * specs.headDim * 2 : null;
  const conversation = perToken ? perToken * Math.min(8192, specs.contextLength || 8192) : Math.floor(bytes * 0.15);
  return weights + 600_000_000 + conversation;
}

/** MacProfile.typicalCapGB: the app's cautious stand-in for what macOS lets a model use. */
const limitBytes = (memory) => memory * (memory <= 36 ? 2 / 3 : 0.75) * GIB;
const reservedBytes = (memory) => (baseline[memory][0] + baseline[memory][1]) * GIB;
const roomBytes = (memory) => Math.max(0, Math.min(limitBytes(memory), memory * GIB - reservedBytes(memory)));

/**
 * ModelFit's rating from memory alone. The app also lowers a rating when little memory is
 * free right now or when the chip would write slower than people read; pages say so.
 */
function fitFor(running, memory) {
  if (running > limitBytes(memory)) return 'wontRun';
  const share = running / roomBytes(memory);
  if (share <= 0.6) return 'excellent';
  if (share <= 0.85) return 'good';
  return 'poor';
}

const slugOf = (id) => id.replace(/-4bit$/, '').replace(/\./g, '-').replace(/^llama3/, 'llama-3').replace(/^qwen2-5/, 'qwen2-5');

const licences = {
  'apache-2.0': { name: 'Apache 2.0', url: 'https://www.apache.org/licenses/LICENSE-2.0', accept: false },
  'llama3.2': {
    name: 'Llama 3.2 Community License',
    url: 'https://www.llama.com/llama3_2/license/',
    policyUrl: 'https://www.llama.com/llama3_2/use-policy/',
    accept: true,
  },
};

export const models = catalog.models.map((model) => {
  const licence = licences[model.license];
  if (!licence) throw new Error(`No licence details for "${model.license}" (${model.id}). Add it to facts.js.`);
  const running = runningBytes(model.bytes, model.specs);
  const picks = [];
  for (const memory of memorySizes) {
    for (const option of ['A', 'B', 'C']) {
      if (catalog.tiers[String(memory)]?.[option] === model.id) picks.push({ memory, option });
    }
  }
  return {
    id: model.id,
    slug: slugOf(model.id),
    name: model.name,
    repo: model.repo,
    repoUrl: `https://huggingface.co/${model.repo}`,
    revision: model.revision,
    licence,
    bytes: model.bytes,
    running,
    vision: model.specs.vision === true,
    parameters: model.specs.parameters,
    activeParameters: model.specs.activeParameters,
    bits: model.specs.quantizationBits,
    contextLength: model.specs.contextLength,
    picks,
    fit: Object.fromEntries(memorySizes.map((memory) => [memory, fitFor(running, memory)])),
  };
});

export const modelById = Object.fromEntries(models.map((model) => [model.id, model]));

export const memories = memorySizes.map((memory) => ({
  memory,
  slug: `${memory}gb`,
  os: baseline[memory][0],
  apps: baseline[memory][1],
  limit: limitBytes(memory),
  room: roomBytes(memory),
  picks: ['A', 'B', 'C'].map((option) => ({ option, model: modelById[catalog.tiers[String(memory)][option]] })),
}));

/** Job.swift in the Mac app: same ids and order. */
export const jobs = ['write', 'summarise', 'study', 'translate', 'brainstorm', 'code'];

/** Documents the app reads (DocumentAttachment.swift). `ext` is shown as written here. */
export const formats = [
  { slug: 'pdf', ext: ['.pdf'], cites: 'page' },
  { slug: 'scanned-pdf', ext: ['.pdf'], cites: 'page' },
  { slug: 'word', ext: ['.docx', '.doc'], cites: 'section' },
  { slug: 'excel', ext: ['.xlsx'], cites: 'row' },
  { slug: 'csv', ext: ['.csv', '.tsv'], cites: 'row' },
  { slug: 'markdown', ext: ['.md', '.markdown'], cites: 'section' },
  { slug: 'text', ext: ['.txt', '.log'], cites: 'section' },
  { slug: 'code', ext: ['.json'], cites: 'section' },
  { slug: 'html', ext: ['.html'], cites: 'section' },
  { slug: 'rtf', ext: ['.rtf', '.rtfd'], cites: 'section' },
];

export const features = [
  'quick-ask',
  'dictation',
  'voice-mode',
  'iphone-ipad',
  'pictures',
  'tables',
  'library',
  'meetings',
  'shortcuts',
  'export',
  'assistants',
  'projects',
  'offline',
];

export const limits = {
  documentsPerMessage: 3,
  documentMB: 25,
  picturesPerMessage: 4,
  quickAskClearMinutes: 10,
};
