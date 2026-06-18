const metricKeys = {
  performance: "performance_index",
  efficiency: "efficiency_index",
  freshness: "freshness_index",
  trust: "trust_index",
  value: "value_score",
};

const metricNames = {
  performance: "Performance",
  efficiency: "Efficiency",
  freshness: "Freshness",
  trust: "Trust",
  value: "Value",
};

const staticBuild = document.querySelector('meta[name="radar-static-build"]')?.content === "true";
const endpoints = {
  summary: staticBuild ? "./data/model-intel/summary.json" : "/model-intel/summary",
  modelsPerformance: staticBuild
    ? "./data/model-intel/models-performance.json"
    : "/model-intel/models?sort=performance",
  intelligence: staticBuild ? "./data/model-intel/intelligence.json" : "/model-intel/intelligence",
};

const modelColors = [
  "#f97316",
  "#8b5cf6",
  "#06b6d4",
  "#22c55e",
  "#eab308",
  "#ef4444",
  "#64748b",
  "#ec4899",
];

const fallbackModels = [
  {
    id: "anthropic-claude-opus-4",
    name: "Claude Opus 4",
    provider: "Anthropic",
    family: "Claude",
    release_date: "2025-05-22",
    modality: "text+vision",
    access: "api",
    license_family: "closed",
    context_window_tokens: 200000,
    input_price_per_million: 15,
    output_price_per_million: 75,
    arena_rank: 2,
    capability_tags: ["reasoning", "coding", "multimodal", "agentic"],
    benchmark_scores: [
      { name: "MMLU Pro", score: 88.2, max_score: 100, source: "OpenEvals", verified: true },
      { name: "SWE-bench Verified", score: 63.2, max_score: 100, source: "OpenEvals" },
      { name: "Arena preference", score: 1315, max_score: 1400, source: "Arena / LMArena" },
    ],
    performance_index: 96,
    efficiency_index: 62,
    freshness_index: 73,
    trust_index: 88,
    value_score: 61,
    best_for: ["hard reasoning", "complex coding", "high-stakes analysis"],
    spotlight: "Premium reasoning pick when quality matters more than unit cost.",
    source_urls: ["https://arena.ai/?leaderboard"],
  },
  {
    id: "google-gemini-2-5-pro",
    name: "Gemini 2.5 Pro",
    provider: "Google",
    family: "Gemini",
    release_date: "2025-03-25",
    modality: "text+vision+audio",
    access: "api",
    license_family: "closed",
    context_window_tokens: 1000000,
    input_price_per_million: 1.25,
    output_price_per_million: 10,
    arena_rank: 3,
    capability_tags: ["reasoning", "coding", "multimodal", "long-context"],
    benchmark_scores: [
      { name: "MMLU Pro", score: 87.5, max_score: 100, source: "OpenEvals", verified: true },
      { name: "MMMU", score: 79.4, max_score: 100, source: "OpenEvals" },
      { name: "Arena preference", score: 1301, max_score: 1400, source: "Arena / LMArena" },
    ],
    performance_index: 94,
    efficiency_index: 77,
    freshness_index: 70,
    trust_index: 86,
    value_score: 81,
    best_for: ["multimodal analysis", "research synthesis", "large documents"],
    spotlight: "Strong multimodal and long-context option for research-heavy work.",
    source_urls: ["https://arena.ai/?leaderboard"],
  },
  {
    id: "openai-gpt-4-1",
    name: "GPT-4.1",
    provider: "OpenAI",
    family: "GPT",
    release_date: "2025-04-14",
    modality: "text+vision",
    access: "api",
    license_family: "closed",
    context_window_tokens: 1000000,
    input_price_per_million: 2,
    output_price_per_million: 8,
    arena_rank: 4,
    capability_tags: ["reasoning", "coding", "multimodal", "long-context", "agentic"],
    benchmark_scores: [
      { name: "MMLU Pro", score: 86.1, max_score: 100, source: "OpenEvals", verified: true },
      { name: "SWE-bench Verified", score: 54.6, max_score: 100, source: "OpenEvals" },
      { name: "Arena preference", score: 1287, max_score: 1400, source: "Arena / LMArena" },
    ],
    performance_index: 93,
    efficiency_index: 75,
    freshness_index: 68,
    trust_index: 91,
    value_score: 78,
    best_for: ["agent workflows", "long-context analysis", "code review"],
    spotlight: "Balanced frontier model with strong tool-use and long-context fit.",
    source_urls: ["https://huggingface.co/docs/hub/leaderboard-data-guide"],
  },
  {
    id: "qwen-qwen3-235b-a22b",
    name: "Qwen3 235B-A22B",
    provider: "Alibaba",
    family: "Qwen",
    release_date: "2025-04-28",
    modality: "text",
    access: "api+weights",
    license_family: "open-weight",
    parameters_b: 235,
    context_window_tokens: 128000,
    input_price_per_million: 0.7,
    output_price_per_million: 2.8,
    arena_rank: 8,
    capability_tags: ["reasoning", "coding", "open-weight", "low-latency", "cost-efficient"],
    benchmark_scores: [
      { name: "MMLU Pro", score: 84.8, max_score: 100, source: "OpenEvals", verified: true },
      { name: "LiveCodeBench", score: 59.1, max_score: 100, source: "OpenEvals" },
      { name: "Arena preference", score: 1256, max_score: 1400, source: "Arena / LMArena" },
    ],
    performance_index: 90,
    efficiency_index: 91,
    freshness_index: 76,
    trust_index: 83,
    value_score: 94,
    best_for: ["coding assistants", "open model stacks", "latency-sensitive APIs"],
    spotlight: "High-value open-weight candidate for code and reasoning workloads.",
    source_urls: ["https://huggingface.co/docs/hub/leaderboard-data-guide"],
  },
  {
    id: "deepseek-r1",
    name: "DeepSeek-R1",
    provider: "DeepSeek",
    family: "DeepSeek",
    release_date: "2025-01-20",
    modality: "text",
    access: "api+weights",
    license_family: "open-weight",
    parameters_b: 671,
    context_window_tokens: 128000,
    input_price_per_million: 0.55,
    output_price_per_million: 2.19,
    arena_rank: 9,
    capability_tags: ["reasoning", "coding", "open-weight", "cost-efficient"],
    benchmark_scores: [
      { name: "AIME", score: 79.8, max_score: 100, source: "OpenEvals", verified: true },
      { name: "SWE-bench Verified", score: 49.2, max_score: 100, source: "OpenEvals" },
      { name: "Arena preference", score: 1248, max_score: 1400, source: "Arena / LMArena" },
    ],
    performance_index: 89,
    efficiency_index: 88,
    freshness_index: 58,
    trust_index: 79,
    value_score: 92,
    best_for: ["reasoning at scale", "open deployments", "budget-sensitive apps"],
    spotlight: "Open-weight reasoning option with unusually strong value economics.",
    source_urls: ["https://huggingface.co/docs/hub/leaderboard-data-guide"],
  },
  {
    id: "mistral-medium-3",
    name: "Mistral Medium 3",
    provider: "Mistral AI",
    family: "Mistral",
    release_date: "2025-05-07",
    modality: "text",
    access: "api",
    license_family: "closed",
    context_window_tokens: 128000,
    input_price_per_million: 0.4,
    output_price_per_million: 2,
    arena_rank: 13,
    capability_tags: ["coding", "low-latency", "cost-efficient"],
    benchmark_scores: [
      { name: "LiveCodeBench", score: 52.4, max_score: 100, source: "OpenEvals" },
      { name: "MMLU Pro", score: 78.6, max_score: 100, source: "OpenEvals" },
      { name: "Arena preference", score: 1198, max_score: 1400, source: "Arena / LMArena" },
    ],
    performance_index: 81,
    efficiency_index: 93,
    freshness_index: 77,
    trust_index: 78,
    value_score: 95,
    best_for: ["production assistants", "cost control", "fast iteration"],
    spotlight: "A pragmatic fast lane for production tasks with tight cost limits.",
    source_urls: ["https://huggingface.co/docs/hub/leaderboard-data-guide"],
  },
];

fallbackModels.push(
  {
    id: "meta-llama-4-maverick",
    name: "Llama 4 Maverick",
    provider: "Meta",
    family: "Llama",
    release_date: "2025-04-05",
    modality: "text+vision",
    access: "weights",
    license_family: "open-weight",
    parameters_b: 400,
    context_window_tokens: 1000000,
    input_price_per_million: null,
    output_price_per_million: null,
    arena_rank: 11,
    capability_tags: ["multimodal", "long-context", "open-weight", "cost-efficient"],
    benchmark_scores: [
      { name: "MMMU", score: 73.2, max_score: 100, source: "OpenEvals" },
      { name: "MMLU Pro", score: 80.4, max_score: 100, source: "OpenEvals", verified: true },
      { name: "Arena preference", score: 1215, max_score: 1400, source: "Arena / LMArena" },
    ],
    performance_index: 84,
    efficiency_index: 84,
    freshness_index: 72,
    trust_index: 82,
    value_score: 86,
    best_for: ["self-hosting", "multimodal apps", "long-context retrieval"],
    spotlight: "Open multimodal model for teams that need control over deployment.",
    source_urls: ["https://huggingface.co/docs/hub/leaderboard-data-guide"],
  },
  {
    id: "xai-grok-3",
    name: "Grok 3",
    provider: "xAI",
    family: "Grok",
    release_date: "2025-02-17",
    modality: "text+vision",
    access: "api",
    license_family: "closed",
    context_window_tokens: 128000,
    input_price_per_million: 3,
    output_price_per_million: 15,
    arena_rank: 7,
    capability_tags: ["reasoning", "multimodal"],
    benchmark_scores: [
      { name: "MMLU Pro", score: 84.2, max_score: 100, source: "OpenEvals" },
      { name: "Arena preference", score: 1262, max_score: 1400, source: "Arena / LMArena" },
    ],
    performance_index: 87,
    efficiency_index: 69,
    freshness_index: 64,
    trust_index: 72,
    value_score: 66,
    best_for: ["general assistants", "consumer UX", "quick reasoning"],
    spotlight: "Useful general model, strongest when social and real-time context matters.",
    source_urls: ["https://arena.ai/?leaderboard"],
  },
  {
    id: "anthropic-claude-sonnet-4",
    name: "Claude Sonnet 4",
    provider: "Anthropic",
    family: "Claude",
    release_date: "2025-05-22",
    modality: "text+vision",
    access: "api",
    license_family: "closed",
    context_window_tokens: 200000,
    input_price_per_million: 3,
    output_price_per_million: 15,
    arena_rank: 5,
    capability_tags: ["reasoning", "coding", "multimodal", "agentic", "cost-efficient"],
    benchmark_scores: [
      { name: "MMLU Pro", score: 85.9, max_score: 100, source: "OpenEvals", verified: true },
      { name: "SWE-bench Verified", score: 60.1, max_score: 100, source: "OpenEvals" },
      { name: "Arena preference", score: 1278, max_score: 1400, source: "Arena / LMArena" },
    ],
    performance_index: 92,
    efficiency_index: 82,
    freshness_index: 74,
    trust_index: 87,
    value_score: 84,
    best_for: ["coding agents", "workflow automation", "balanced reasoning"],
    spotlight: "A strong default when you need Opus-like behavior at production scale.",
    source_urls: ["https://huggingface.co/docs/hub/leaderboard-data-guide"],
  },
  {
    id: "openai-gpt-4o",
    name: "GPT-4o",
    provider: "OpenAI",
    family: "GPT",
    release_date: "2024-05-13",
    modality: "text+vision+audio",
    access: "api",
    license_family: "closed",
    context_window_tokens: 128000,
    input_price_per_million: 2.5,
    output_price_per_million: 10,
    arena_rank: 10,
    capability_tags: ["reasoning", "coding", "multimodal", "low-latency"],
    benchmark_scores: [
      { name: "MMLU Pro", score: 82.5, max_score: 100, source: "OpenEvals", verified: true },
      { name: "MMMU", score: 76, max_score: 100, source: "OpenEvals" },
      { name: "Arena preference", score: 1235, max_score: 1400, source: "Arena / LMArena" },
    ],
    performance_index: 86,
    efficiency_index: 78,
    freshness_index: 49,
    trust_index: 89,
    value_score: 74,
    best_for: ["multimodal assistants", "voice workflows", "general apps"],
    spotlight: "A mature multimodal baseline with good latency and broad ecosystem fit.",
    source_urls: ["https://arena.ai/?leaderboard"],
  },
  {
    id: "google-gemini-2-5-flash",
    name: "Gemini 2.5 Flash",
    provider: "Google",
    family: "Gemini",
    release_date: "2025-04-17",
    modality: "text+vision+audio",
    access: "api",
    license_family: "closed",
    context_window_tokens: 1000000,
    input_price_per_million: 0.3,
    output_price_per_million: 2.5,
    arena_rank: 12,
    capability_tags: ["coding", "multimodal", "long-context", "low-latency", "cost-efficient"],
    benchmark_scores: [
      { name: "MMLU Pro", score: 80.2, max_score: 100, source: "OpenEvals", verified: true },
      { name: "MMMU", score: 74.1, max_score: 100, source: "OpenEvals" },
      { name: "Arena preference", score: 1208, max_score: 1400, source: "Arena / LMArena" },
    ],
    performance_index: 84,
    efficiency_index: 96,
    freshness_index: 75,
    trust_index: 84,
    value_score: 96,
    best_for: ["high-volume apps", "large documents", "fast multimodal flows"],
    spotlight: "The value lane for teams that need speed, context, and multimodal reach.",
    source_urls: ["https://huggingface.co/docs/hub/leaderboard-data-guide"],
  },
  {
    id: "cohere-command-a",
    name: "Command A",
    provider: "Cohere",
    family: "Command",
    release_date: "2025-03-13",
    modality: "text",
    access: "api",
    license_family: "closed",
    context_window_tokens: 256000,
    input_price_per_million: 2.5,
    output_price_per_million: 10,
    arena_rank: 16,
    capability_tags: ["agentic", "long-context", "cost-efficient"],
    benchmark_scores: [
      { name: "MMLU Pro", score: 78, max_score: 100, source: "OpenEvals" },
      { name: "RAG QA", score: 82.4, max_score: 100, source: "Internal eval" },
      { name: "Arena preference", score: 1168, max_score: 1400, source: "Arena / LMArena" },
    ],
    performance_index: 80,
    efficiency_index: 82,
    freshness_index: 63,
    trust_index: 80,
    value_score: 83,
    best_for: ["enterprise RAG", "agent workflows", "document-heavy support"],
    spotlight: "Enterprise-friendly long-context model with strong retrieval ergonomics.",
    source_urls: ["https://huggingface.co/docs/hub/leaderboard-data-guide"],
  },
  {
    id: "microsoft-phi-4",
    name: "Phi-4",
    provider: "Microsoft",
    family: "Phi",
    release_date: "2024-12-12",
    modality: "text",
    access: "weights",
    license_family: "open-weight",
    parameters_b: 14,
    context_window_tokens: 16000,
    input_price_per_million: null,
    output_price_per_million: null,
    arena_rank: null,
    capability_tags: ["coding", "open-weight", "low-latency", "cost-efficient"],
    benchmark_scores: [
      { name: "MMLU Pro", score: 75, max_score: 100, source: "OpenEvals" },
      { name: "LiveCodeBench", score: 45, max_score: 100, source: "OpenEvals" },
    ],
    performance_index: 76,
    efficiency_index: 95,
    freshness_index: 55,
    trust_index: 82,
    value_score: 93,
    best_for: ["edge inference", "small-model baselines", "private deployments"],
    spotlight: "Small open-weight option for cheap local inference and baseline agents.",
    source_urls: ["https://huggingface.co/docs/hub/leaderboard-data-guide"],
  },
);

const fallbackSummary = {
  generated_at: new Date().toISOString(),
  source_mode: "local-demo",
  headline: "A local demo snapshot for AI model rankings, benchmarks, and product-fit signals.",
  model_count: fallbackModels.length,
  provider_count: new Set(fallbackModels.map((model) => model.provider)).size,
  launch_signals: [
    {
      title: "Open-weight reasoning keeps compressing the frontier gap",
      category: "open ecosystem",
      observed_at: "2026-06-17",
      impact: "Teams should re-check hosted vs self-hosted costs for reasoning workloads.",
      confidence: "high",
    },
    {
      title: "Long-context is becoming a default buying criterion",
      category: "enterprise workflow",
      observed_at: "2026-06-16",
      impact: "Document-heavy apps need context quality checks, not only context size.",
      confidence: "medium",
    },
    {
      title: "Human-preference rankings remain a separate signal",
      category: "evaluation",
      observed_at: "2026-06-15",
      impact: "Static benchmark wins do not always map to product UX wins.",
      confidence: "high",
    },
  ],
};

const fallbackIntelligence = {
  generated_at: new Date().toISOString(),
  source_mode: "local-demo",
  headline:
    "Local fallback radar using safe metadata, outbound links, and source-rights notes.",
  top_stories: [
    {
      id: "local-hn-ai-infra",
      title: "AI infrastructure discussions are moving from demos to deployment costs",
      source: "Curated fallback",
      source_type: "curated",
      source_quality: "curated",
      url: "https://news.ycombinator.com/",
      published_at: new Date().toISOString(),
      summary: "Community signal placeholder shown when the Hacker News API is unavailable.",
      why_it_matters: "Cost, latency, and reliability are now central AI buying criteria.",
      topics: ["inference", "agents", "deployment"],
      score: null,
      comments: null,
      authors: [],
      license_url: null,
      content_rights: "Curated fallback metadata; no third-party article text is stored.",
      signal_strength: 62,
    },
  ],
  papers: [
    {
      id: "local-arxiv-chatbot-arena",
      title: "Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference",
      source: "arXiv",
      source_type: "arxiv",
      source_quality: "research",
      url: "https://arxiv.org/abs/2403.04132",
      published_at: new Date(Date.now() - 86400000).toISOString(),
      summary:
        "Research paper describing pairwise human-preference evaluation for model leaderboards.",
      why_it_matters: "It explains where Arena-style vote rankings come from and their scope.",
      topics: ["cs.CL", "benchmark", "human preference"],
      score: null,
      comments: null,
      authors: ["Wei-Lin Chiang", "Lianmin Zheng", "Ion Stoica"],
      license_url: null,
      content_rights:
        "arXiv metadata and link only; full-text redistribution depends on the paper license.",
      signal_strength: 70,
    },
  ],
  provider_updates: [
    {
      id: "local-provider-watch",
      title: "Provider feeds are monitored for model, pricing, and API changes",
      source: "Curated fallback",
      source_type: "curated",
      source_quality: "curated",
      url: "https://huggingface.co/blog",
      published_at: new Date(Date.now() - 10800000).toISOString(),
      summary: "Official provider RSS feeds are checked and linked without rehosting articles.",
      why_it_matters: "Release notes are often where model pricing and API behavior change first.",
      topics: ["provider", "pricing", "models"],
      score: null,
      comments: null,
      authors: [],
      license_url: null,
      content_rights: "Curated fallback metadata; full articles remain at source.",
      signal_strength: 58,
    },
  ],
  source_health: [
    {
      name: "Curated fallback",
      status: "fallback",
      item_count: 3,
      updated_at: new Date().toISOString(),
      note: "Static local radar data.",
    },
  ],
};

const decisionUseCases = {
  "coding-agent": {
    label: "Coding agent",
    description: "Prioritizes coding benchmarks, agentic fit, trust, and production value.",
    tags: ["coding", "agentic"],
    weights: {
      performance_index: 0.34,
      efficiency_index: 0.16,
      freshness_index: 0.08,
      trust_index: 0.18,
      value_score: 0.24,
    },
  },
  research: {
    label: "Research synthesis",
    description: "Rewards reasoning, long context, multimodal reach, and source trust.",
    tags: ["reasoning", "long-context", "multimodal"],
    weights: {
      performance_index: 0.38,
      efficiency_index: 0.1,
      freshness_index: 0.12,
      trust_index: 0.25,
      value_score: 0.15,
    },
  },
  "high-volume": {
    label: "High-volume app",
    description: "Optimizes for cost, speed, context coverage, and still-good quality.",
    tags: ["low-latency", "cost-efficient"],
    weights: {
      performance_index: 0.2,
      efficiency_index: 0.32,
      freshness_index: 0.08,
      trust_index: 0.14,
      value_score: 0.26,
    },
  },
  multimodal: {
    label: "Multimodal product",
    description: "Looks for vision/audio reach, quality, trust, and fast iteration.",
    tags: ["multimodal"],
    weights: {
      performance_index: 0.35,
      efficiency_index: 0.16,
      freshness_index: 0.12,
      trust_index: 0.22,
      value_score: 0.15,
    },
  },
  "open-stack": {
    label: "Open-weight stack",
    description: "Favors open weights, deployment control, strong value, and efficiency.",
    tags: ["open-weight", "cost-efficient"],
    weights: {
      performance_index: 0.22,
      efficiency_index: 0.28,
      freshness_index: 0.1,
      trust_index: 0.16,
      value_score: 0.24,
    },
  },
  "enterprise-rag": {
    label: "Enterprise RAG",
    description: "Balances long context, retrieval fit, trust, and predictable operations.",
    tags: ["long-context", "agentic", "cost-efficient"],
    weights: {
      performance_index: 0.26,
      efficiency_index: 0.2,
      freshness_index: 0.08,
      trust_index: 0.28,
      value_score: 0.18,
    },
  },
};

const agentArchetypes = [
  {
    name: "Coding Agent",
    useCase: "coding-agent",
    signal: "repo edits, tests, tool use",
  },
  {
    name: "Research Agent",
    useCase: "research",
    signal: "long context, citations, synthesis",
  },
  {
    name: "Support Agent",
    useCase: "high-volume",
    signal: "cost, latency, reliability",
  },
  {
    name: "Multimodal Agent",
    useCase: "multimodal",
    signal: "vision and document reasoning",
  },
  {
    name: "Private Stack Agent",
    useCase: "open-stack",
    signal: "open weights and control",
  },
  {
    name: "Enterprise RAG Agent",
    useCase: "enterprise-rag",
    signal: "retrieval and governance",
  },
];

const evalPackTemplates = {
  "coding-agent": [
    "Replay 10 real repo issues with tests enabled",
    "Measure edit correctness after dependency conflicts",
    "Check tool-call recovery after one failing command",
    "Run security-sensitive refusal and escalation cases",
  ],
  research: [
    "Ask for cited synthesis across conflicting sources",
    "Test long PDF extraction against known answers",
    "Grade uncertainty handling and source separation",
    "Replay one paper-to-product triage workflow",
  ],
  "high-volume": [
    "Run latency p95 on short support prompts",
    "Check low-risk classification accuracy by segment",
    "Measure blended cost after router fallback",
    "Stress retry behavior under provider errors",
  ],
  multimodal: [
    "Test dense chart and screenshot understanding",
    "Compare image-grounded answers to text-only prompts",
    "Measure OCR and layout extraction accuracy",
    "Check failure behavior on ambiguous visual inputs",
  ],
  "open-stack": [
    "Run private RAG answers on local inference",
    "Measure quantized quality against hosted fallback",
    "Check license, weight access, and deploy footprint",
    "Test fine-tune or adapter path on your data shape",
  ],
  "enterprise-rag": [
    "Run retrieval-grounded answers with citation checks",
    "Measure hallucination rate on missing documents",
    "Test context compaction across long conversations",
    "Check audit logging and fallback routing behavior",
  ],
};

const stackCategories = [
  {
    name: "Model routing",
    examples: "OpenRouter, LiteLLM, custom gateways",
    signal: "usage, fallback, blended cost",
  },
  {
    name: "Eval and benchmark ops",
    examples: "Inspect, OpenEvals, internal task sets",
    signal: "repeatable quality gates",
  },
  {
    name: "RAG and memory",
    examples: "vector DBs, rerankers, context caches",
    signal: "grounded answers and recall",
  },
  {
    name: "Observability",
    examples: "traces, feedback, regression monitors",
    signal: "drift and incident response",
  },
  {
    name: "Inference",
    examples: "hosted APIs, vLLM, serverless GPU",
    signal: "speed, throughput, placement",
  },
  {
    name: "Research graph",
    examples: "arXiv, Papers With Code-style tasks",
    signal: "papers, datasets, methods",
  },
];

const competitorLandscape = [
  {
    name: "OpenRouter Rankings",
    lens: "Benchmarks plus real usage data",
    strength: "Shows what developers actually route through.",
    ourEdge: "Add product-fit scoring, trust ledger, and cost simulation next to the usage lens.",
  },
  {
    name: "Artificial Analysis",
    lens: "Intelligence, speed, cost, agents, openness, image and video leaderboards",
    strength: "Strong independent testing across several model dimensions.",
    ourEdge: "Connect those dimensions to live news, papers, alerts, and stack decisions.",
  },
  {
    name: "LMArena / Arena",
    lens: "Blind pairwise human preference voting",
    strength: "Useful signal for user preference and broad response quality.",
    ourEdge: "Treat preference as one source, then expose fit, freshness, price, and source quality.",
  },
  {
    name: "Papers With Code-style graphs",
    lens: "Papers, tasks, datasets, evaluations, and methods",
    strength: "Great for tracing research progress and benchmark lineage.",
    ourEdge: "Translate research movement into product alerts and model-stack recommendations.",
  },
  {
    name: "State of Art Radar",
    lens: "Decision intelligence layer",
    strength: "One workspace for models, news, research, costs, agents, open models, and trust.",
    ourEdge: "The unique wedge is combining discovery with the actual deployment decision.",
  },
];

const communityStackTemplates = [
  {
    name: "Best startup support bot stack",
    useCase: "high-volume",
    fallbackUseCase: "enterprise-rag",
    note: "Optimized for low cost, fast responses, and graceful fallback on hard tickets.",
  },
  {
    name: "Best coding agent stack",
    useCase: "coding-agent",
    fallbackUseCase: "open-stack",
    note: "Premium coding model with an open-control backup for private repo tasks.",
  },
  {
    name: "Cheapest production stack",
    useCase: "high-volume",
    fallbackUseCase: "open-stack",
    note: "Routes simple traffic to the lowest monthly cost lane with a quality guard.",
  },
  {
    name: "Best local open-source stack",
    useCase: "open-stack",
    fallbackUseCase: "research",
    note: "Weights-first stack for control, inspection, and private deployment experiments.",
  },
];

const state = {
  summary: null,
  intelligence: null,
  models: [],
  filtered: [],
  selectedId: null,
  capability: "all",
  sort: "performance",
  query: "",
  decisionUseCase: "coding-agent",
  monthlyRequests: 100000,
  inputTokens: 1200,
  outputTokens: 500,
  routerSplit: {
    premium: 20,
    default: 60,
    budget: 20,
  },
};

const els = {
  sourceMode: document.querySelector("#sourceMode"),
  generatedAt: document.querySelector("#generatedAt"),
  headlineText: document.querySelector("#headlineText"),
  modelCount: document.querySelector("#modelCount"),
  providerCount: document.querySelector("#providerCount"),
  signalCount: document.querySelector("#signalCount"),
  openShare: document.querySelector("#openShare"),
  heroFrontierCount: document.querySelector("#heroFrontierCount"),
  heroOpenCount: document.querySelector("#heroOpenCount"),
  heroSourceCount: document.querySelector("#heroSourceCount"),
  radarTicker: document.querySelector("#radarTicker"),
  marketPulse: document.querySelector("#marketPulse"),
  routePlan: document.querySelector("#routePlan"),
  watchlistPanel: document.querySelector("#watchlistPanel"),
  releaseTimeline: document.querySelector("#releaseTimeline"),
  usageChart: document.querySelector("#usageChart"),
  searchInput: document.querySelector("#searchInput"),
  capabilityTabs: document.querySelector("#capabilityTabs"),
  sortSelect: document.querySelector("#sortSelect"),
  resultCount: document.querySelector("#resultCount"),
  modelTable: document.querySelector("#modelTable"),
  frontierCanvas: document.querySelector("#frontierCanvas"),
  modelDetail: document.querySelector("#modelDetail"),
  detailTitle: document.querySelector("#detail-title"),
  detailBadge: document.querySelector("#detailBadge"),
  categoryGrid: document.querySelector("#categoryGrid"),
  signalsList: document.querySelector("#signalsList"),
  intelHeadline: document.querySelector("#intelHeadline"),
  intelMode: document.querySelector("#intelMode"),
  intelNewsCount: document.querySelector("#intelNewsCount"),
  intelPaperCount: document.querySelector("#intelPaperCount"),
  intelProviderCount: document.querySelector("#intelProviderCount"),
  intelUpdated: document.querySelector("#intelUpdated"),
  newsList: document.querySelector("#newsList"),
  papersList: document.querySelector("#papersList"),
  providerList: document.querySelector("#providerList"),
  feedHealth: document.querySelector("#feedHealth"),
  decisionUseCase: document.querySelector("#decisionUseCase"),
  monthlyRequests: document.querySelector("#monthlyRequests"),
  inputTokens: document.querySelector("#inputTokens"),
  outputTokens: document.querySelector("#outputTokens"),
  decisionRecommendation: document.querySelector("#decisionRecommendation"),
  costSimulator: document.querySelector("#costSimulator"),
  weeklyBrief: document.querySelector("#weeklyBrief"),
  eventGraph: document.querySelector("#eventGraph"),
  paperProductRadar: document.querySelector("#paperProductRadar"),
  trustLedger: document.querySelector("#trustLedger"),
  alertsList: document.querySelector("#alertsList"),
  agentLeaderboard: document.querySelector("#agentLeaderboard"),
  openWatch: document.querySelector("#openWatch"),
  stackDirectory: document.querySelector("#stackDirectory"),
  competitorGrid: document.querySelector("#competitorGrid"),
  modelCompareLab: document.querySelector("#modelCompareLab"),
  riskRadar: document.querySelector("#riskRadar"),
  benchmarkDisagreement: document.querySelector("#benchmarkDisagreement"),
  lifecycleMonitor: document.querySelector("#lifecycleMonitor"),
  providerCoverage: document.querySelector("#providerCoverage"),
  evalPackBuilder: document.querySelector("#evalPackBuilder"),
  routerPolicy: document.querySelector("#routerPolicy"),
  modelProfilePage: document.querySelector("#modelProfilePage"),
  providerProfiles: document.querySelector("#providerProfiles"),
  communityStacks: document.querySelector("#communityStacks"),
  widgetGallery: document.querySelector("#widgetGallery"),
};

async function loadDashboard() {
  try {
    if (window.location.protocol === "file:") {
      loadFallbackDashboard();
      return;
    }

    const [summaryResponse, modelsResponse] = await Promise.all([
      fetch(endpoints.summary),
      fetch(endpoints.modelsPerformance),
    ]);

    if (!summaryResponse.ok || !modelsResponse.ok) {
      throw new Error("Model intelligence API is unavailable.");
    }

    state.summary = await summaryResponse.json();
    state.models = await modelsResponse.json();
    state.selectedId = initialModelId(state.models);

    renderSummary();
    renderSignals();
    renderUsageChart();
    renderCategories();
    applyFilters();
    renderDecisionSuite();
    loadIntelligence();
  } catch (error) {
    console.warn(error);
    loadFallbackDashboard();
  }
}

function loadFallbackDashboard() {
  state.summary = fallbackSummary;
  state.intelligence = fallbackIntelligence;
  state.models = fallbackModels;
  state.selectedId = initialModelId(state.models);

  renderSummary();
  renderIntelligence();
  renderSignals();
  renderUsageChart();
  renderCategories();
  applyFilters();
  renderDecisionSuite();
}

async function loadIntelligence() {
  try {
    const response = await fetch(endpoints.intelligence);
    if (!response.ok) {
      throw new Error("AI intelligence feed is unavailable.");
    }
    state.intelligence = await response.json();
  } catch (error) {
    console.warn(error);
    state.intelligence = fallbackIntelligence;
  }
  renderIntelligence();
  renderDecisionSuite();
}

function renderSummary() {
  const openModels = state.models.filter((model) => model.license_family === "open-weight");
  const openShare = state.models.length ? Math.round((openModels.length / state.models.length) * 100) : 0;

  els.sourceMode.textContent = state.summary.source_mode.replace("-", " ");
  els.generatedAt.textContent = `Updated ${formatDateTime(state.summary.generated_at)}`;
  els.headlineText.textContent = state.summary.headline;
  els.modelCount.textContent = state.summary.model_count;
  els.providerCount.textContent = state.summary.provider_count;
  els.signalCount.textContent = state.summary.launch_signals.length;
  els.openShare.textContent = `${openShare}%`;
  if (els.heroFrontierCount) {
    els.heroFrontierCount.textContent = state.models.filter((model) => model.performance_index >= 95).length;
  }
  if (els.heroOpenCount) {
    els.heroOpenCount.textContent = openModels.length;
  }
  if (els.heroSourceCount) {
    els.heroSourceCount.textContent = state.summary.sources?.length || "--";
  }
}

function applyFilters() {
  const metricKey = metricKeys[state.sort];
  const query = state.query.trim().toLowerCase();
  let models = [...state.models];

  if (state.capability !== "all") {
    models = models.filter((model) => model.capability_tags.includes(state.capability));
  }

  if (query) {
    models = models.filter((model) => {
      const searchable = [
        model.name,
        model.provider,
        model.family,
        model.modality,
        model.license_family,
        model.access,
        ...model.capability_tags,
        ...model.best_for,
      ]
        .join(" ")
        .toLowerCase();
      return searchable.includes(query);
    });
  }

  state.filtered = models.sort((a, b) => b[metricKey] - a[metricKey]);

  if (!state.filtered.some((model) => model.id === state.selectedId)) {
    state.selectedId = state.filtered[0]?.id ?? null;
  }

  renderModelTable();
  renderModelDetail();
  drawFrontier();
}

function renderUsageChart() {
  const topModels = [...state.models]
    .map((model) => ({
      ...model,
      momentum: Math.round(
        model.performance_index * 0.48 +
          model.value_score * 0.25 +
          model.trust_index * 0.17 +
          model.freshness_index * 0.1,
      ),
    }))
    .sort((a, b) => b.momentum - a.momentum)
    .slice(0, 5);

  els.usageChart.innerHTML = topModels
    .map((model, index) => {
      const color = modelColors[index % modelColors.length];
      return `
        <article class="momentum-row" style="--bar-color: ${color}; --delay: ${index * 55}ms">
          <div class="momentum-rank">${index + 1}</div>
          <div class="momentum-model">
            <strong>${escapeHtml(model.name)}</strong>
            <span>${escapeHtml(model.provider)} · ${escapeHtml(model.license_family)}</span>
          </div>
          <div class="momentum-track" aria-hidden="true">
            <span style="--bar-width: ${model.momentum}%"></span>
          </div>
          <div class="momentum-score">${model.momentum}</div>
        </article>
      `;
    })
    .join("");
}

function renderModelTable() {
  const metricKey = metricKeys[state.sort];
  els.resultCount.textContent = `${state.filtered.length} model${state.filtered.length === 1 ? "" : "s"}`;

  if (state.filtered.length === 0) {
    els.modelTable.innerHTML = `<div class="empty-state">No models match this ranking view.</div>`;
    return;
  }

  els.modelTable.innerHTML = state.filtered
    .map((model, index) => {
      const score = Math.round(model[metricKey]);
      const activeClass = model.id === state.selectedId ? " active" : "";
      const price = formatPrice(model);
      const context = model.context_window_tokens
        ? compactNumber(model.context_window_tokens)
        : "n/a";
      const benchmarkCells = model.benchmark_scores.slice(0, 3).map(renderBenchmarkChip).join("");

      return `
        <button
          class="model-row${activeClass}"
          type="button"
          data-model-id="${escapeHtml(model.id)}"
          style="--delay: ${Math.min(index * 28, 260)}ms"
        >
          <span class="rank-cell">${index + 1}</span>
          <span class="model-cell">
            <span class="model-avatar">${escapeHtml(initials(model.provider))}</span>
            <span>
              <strong>${escapeHtml(model.name)}</strong>
              <small>${escapeHtml(model.provider)} · ${escapeHtml(model.license_family)} · ${escapeHtml(model.access)}</small>
            </span>
          </span>
          <span class="benchmark-cell">${benchmarkCells}</span>
          <span class="context-cell">${escapeHtml(context)}</span>
          <span class="price-cell">${escapeHtml(price)}</span>
          <span class="score-cell">
            <strong>${score}</strong>
            <span class="mini-meter" aria-hidden="true"><span style="--bar-width: ${score}%"></span></span>
            <small>${metricNames[state.sort]}</small>
          </span>
        </button>
      `;
    })
    .join("");
}

function renderBenchmarkChip(score) {
  const normalized = Math.round((score.score / score.max_score) * 100);
  const className = score.verified ? "benchmark-chip verified" : "benchmark-chip";
  return `
    <span class="${className}">
      <small>${escapeHtml(shortBenchmarkName(score.name))}</small>
      <strong>${normalized}</strong>
    </span>
  `;
}

function renderModelDetail() {
  const model = state.models.find((item) => item.id === state.selectedId);

  if (!model) {
    els.detailTitle.textContent = "Selection";
    els.detailBadge.textContent = "--";
    els.modelDetail.innerHTML = `<div class="empty-state">Select a model to inspect fit.</div>`;
    return;
  }

  els.detailTitle.textContent = model.name;
  els.detailBadge.textContent = model.license_family;

  const params = model.parameters_b ? `${compactNumber(model.parameters_b * 1_000_000_000)} params` : model.family;
  const context = model.context_window_tokens
    ? `${compactNumber(model.context_window_tokens)} tokens`
    : "Not listed";

  els.modelDetail.innerHTML = `
    <p class="detail-summary">${escapeHtml(model.spotlight)}</p>

    <div class="detail-metrics">
      ${renderMetricTile("Performance", model.performance_index)}
      ${renderMetricTile("Efficiency", model.efficiency_index)}
      ${renderMetricTile("Trust", model.trust_index)}
      ${renderMetricTile("Value", model.value_score)}
    </div>

    <div class="fit-list">
      ${model.best_for.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
    </div>

    <dl class="spec-list">
      <div><dt>Provider</dt><dd>${escapeHtml(model.provider)}</dd></div>
      <div><dt>Released</dt><dd>${formatDate(model.release_date)}</dd></div>
      <div><dt>Context</dt><dd>${escapeHtml(context)}</dd></div>
      <div><dt>Scale</dt><dd>${escapeHtml(params)}</dd></div>
      <div><dt>Price</dt><dd>${escapeHtml(formatPrice(model))}</dd></div>
      <div><dt>Vote rank</dt><dd>${model.arena_rank ? `#${model.arena_rank}` : "n/a"}</dd></div>
    </dl>

    <div class="source-links">
      ${model.source_urls.map(renderSourceLink).join("")}
    </div>
  `;
}

function renderMetricTile(label, value) {
  const score = Math.round(value);
  return `
    <div>
      <span>${label}</span>
      <strong>${score}</strong>
    </div>
  `;
}

function renderCategories() {
  const categories = [
    {
      name: "Programming",
      label: "Code",
      note: "Implementation, debugging, and agentic code workflows.",
      predicate: (model) => model.capability_tags.includes("coding"),
      scorer: (model) => model.performance_index * 0.58 + model.efficiency_index * 0.22 + model.value_score * 0.2,
      metrics: ["performance_index", "efficiency_index", "value_score"],
    },
    {
      name: "Reasoning",
      label: "Reason",
      note: "Hard analysis, math, planning, and high-ambiguity tasks.",
      predicate: (model) => model.capability_tags.includes("reasoning"),
      scorer: (model) => model.performance_index * 0.7 + model.trust_index * 0.2 + model.freshness_index * 0.1,
      metrics: ["performance_index", "trust_index", "freshness_index"],
    },
    {
      name: "Images",
      label: "Vision",
      note: "Vision input, multimodal analysis, and document-image work.",
      predicate: (model) => model.capability_tags.includes("multimodal"),
      scorer: (model) => model.performance_index * 0.62 + model.trust_index * 0.2 + model.efficiency_index * 0.18,
      metrics: ["performance_index", "trust_index", "efficiency_index"],
    },
    {
      name: "Open ecosystem",
      label: "Open",
      note: "Weights, deployment control, and self-hosting economics.",
      predicate: (model) => model.capability_tags.includes("open-weight"),
      scorer: (model) => model.value_score * 0.48 + model.efficiency_index * 0.32 + model.performance_index * 0.2,
      metrics: ["value_score", "efficiency_index", "performance_index"],
    },
    {
      name: "Context length",
      label: "Context",
      note: "Large documents, retrieval, and long-session workflows.",
      predicate: (model) => Boolean(model.context_window_tokens),
      scorer: (model) =>
        Math.min(100, Math.log10(model.context_window_tokens || 1) * 15) * 0.5 +
        model.performance_index * 0.32 +
        model.trust_index * 0.18,
      metrics: ["context_window_tokens", "performance_index", "trust_index"],
    },
    {
      name: "Value",
      label: "Value",
      note: "Strong capability with better production economics.",
      predicate: () => true,
      scorer: (model) => model.value_score * 0.55 + model.efficiency_index * 0.3 + model.performance_index * 0.15,
      metrics: ["value_score", "efficiency_index", "performance_index"],
    },
  ];

  els.categoryGrid.innerHTML = categories
    .map((category, index) => {
      const [winner, runnerUp] = topCategoryModels(category);
      const score = winner ? Math.round(category.scorer(winner)) : 0;
      const runnerScore = runnerUp ? Math.round(category.scorer(runnerUp)) : null;
      const margin = runnerScore === null ? "Solo signal" : `+${Math.max(score - runnerScore, 0)} vs runner-up`;
      return `
        <article class="category-card" style="--delay: ${Math.min(index * 60, 320)}ms">
          <div class="category-topline">
            <span>${escapeHtml(category.label)}</span>
            <b>${score || "--"}</b>
          </div>
          <div class="category-winner">
            <strong>${winner ? escapeHtml(winner.name) : "No model"}</strong>
            <small>${winner ? escapeHtml(`${winner.provider} · ${winner.license_family}`) : "--"}</small>
          </div>
          <p>${escapeHtml(category.note)}</p>
          <div class="category-metrics">
            ${winner ? category.metrics.map((metric) => renderCategoryMetric(metric, winner)).join("") : ""}
          </div>
          <div class="category-footer">
            <span>${escapeHtml(margin)}</span>
            <small>${runnerUp ? `Next: ${escapeHtml(runnerUp.name)}` : "No runner-up"}</small>
          </div>
        </article>
      `;
    })
    .join("");
}

function topCategoryModels(category) {
  return [...state.models]
    .filter(category.predicate)
    .map((model) => ({ model, score: category.scorer(model) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((item) => item.model);
}

function renderCategoryMetric(metric, model) {
  const labels = {
    context_window_tokens: "Context",
    efficiency_index: "Efficiency",
    freshness_index: "Freshness",
    performance_index: "Performance",
    trust_index: "Trust",
    value_score: "Value",
  };
  const value =
    metric === "context_window_tokens"
      ? Math.min(100, Math.round(Math.log10(model.context_window_tokens || 1) * 15))
      : Math.round(model[metric]);
  const displayValue =
    metric === "context_window_tokens" && model.context_window_tokens
      ? compactNumber(model.context_window_tokens)
      : value;

  return `
    <div class="category-metric">
      <span>${labels[metric]}</span>
      <strong>${escapeHtml(displayValue)}</strong>
      <i aria-hidden="true"><em style="--bar-width: ${value}%"></em></i>
    </div>
  `;
}

function renderSignals() {
  els.signalsList.innerHTML = state.summary.launch_signals
    .map(
      (signal, index) => `
        <article class="signal-item" style="--delay: ${Math.min(index * 70, 280)}ms">
          <span>${escapeHtml(signal.category)}</span>
          <h3>${escapeHtml(signal.title)}</h3>
          <p>${escapeHtml(signal.impact)}</p>
          <small>${formatDate(signal.observed_at)} / ${escapeHtml(signal.confidence)} confidence</small>
        </article>
      `,
    )
    .join("");
}

function renderIntelligence() {
  const intel = state.intelligence || fallbackIntelligence;
  els.intelHeadline.textContent = intel.headline;
  els.intelMode.textContent = intel.source_mode.replaceAll("-", " ");
  els.intelNewsCount.textContent = intel.top_stories.length;
  els.intelPaperCount.textContent = intel.papers.length;
  els.intelProviderCount.textContent = intel.provider_updates.length;
  els.intelUpdated.textContent = formatDateTime(intel.generated_at);
  els.newsList.innerHTML = renderIntelList(intel.top_stories, "No AI discussions found.");
  els.papersList.innerHTML = renderIntelList(intel.papers, "No papers found.");
  els.providerList.innerHTML = intel.provider_updates.length
    ? intel.provider_updates.map(renderProviderPill).join("")
    : `<div class="empty-state">No provider updates found.</div>`;
  els.feedHealth.innerHTML = intel.source_health.map(renderFeedHealth).join("");
}

function renderDecisionSuite() {
  if (!els.decisionRecommendation || !state.models.length) {
    return;
  }

  const ranked = rankModelsForDecision(state.decisionUseCase);
  renderCommandCenter(ranked);
  renderDecisionRecommendation(ranked);
  renderCostSimulator();
  renderModelCompareLab(ranked);
  renderRiskRadar(ranked);
  renderBenchmarkDisagreement(ranked);
  renderLifecycleMonitor();
  renderProviderCoverage();
  renderEvalPackBuilder(ranked);
  renderRouterPolicy(ranked);
  renderModelProfilePage(ranked);
  renderProviderProfiles();
  renderCommunityStacks();
  renderWidgetGallery(ranked);
  renderWeeklyBrief(ranked);
  renderEventGraph(ranked);
  renderPaperProductRadar();
  renderTrustLedger();
  renderAlertsList(ranked);
  renderAgentLeaderboard();
  renderOpenWatch();
  renderStackDirectory();
  renderCompetitorLandscape();
}

function renderCommandCenter(ranked) {
  if (!els.radarTicker) {
    return;
  }

  renderRadarTicker(ranked);
  renderMarketPulse(ranked);
  renderRoutePlan(ranked);
  renderWatchlist(ranked);
  renderReleaseTimeline();
}

function renderRadarTicker(ranked) {
  const items = buildSignalItems(ranked).slice(0, 8);

  if (!items.length) {
    els.radarTicker.innerHTML = `<div class="empty-state">No current signals available.</div>`;
    return;
  }

  const tickerItems = [...items, ...items];
  els.radarTicker.innerHTML = `
    <div class="ticker-track">
      ${tickerItems
        .map(
          (item, index) => `
            <a
              class="ticker-item"
              href="${escapeHtml(item.url || "#pulse")}"
              target="${item.url ? "_blank" : "_self"}"
              rel="noreferrer"
              style="--delay: ${Math.min(index * 35, 260)}ms"
            >
              <span>${escapeHtml(item.type)}</span>
              <strong>${escapeHtml(trimText(item.title, 92))}</strong>
              <small>${escapeHtml(item.meta)}</small>
            </a>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderMarketPulse(ranked) {
  if (!els.marketPulse) {
    return;
  }

  const intel = getIntel();
  const openModels = state.models.filter((model) => model.license_family === "open-weight");
  const topFive = [...state.models]
    .sort((a, b) => b.performance_index - a.performance_index)
    .slice(0, 5);
  const researchItems = [...intel.papers, ...intel.top_stories];
  const cards = [
    {
      label: "Frontier velocity",
      value: Math.round(average(topFive, (model) => model.freshness_index)),
      note: `${topFive[0]?.name || "Frontier"} setting the pace`,
      tone: "orange",
    },
    {
      label: "Open pressure",
      value: state.models.length ? Math.round((openModels.length / state.models.length) * 100) : 0,
      note: `${openModels.length} open-weight candidates tracked`,
      tone: "green",
    },
    {
      label: "Production readiness",
      value: Math.round(average(state.models, (model) => (model.trust_index + model.efficiency_index) / 2)),
      note: `${ranked[0]?.model.name || "Top model"} leads this use case`,
      tone: "cyan",
    },
    {
      label: "Research heat",
      value: Math.round(average(researchItems, (item) => item.signal_strength || item.score || 50)),
      note: `${intel.papers.length} paper signals in the feed`,
      tone: "violet",
    },
  ];

  els.marketPulse.innerHTML = cards
    .map(
      (card, index) => `
        <article class="pulse-card ${card.tone}" style="--delay: ${Math.min(index * 45, 240)}ms">
          <span>${escapeHtml(card.label)}</span>
          <strong>${card.value}</strong>
          <i aria-hidden="true"><em style="--bar-width: ${clamp(card.value, 0, 100)}%"></em></i>
          <p>${escapeHtml(card.note)}</p>
        </article>
      `,
    )
    .join("");
}

function renderRoutePlan(ranked) {
  if (!els.routePlan) {
    return;
  }

  const premium = [...state.models].sort(
    (a, b) => b.performance_index * 0.66 + b.trust_index * 0.34 - (a.performance_index * 0.66 + a.trust_index * 0.34),
  )[0];
  const defaultModel = ranked[0]?.model;
  const budget = [...state.models]
    .map((model) => ({
      model,
      cost: estimateMonthlyCost(model),
      score: model.value_score * 0.6 + model.efficiency_index * 0.4,
    }))
    .sort((a, b) => {
      if (a.cost === null && b.cost === null) {
        return b.score - a.score;
      }
      if (a.cost === null) {
        return 1;
      }
      if (b.cost === null) {
        return -1;
      }
      return a.cost - b.cost || b.score - a.score;
    })[0]?.model;

  const routes = dedupeModels([
    { lane: "Premium", model: premium, score: premium?.performance_index, note: "highest quality lane" },
    { lane: "Default", model: defaultModel, score: defaultModel ? scoreModelForUseCase(defaultModel, state.decisionUseCase) : null, note: "best fit for selected use case" },
    { lane: "Budget", model: budget, score: budget?.value_score, note: "cost-controlled fallback" },
  ]);

  els.routePlan.innerHTML = routes
    .map(
      (route, index) => `
        <button
          class="route-item"
          type="button"
          data-model-id="${escapeHtml(route.model.id)}"
          style="--delay: ${Math.min(index * 45, 220)}ms"
        >
          <span>${escapeHtml(route.lane)}</span>
          <strong>${escapeHtml(route.model.name)}</strong>
          <small>${escapeHtml(route.note)} / ${escapeHtml(routeCostLabel(route.model))}</small>
          <b>${route.score === null ? "--" : Math.round(route.score)}</b>
        </button>
      `,
    )
    .join("");
}

function renderWatchlist(ranked) {
  if (!els.watchlistPanel) {
    return;
  }

  const intel = getIntel();
  const provider = topSignalItem(intel.provider_updates);
  const paper = topSignalItem(intel.papers);
  const openModel = [...state.models]
    .filter((model) => model.license_family === "open-weight")
    .sort((a, b) => b.performance_index + b.value_score - (a.performance_index + a.value_score))[0];
  const valueModel = [...state.models].sort((a, b) => b.value_score - a.value_score)[0];
  const items = [
    ranked[0]
      ? {
          label: "Decision",
          title: `${ranked[0].model.name} leads selected fit`,
          meta: `${ranked[0].score} use-case score`,
        }
      : null,
    provider
      ? {
          label: "Provider",
          title: provider.title,
          meta: provider.source,
        }
      : null,
    paper
      ? {
          label: "Paper",
          title: paper.title,
          meta: `${paper.signal_strength} research signal`,
        }
      : null,
    openModel
      ? {
          label: "Open",
          title: `${openModel.name} open-control watch`,
          meta: `${openModel.value_score} value score`,
        }
      : null,
    valueModel
      ? {
          label: "Cost",
          title: `${valueModel.name} value lane`,
          meta: routeCostLabel(valueModel),
        }
      : null,
  ].filter(Boolean);

  els.watchlistPanel.innerHTML = items
    .map(
      (item, index) => `
        <article class="watch-item" style="--delay: ${Math.min(index * 45, 240)}ms">
          <span>${escapeHtml(item.label)}</span>
          <strong>${escapeHtml(trimText(item.title, 80))}</strong>
          <small>${escapeHtml(item.meta)}</small>
        </article>
      `,
    )
    .join("");
}

function renderReleaseTimeline() {
  if (!els.releaseTimeline) {
    return;
  }

  const intel = getIntel();
  const items = [
    ...state.models.map((model) => ({
      type: model.license_family === "open-weight" ? "Open model" : "Model",
      title: model.name,
      detail: `${model.provider} / ${model.modality}`,
      date: model.release_date,
    })),
    ...state.summary.launch_signals.map((signal) => ({
      type: signal.category,
      title: signal.title,
      detail: signal.confidence,
      date: signal.observed_at,
    })),
    ...intel.provider_updates.slice(0, 5).map((item) => ({
      type: "Provider",
      title: item.title,
      detail: item.source,
      date: item.published_at,
    })),
  ]
    .sort((a, b) => sortDateValue(b.date) - sortDateValue(a.date))
    .slice(0, 9);

  els.releaseTimeline.innerHTML = items
    .map(
      (item, index) => `
        <article class="timeline-item" style="--delay: ${Math.min(index * 38, 260)}ms">
          <time>${escapeHtml(formatAlertDate(item.date))}</time>
          <span>${escapeHtml(item.type)}</span>
          <strong>${escapeHtml(trimText(item.title, 74))}</strong>
          <small>${escapeHtml(item.detail)}</small>
        </article>
      `,
    )
    .join("");
}

function renderDecisionRecommendation(ranked) {
  const top = ranked[0];
  const config = decisionUseCases[state.decisionUseCase];

  if (!top) {
    els.decisionRecommendation.innerHTML = `<div class="empty-state">No models available for this decision view.</div>`;
    return;
  }

  const monthlyCost = estimateMonthlyCost(top.model);
  const challengers = ranked.slice(1, 4);

  els.decisionRecommendation.innerHTML = `
    <article class="decision-pick">
      <div class="decision-pick-topline">
        <span>${escapeHtml(config.label)}</span>
        <strong>${top.score}</strong>
      </div>
      <div>
        <h4>${escapeHtml(top.model.name)}</h4>
        <p>${escapeHtml(top.model.spotlight)}</p>
      </div>
      <div class="decision-reasons">
        ${top.reasons.map((reason) => `<span>${escapeHtml(reason)}</span>`).join("")}
      </div>
      <div class="decision-metrics">
        ${renderDecisionMetric("Projected cost", monthlyCost === null ? "Self-host" : formatCurrency(monthlyCost))}
        ${renderDecisionMetric("Latency shape", latencyLabel(top.model))}
        ${renderDecisionMetric("Context", top.model.context_window_tokens ? compactNumber(top.model.context_window_tokens) : "n/a")}
      </div>
      <button class="inspect-link" type="button" data-model-id="${escapeHtml(top.model.id)}">
        Inspect in leaderboard
      </button>
    </article>
    <div class="challenger-list" aria-label="Alternative model fits">
      ${challengers.map(renderChallenger).join("")}
    </div>
  `;
}

function renderDecisionMetric(label, value) {
  return `
    <div>
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
    </div>
  `;
}

function renderChallenger(item, index) {
  return `
    <button class="challenger-row" type="button" data-model-id="${escapeHtml(item.model.id)}">
      <span>${index + 2}</span>
      <strong>${escapeHtml(item.model.name)}</strong>
      <small>${escapeHtml(item.model.provider)} / fit ${item.score}</small>
    </button>
  `;
}

function renderCostSimulator() {
  const costed = state.models
    .map((model) => ({
      model,
      monthlyCost: estimateMonthlyCost(model),
      fit: scoreModelForUseCase(model, state.decisionUseCase),
    }))
    .sort((a, b) => {
      if (a.monthlyCost === null && b.monthlyCost === null) {
        return b.fit - a.fit;
      }
      if (a.monthlyCost === null) {
        return 1;
      }
      if (b.monthlyCost === null) {
        return -1;
      }
      return a.monthlyCost - b.monthlyCost;
    })
    .slice(0, 6);
  const maxCost = Math.max(...costed.map((item) => item.monthlyCost || 0), 1);

  els.costSimulator.innerHTML = `
    <div class="cost-summary">
      <div>
        <span>Workload</span>
        <strong>${compactNumber(state.monthlyRequests)} calls</strong>
      </div>
      <div>
        <span>Tokens/call</span>
        <strong>${compactNumber(state.inputTokens + state.outputTokens)}</strong>
      </div>
    </div>
    <div class="cost-list">
      ${costed
        .map((item, index) => {
          const width = item.monthlyCost === null ? 24 : Math.max(8, (item.monthlyCost / maxCost) * 100);
          return `
            <article class="cost-row" style="--delay: ${Math.min(index * 45, 260)}ms">
              <div>
                <strong>${escapeHtml(item.model.name)}</strong>
                <span>${escapeHtml(item.model.provider)} / fit ${item.fit}</span>
              </div>
              <i aria-hidden="true"><em style="--bar-width: ${width}%"></em></i>
              <b>${item.monthlyCost === null ? "Infra cost" : formatCurrency(item.monthlyCost)}</b>
            </article>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderModelCompareLab(ranked) {
  if (!els.modelCompareLab) {
    return;
  }

  const models = ranked.slice(0, 3).map((item) => item.model);

  els.modelCompareLab.innerHTML = models
    .map((model, index) => {
      const costScore = costProtectionScore(model);
      return `
        <article class="compare-model-card" style="--delay: ${Math.min(index * 50, 220)}ms">
          <div class="compare-model-heading">
            <span>${index + 1}</span>
            <div>
              <strong>${escapeHtml(model.name)}</strong>
              <small>${escapeHtml(model.provider)} / ${escapeHtml(model.license_family)}</small>
            </div>
          </div>
          <div class="compare-bars">
            ${renderCompareBar("Quality", model.performance_index)}
            ${renderCompareBar("Value", model.value_score)}
            ${renderCompareBar("Trust", model.trust_index)}
            ${renderCompareBar("Cost control", costScore)}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderRiskRadar(ranked) {
  if (!els.riskRadar) {
    return;
  }

  const model = ranked[0]?.model || state.models[0];
  if (!model) {
    els.riskRadar.innerHTML = `<div class="empty-state">No model selected for risk review.</div>`;
    return;
  }

  const contextScore = contextFitScore(model);
  const modeScore =
    state.decisionUseCase === "multimodal"
      ? model.modality.includes("vision")
        ? 92
        : 46
      : model.modality.includes("vision")
        ? 82
        : 68;
  const items = [
    { label: "Cost control", value: costProtectionScore(model) },
    { label: "Source confidence", value: model.trust_index },
    { label: "Deployment control", value: model.license_family === "open-weight" ? 94 : model.access.includes("api") ? 64 : 78 },
    { label: "Freshness watch", value: model.freshness_index },
    { label: "Context cover", value: contextScore },
    { label: "Mode coverage", value: modeScore },
  ];

  els.riskRadar.innerHTML = `
    <div class="risk-model">
      <span>Reviewing</span>
      <strong>${escapeHtml(model.name)}</strong>
      <small>${escapeHtml(decisionUseCases[state.decisionUseCase].label)}</small>
    </div>
    <div class="risk-list">
      ${items.map((item) => renderRiskMetric(item.label, item.value)).join("")}
    </div>
  `;
}

function renderCompareBar(label, value) {
  const score = clamp(Math.round(value), 0, 100);
  return `
    <div class="compare-bar">
      <span>${escapeHtml(label)}</span>
      <i aria-hidden="true"><em style="--bar-width: ${score}%"></em></i>
      <b>${score}</b>
    </div>
  `;
}

function renderRiskMetric(label, value) {
  const score = clamp(Math.round(value), 0, 100);
  return `
    <article class="risk-metric">
      <span>${escapeHtml(label)}</span>
      <i aria-hidden="true"><em style="--bar-width: ${score}%"></em></i>
      <b>${score}</b>
    </article>
  `;
}

function renderBenchmarkDisagreement(ranked) {
  if (!els.benchmarkDisagreement) {
    return;
  }

  const candidates = ranked
    .map((item) => {
      const model = item.model;
      const costGap = Math.abs(model.performance_index - model.value_score);
      const speedGap = Math.abs(model.performance_index - model.efficiency_index);
      const evidenceGap = Math.max(0, 4 - sourceEvidenceCount(model)) * 5;
      const verifiedGap = verifiedBenchmarkCount(model) ? 0 : 8;
      return {
        model,
        score: clamp(Math.round(costGap * 0.38 + speedGap * 0.32 + evidenceGap + verifiedGap), 0, 100),
        reason:
          costGap > speedGap
            ? "Capability and value are pulling apart"
            : "Quality and operating speed need validation",
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);

  els.benchmarkDisagreement.innerHTML = candidates
    .map(
      (item, index) => `
        <button
          class="disagreement-row"
          type="button"
          data-model-id="${escapeHtml(item.model.id)}"
          style="--delay: ${Math.min(index * 45, 240)}ms"
        >
          <div>
            <strong>${escapeHtml(item.model.name)}</strong>
            <span>${escapeHtml(item.reason)}</span>
          </div>
          <i aria-hidden="true"><em style="--bar-width: ${item.score}%"></em></i>
          <b>${item.score}</b>
        </button>
      `,
    )
    .join("");
}

function renderLifecycleMonitor() {
  if (!els.lifecycleMonitor) {
    return;
  }

  const lanes = [
    {
      label: "Launch watch",
      models: state.models.filter((model) => modelAgeDays(model) <= 120),
      note: "fresh enough to require close source review",
    },
    {
      label: "Production stable",
      models: state.models.filter((model) => modelAgeDays(model) > 120 && modelAgeDays(model) <= 540),
      note: "enough runway for production evaluation",
    },
    {
      label: "Legacy / replace",
      models: state.models.filter((model) => modelAgeDays(model) > 540),
      note: "review migration or fallback role",
    },
  ];

  els.lifecycleMonitor.innerHTML = lanes
    .map((lane, index) => {
      const leaders = [...lane.models]
        .sort((a, b) => b.performance_index + b.trust_index - (a.performance_index + a.trust_index))
        .slice(0, 2);
      return `
        <article class="lifecycle-card" style="--delay: ${Math.min(index * 55, 220)}ms">
          <span>${escapeHtml(lane.label)}</span>
          <strong>${lane.models.length}</strong>
          <p>${escapeHtml(lane.note)}</p>
          <small>${leaders.map((model) => escapeHtml(model.name)).join(" / ") || "No models"}</small>
        </article>
      `;
    })
    .join("");
}

function renderProviderCoverage() {
  if (!els.providerCoverage) {
    return;
  }

  const providers = providerProfiles().slice(0, 7);
  const maxCount = Math.max(...providers.map((item) => item.count), 1);

  els.providerCoverage.innerHTML = providers
    .map(
      (item, index) => `
        <article class="provider-row" style="--delay: ${Math.min(index * 40, 240)}ms">
          <div>
            <strong>${escapeHtml(item.provider)}</strong>
            <span>${item.count} models / ${item.openCount} open / ${item.modalityCount} modes</span>
          </div>
          <i aria-hidden="true"><em style="--bar-width: ${(item.count / maxCount) * 100}%"></em></i>
          <b>${item.score}</b>
        </article>
      `,
    )
    .join("");
}

function renderEvalPackBuilder(ranked) {
  if (!els.evalPackBuilder) {
    return;
  }

  const config = decisionUseCases[state.decisionUseCase];
  const top = ranked[0]?.model;
  const challenger = ranked[1]?.model;
  const templates = evalPackTemplates[state.decisionUseCase] || evalPackTemplates["coding-agent"];
  const topCost = top ? estimateMonthlyCost(top) : null;
  const gates = [
    `${config.label} fit >= ${top ? Math.max(82, scoreModelForUseCase(top, state.decisionUseCase) - 3) : 85}`,
    `Cost within ${formatCurrency(Math.max(50, Number(topCost || 0) * 1.15 || 50))}/month for this workload`,
    `Source confidence >= ${top ? Math.max(80, Math.round(top.trust_index - 4)) : 82}`,
  ];

  els.evalPackBuilder.innerHTML = `
    <div class="eval-summary">
      <div>
        <span>Target workload</span>
        <strong>${escapeHtml(config.label)}</strong>
      </div>
      <div>
        <span>Candidate pair</span>
        <strong>${escapeHtml(top ? `${top.name} vs ${challenger?.name || "fallback"}` : "No model")}</strong>
      </div>
    </div>
    <div class="eval-checks">
      ${templates
        .map(
          (item, index) => `
            <article class="eval-check" style="--delay: ${Math.min(index * 40, 220)}ms">
              <span>${index + 1}</span>
              <strong>${escapeHtml(item)}</strong>
            </article>
          `,
        )
        .join("")}
    </div>
    <div class="eval-gates">
      ${gates.map((gate) => `<span>${escapeHtml(gate)}</span>`).join("")}
    </div>
  `;
}

function renderRouterPolicy(ranked) {
  if (!els.routerPolicy) {
    return;
  }

  const lanes = routingLanes(ranked);
  const totalSplit = Object.values(state.routerSplit).reduce((total, value) => total + value, 0) || 1;
  const weighted = lanes.map((lane) => {
    const split = state.routerSplit[lane.key] || 0;
    const normalizedSplit = split / totalSplit;
    const cost = lane.model ? estimateMonthlyCost(lane.model) : null;
    return {
      ...lane,
      split,
      normalizedSplit,
      monthlyCost: cost === null ? null : cost * normalizedSplit,
      quality: Math.round((lane.score || 0) * normalizedSplit),
    };
  });
  const blendedCost = weighted.reduce(
    (total, lane) => (lane.monthlyCost === null ? total : total + lane.monthlyCost),
    0,
  );
  const blendedQuality = weighted.reduce((total, lane) => total + lane.quality, 0);

  els.routerPolicy.innerHTML = `
    <div class="policy-summary">
      <div>
        <span>Blended quality</span>
        <strong>${blendedQuality}</strong>
      </div>
      <div>
        <span>Blended cost</span>
        <strong>${formatCurrency(blendedCost)}</strong>
      </div>
      <div>
        <span>Split total</span>
        <strong>${totalSplit}%</strong>
      </div>
    </div>
    ${weighted
      .map(
        (lane, index) => `
          <article class="policy-row" style="--delay: ${Math.min(index * 45, 220)}ms">
            <div>
              <span>${escapeHtml(lane.label)}</span>
              <strong>${escapeHtml(lane.model?.name || "No model")}</strong>
              <small>${escapeHtml(lane.rule)}</small>
            </div>
            <label>
              <span>${lane.split}% traffic</span>
              <input type="range" min="0" max="100" step="5" value="${lane.split}" data-router-lane="${lane.key}" />
            </label>
            <b>${lane.monthlyCost === null ? "Infra" : formatCurrency(lane.monthlyCost)}</b>
          </article>
        `,
      )
      .join("")}
  `;
}

function renderModelProfilePage(ranked) {
  if (!els.modelProfilePage) {
    return;
  }

  const model = state.models.find((item) => item.id === state.selectedId) || ranked[0]?.model;
  if (!model) {
    els.modelProfilePage.innerHTML = `<div class="empty-state">Select a model to open its profile.</div>`;
    return;
  }

  const alternatives = ranked
    .map((item) => item.model)
    .filter((item) => item.id !== model.id && (item.provider !== model.provider || item.license_family !== model.license_family))
    .slice(0, 3);
  const strengths = modelStrengths(model);
  const weaknesses = modelWeaknesses(model);
  const detailUrl = modelDetailUrl(model);

  els.modelProfilePage.innerHTML = `
    <article class="profile-hero">
      <div>
        <span>${escapeHtml(model.provider)} / ${escapeHtml(model.family)}</span>
        <h4>${escapeHtml(model.name)}</h4>
        <p>${escapeHtml(model.spotlight)}</p>
      </div>
      <a href="${escapeHtml(detailUrl)}">Open detail link</a>
    </article>
    <div class="profile-columns">
      <div>
        <h5>Strengths</h5>
        ${strengths.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
      </div>
      <div>
        <h5>Watchouts</h5>
        ${weaknesses.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
      </div>
    </div>
    <div class="profile-facts">
      ${renderProfileFact("Price", formatPrice(model))}
      ${renderProfileFact("Context", model.context_window_tokens ? compactNumber(model.context_window_tokens) : "n/a")}
      ${renderProfileFact("Release", formatDate(model.release_date))}
      ${renderProfileFact("Source confidence", Math.round(model.trust_index))}
    </div>
    <div class="profile-alternatives">
      <strong>Alternatives</strong>
      ${alternatives
        .map(
          (item) => `
            <button type="button" data-model-id="${escapeHtml(item.id)}">
              ${escapeHtml(item.name)} <span>${escapeHtml(item.provider)}</span>
            </button>
          `,
        )
        .join("")}
    </div>
    <div class="source-links compact">
      ${model.source_urls.slice(0, 4).map(renderSourceLink).join("")}
    </div>
  `;
}

function renderProviderProfiles() {
  if (!els.providerProfiles) {
    return;
  }

  els.providerProfiles.innerHTML = providerProfiles()
    .slice(0, 4)
    .map(
      (profile, index) => `
        <article class="provider-profile" style="--delay: ${Math.min(index * 45, 220)}ms">
          <div>
            <span>${escapeHtml(profile.strategy)}</span>
            <strong>${escapeHtml(profile.provider)}</strong>
          </div>
          <p>${escapeHtml(profile.bestUse)}</p>
          <div>
            <small>${profile.count} models</small>
            <small>${profile.openCount} open</small>
            <small>${profile.score} profile score</small>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderCommunityStacks() {
  if (!els.communityStacks) {
    return;
  }

  els.communityStacks.innerHTML = communityStackTemplates
    .map((stack, index) => {
      const primary = rankModelsForDecision(stack.useCase)[0]?.model;
      const fallback = rankModelsForDecision(stack.fallbackUseCase)[0]?.model;
      return `
        <article class="community-stack" style="--delay: ${Math.min(index * 45, 220)}ms">
          <span>${escapeHtml(stack.name)}</span>
          <strong>${escapeHtml(primary?.name || "No model")}</strong>
          <p>${escapeHtml(stack.note)}</p>
          <small>Fallback: ${escapeHtml(fallback?.name || "needs data")}</small>
        </article>
      `;
    })
    .join("");
}

function renderWidgetGallery(ranked) {
  if (!els.widgetGallery) {
    return;
  }

  const openLeader = [...state.models]
    .filter((model) => model.license_family === "open-weight")
    .sort((a, b) => b.performance_index + b.value_score - (a.performance_index + a.value_score))[0];
  const valueLeader = [...state.models].sort((a, b) => b.value_score - a.value_score)[0];
  const widgets = [
    {
      label: "Best model this week",
      value: ranked[0]?.model.name || "No model",
      endpoint: "/model-intel/summary",
    },
    {
      label: "Open-weight leader",
      value: openLeader?.name || "No open model",
      endpoint: "/model-intel/models?license_family=open-weight",
    },
    {
      label: "Value leader",
      value: valueLeader?.name || "No value lane",
      endpoint: "/model-intel/models?sort=value",
    },
    {
      label: "Fresh AI brief",
      value: getIntel().headline,
      endpoint: "/model-intel/intelligence",
    },
  ];

  els.widgetGallery.innerHTML = widgets
    .map(
      (widget, index) => `
        <article class="widget-card" style="--delay: ${Math.min(index * 45, 220)}ms">
          <span>${escapeHtml(widget.label)}</span>
          <strong>${escapeHtml(trimText(widget.value, 54))}</strong>
          <code>${escapeHtml(widget.endpoint)}</code>
        </article>
      `,
    )
    .join("");
}

function renderWeeklyBrief(ranked) {
  const intel = getIntel();
  const story = topSignalItem(intel.top_stories);
  const paper = topSignalItem(intel.papers);
  const provider = topSignalItem(intel.provider_updates);
  const model = ranked[0]?.model;
  const cards = [
    {
      label: "Model",
      title: model?.name || "No model signal",
      copy: model?.spotlight || "Model radar is waiting for ranking data.",
      score: model ? scoreModelForUseCase(model, state.decisionUseCase) : "--",
    },
    {
      label: "News",
      title: story?.title || "No community signal",
      copy: story?.why_it_matters || "Hacker News feed has no current AI story.",
      score: story?.signal_strength ?? "--",
    },
    {
      label: "Paper",
      title: paper?.title || "No research signal",
      copy: paper?.why_it_matters || "arXiv feed has no current paper.",
      score: paper?.signal_strength ?? "--",
    },
    {
      label: "Provider",
      title: provider?.title || "No release note",
      copy: provider?.why_it_matters || "Provider feeds have no current update.",
      score: provider?.signal_strength ?? "--",
    },
  ];

  els.weeklyBrief.innerHTML = cards
    .map(
      (card, index) => `
        <article class="brief-card" style="--delay: ${Math.min(index * 55, 260)}ms">
          <span>${escapeHtml(card.label)}</span>
          <strong>${escapeHtml(trimText(card.title, 86))}</strong>
          <p>${escapeHtml(trimText(card.copy, 112))}</p>
          <b>${escapeHtml(card.score)}</b>
        </article>
      `,
    )
    .join("");
}

function renderEventGraph(ranked) {
  const intel = getIntel();
  const provider = topSignalItem(intel.provider_updates);
  const paper = topSignalItem(intel.papers);
  const story = topSignalItem(intel.top_stories);
  const model = ranked[0]?.model;
  const nodes = [
    {
      label: "Release",
      title: provider?.title || "Provider feed",
      detail: provider?.source || "Official updates",
    },
    {
      label: "Model",
      title: model?.name || "Model candidate",
      detail: model ? `${model.provider} / ${model.license_family}` : "Ranking fit",
    },
    {
      label: "Research",
      title: paper?.title || "Paper signal",
      detail: paper?.source || "arXiv metadata",
    },
    {
      label: "Market",
      title: story?.title || "Community story",
      detail: story?.source || "HN discussion",
    },
  ];

  els.eventGraph.innerHTML = `
    <div class="event-flow">
      ${nodes
        .map(
          (node, index) => `
            <article class="event-node" style="--delay: ${Math.min(index * 60, 280)}ms">
              <span>${escapeHtml(node.label)}</span>
              <strong>${escapeHtml(trimText(node.title, 74))}</strong>
              <small>${escapeHtml(node.detail)}</small>
            </article>
            ${index < nodes.length - 1 ? `<span class="event-arrow" aria-hidden="true">&rarr;</span>` : ""}
          `,
        )
        .join("")}
    </div>
  `;
}

function renderPaperProductRadar() {
  const papers = getIntel().papers.slice(0, 4);

  if (!papers.length) {
    els.paperProductRadar.innerHTML = `<div class="empty-state">No paper signals are available yet.</div>`;
    return;
  }

  els.paperProductRadar.innerHTML = papers
    .map((paper, index) => {
      const readiness = paperReadinessScore(paper);
      return `
        <article class="paper-product-card" style="--delay: ${Math.min(index * 55, 260)}ms">
          <div>
            <span>${escapeHtml(paper.source)}</span>
            <strong>${readiness}</strong>
          </div>
          <h4>${escapeHtml(trimText(paper.title, 92))}</h4>
          <p>${escapeHtml(trimText(paper.why_it_matters || paper.summary, 118))}</p>
          <div class="paper-tags">
            ${paper.topics.slice(0, 3).map((topic) => `<span>${escapeHtml(topic)}</span>`).join("")}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderTrustLedger() {
  const trusted = [...state.models]
    .map((model) => ({
      model,
      score: Math.round(model.trust_index * 0.6 + model.freshness_index * 0.2 + verifiedBenchmarkCount(model) * 6),
      sources: sourceEvidenceCount(model),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 6);

  els.trustLedger.innerHTML = trusted
    .map(
      (item, index) => `
        <article class="trust-row" style="--delay: ${Math.min(index * 45, 240)}ms">
          <div>
            <strong>${escapeHtml(item.model.name)}</strong>
            <span>${escapeHtml(item.model.provider)} / ${item.sources} evidence points</span>
          </div>
          <i aria-hidden="true"><em style="--bar-width: ${clamp(item.score, 0, 100)}%"></em></i>
          <b>${clamp(item.score, 0, 100)}</b>
        </article>
      `,
    )
    .join("");
}

function renderAlertsList(ranked) {
  const intel = getIntel();
  const openModel = [...state.models]
    .filter((model) => model.license_family === "open-weight")
    .sort((a, b) => b.value_score + b.efficiency_index - (a.value_score + a.efficiency_index))[0];
  const valueModel = [...state.models].sort((a, b) => b.value_score - a.value_score)[0];
  const alerts = [
    ...intel.provider_updates.slice(0, 2).map((item) => ({
      type: "Provider",
      title: item.title,
      detail: item.why_it_matters || item.summary,
      when: item.published_at,
    })),
    ...state.summary.launch_signals.slice(0, 2).map((signal) => ({
      type: signal.category,
      title: signal.title,
      detail: signal.impact,
      when: signal.observed_at,
    })),
    openModel
      ? {
          type: "Open watch",
          title: `${openModel.name} is the strongest open-control candidate`,
          detail: "Track self-host economics against API pricing as workloads grow.",
          when: openModel.release_date,
        }
      : null,
    valueModel
      ? {
          type: "Cost",
          title: `${valueModel.name} leads the value lane`,
          detail: "Good candidate for routing low-risk tasks away from premium models.",
          when: valueModel.release_date,
        }
      : null,
  ].filter(Boolean);

  els.alertsList.innerHTML = alerts
    .slice(0, 6)
    .map(
      (alert, index) => `
        <article class="alert-item" style="--delay: ${Math.min(index * 45, 260)}ms">
          <span>${escapeHtml(alert.type)}</span>
          <div>
            <strong>${escapeHtml(trimText(alert.title, 88))}</strong>
            <p>${escapeHtml(trimText(alert.detail, 118))}</p>
          </div>
          <time>${escapeHtml(formatAlertDate(alert.when))}</time>
        </article>
      `,
    )
    .join("");
}

function renderAgentLeaderboard() {
  els.agentLeaderboard.innerHTML = agentArchetypes
    .map((agent, index) => {
      const ranked = rankModelsForDecision(agent.useCase).slice(0, 3);
      const winner = ranked[0];
      return `
        <article class="agent-card" style="--delay: ${Math.min(index * 45, 260)}ms">
          <span>${escapeHtml(agent.name)}</span>
          <strong>${winner ? escapeHtml(winner.model.name) : "No model"}</strong>
          <p>${escapeHtml(agent.signal)}</p>
          <div class="agent-score">
            <i aria-hidden="true"><em style="--bar-width: ${winner?.score || 0}%"></em></i>
            <b>${winner?.score || "--"}</b>
          </div>
          <small>${ranked.slice(1).map((item) => escapeHtml(item.model.name)).join(" / ")}</small>
        </article>
      `;
    })
    .join("");
}

function renderOpenWatch() {
  const openModels = [...state.models]
    .filter((model) => model.license_family === "open-weight")
    .sort((a, b) => b.value_score + b.efficiency_index - (a.value_score + a.efficiency_index))
    .slice(0, 5);

  if (!openModels.length) {
    els.openWatch.innerHTML = `<div class="empty-state">No open-weight models are listed yet.</div>`;
    return;
  }

  els.openWatch.innerHTML = openModels
    .map(
      (model, index) => `
        <article class="open-row" style="--delay: ${Math.min(index * 45, 220)}ms">
          <div>
            <strong>${escapeHtml(model.name)}</strong>
            <span>${escapeHtml(model.provider)} / ${model.parameters_b ? `${compactNumber(model.parameters_b)}B` : "weights listed"}</span>
          </div>
          <b>${Math.round((model.value_score + model.efficiency_index) / 2)}</b>
        </article>
      `,
    )
    .join("");
}

function renderStackDirectory() {
  els.stackDirectory.innerHTML = stackCategories
    .map(
      (item, index) => `
        <article class="stack-card" style="--delay: ${Math.min(index * 45, 260)}ms">
          <span>${escapeHtml(item.name)}</span>
          <strong>${escapeHtml(item.examples)}</strong>
          <p>${escapeHtml(item.signal)}</p>
        </article>
      `,
    )
    .join("");
}

function renderCompetitorLandscape() {
  els.competitorGrid.innerHTML = competitorLandscape
    .map(
      (item, index) => `
        <article class="competitor-item" style="--delay: ${Math.min(index * 45, 260)}ms">
          <span>${escapeHtml(item.name)}</span>
          <strong>${escapeHtml(item.lens)}</strong>
          <p>${escapeHtml(item.strength)}</p>
          <small>${escapeHtml(item.ourEdge)}</small>
        </article>
      `,
    )
    .join("");
}

function rankModelsForDecision(useCase) {
  return [...state.models]
    .map((model) => ({
      model,
      score: scoreModelForUseCase(model, useCase),
      reasons: decisionReasons(model, useCase),
    }))
    .sort((a, b) => b.score - a.score);
}

function scoreModelForUseCase(model, useCase) {
  const config = decisionUseCases[useCase] || decisionUseCases["coding-agent"];
  const base = Object.entries(config.weights).reduce(
    (total, [key, weight]) => total + (model[key] || 0) * weight,
    0,
  );
  const tagBonus = config.tags.reduce(
    (total, tag) => total + (model.capability_tags.includes(tag) ? 3 : 0),
    0,
  );
  const openBonus = useCase === "open-stack" && model.license_family === "open-weight" ? 8 : 0;
  const contextBonus =
    ["research", "enterprise-rag"].includes(useCase) && (model.context_window_tokens || 0) >= 200000
      ? 4
      : 0;
  const modalityBonus =
    useCase === "multimodal" && model.modality.includes("vision") ? 5 : 0;
  const monthlyCost = estimateMonthlyCost(model);
  const costBonus =
    useCase === "high-volume" && monthlyCost !== null
      ? clamp(10 - Math.log10(monthlyCost + 1) * 2, -4, 7)
      : 0;
  return clamp(Math.round(base + tagBonus + openBonus + contextBonus + modalityBonus + costBonus), 0, 100);
}

function decisionReasons(model, useCase) {
  const config = decisionUseCases[useCase] || decisionUseCases["coding-agent"];
  const reasons = config.tags
    .filter((tag) => model.capability_tags.includes(tag))
    .map((tag) => tag.replace("-", " "));

  if ((model.context_window_tokens || 0) >= 200000) {
    reasons.push(`${compactNumber(model.context_window_tokens)} context`);
  }
  if (model.license_family === "open-weight") {
    reasons.push("open control");
  }
  if (model.value_score >= 90) {
    reasons.push("value leader");
  }
  if (model.trust_index >= 86) {
    reasons.push("high trust");
  }

  return [...new Set([...reasons, ...model.best_for])].slice(0, 5);
}

function estimateMonthlyCost(model) {
  if (model.input_price_per_million === null || model.output_price_per_million === null) {
    return null;
  }
  const inputCost = (state.inputTokens / 1_000_000) * model.input_price_per_million;
  const outputCost = (state.outputTokens / 1_000_000) * model.output_price_per_million;
  return Math.max(0, (inputCost + outputCost) * state.monthlyRequests);
}

function getIntel() {
  return state.intelligence || fallbackIntelligence;
}

function buildSignalItems(ranked) {
  const intel = getIntel();
  const leader = ranked[0]?.model;
  const leaderSignal = leader
    ? [
        {
          type: "Model",
          title: `${leader.name} leads ${decisionUseCases[state.decisionUseCase].label}`,
          meta: `${scoreModelForUseCase(leader, state.decisionUseCase)} fit score`,
          url: null,
        },
      ]
    : [];

  return [
    ...leaderSignal,
    ...intel.provider_updates.slice(0, 3).map((item) => ({
      type: "Provider",
      title: item.title,
      meta: `${item.source} / ${formatAlertDate(item.published_at)}`,
      url: item.url,
    })),
    ...intel.top_stories.slice(0, 3).map((item) => ({
      type: "Community",
      title: item.title,
      meta: `${item.signal_strength} signal`,
      url: item.url,
    })),
    ...intel.papers.slice(0, 3).map((item) => ({
      type: "Research",
      title: item.title,
      meta: `${item.source} / ${item.topics.slice(0, 2).join(", ") || "paper"}`,
      url: item.url,
    })),
    ...state.summary.launch_signals.slice(0, 3).map((signal) => ({
      type: signal.category,
      title: signal.title,
      meta: `${signal.confidence} confidence`,
      url: null,
    })),
  ];
}

function topSignalItem(items) {
  return [...(items || [])].sort(
    (a, b) => (b.signal_strength || b.score || 0) - (a.signal_strength || a.score || 0),
  )[0];
}

function average(items, mapper) {
  if (!items.length) {
    return 0;
  }
  return items.reduce((total, item) => total + mapper(item), 0) / items.length;
}

function dedupeModels(routes) {
  const seen = new Set();
  return routes
    .filter((route) => route.model)
    .filter((route) => {
      if (seen.has(route.model.id)) {
        return false;
      }
      seen.add(route.model.id);
      return true;
    });
}

function routeCostLabel(model) {
  const cost = estimateMonthlyCost(model);
  return cost === null ? "self-host infra" : `${formatCurrency(cost)} / month`;
}

function routingLanes(ranked) {
  const premium = [...state.models].sort(
    (a, b) => b.performance_index * 0.66 + b.trust_index * 0.34 - (a.performance_index * 0.66 + a.trust_index * 0.34),
  )[0];
  const defaultModel = ranked[0]?.model;
  const budget = [...state.models]
    .map((model) => ({
      model,
      cost: estimateMonthlyCost(model),
      score: model.value_score * 0.6 + model.efficiency_index * 0.4,
    }))
    .sort((a, b) => {
      if (a.cost === null && b.cost === null) {
        return b.score - a.score;
      }
      if (a.cost === null) {
        return 1;
      }
      if (b.cost === null) {
        return -1;
      }
      return a.cost - b.cost || b.score - a.score;
    })[0]?.model;

  return [
    {
      key: "premium",
      label: "Premium",
      model: premium,
      score: premium?.performance_index,
      rule: "Use for hard reasoning, escalations, and high-value work",
    },
    {
      key: "default",
      label: "Default",
      model: defaultModel,
      score: defaultModel ? scoreModelForUseCase(defaultModel, state.decisionUseCase) : null,
      rule: "Use for the main application path and most trusted requests",
    },
    {
      key: "budget",
      label: "Budget",
      model: budget,
      score: budget?.value_score,
      rule: "Use for low-risk, high-volume, and retry-safe requests",
    },
  ].filter((lane) => lane.model);
}

function costProtectionScore(model) {
  const cost = estimateMonthlyCost(model);
  if (cost === null) {
    return model.license_family === "open-weight" ? 86 : 58;
  }
  return clamp(Math.round(100 - Math.log10(cost + 1) * 15), 18, 98);
}

function contextFitScore(model) {
  const context = model.context_window_tokens || 0;
  if (["research", "enterprise-rag"].includes(state.decisionUseCase)) {
    return context >= 1_000_000 ? 98 : context >= 200_000 ? 86 : context >= 128_000 ? 72 : 48;
  }
  if (state.decisionUseCase === "coding-agent") {
    return context >= 200_000 ? 88 : context >= 128_000 ? 78 : 56;
  }
  return context >= 128_000 ? 84 : 62;
}

function initialModelId(models) {
  const requested = new URLSearchParams(window.location.search).get("model");
  return models.find((model) => model.id === requested)?.id ?? models[0]?.id ?? null;
}

function setSelectedModel(modelId, options = {}) {
  if (!modelId || !state.models.some((model) => model.id === modelId)) {
    return;
  }
  state.selectedId = modelId;
  if (options.syncUrl !== false) {
    syncModelUrl(modelId, options.hash);
  }
  renderModelTable();
  renderModelDetail();
  renderDecisionSuite();
  drawFrontier();
}

function syncModelUrl(modelId, hash = null) {
  if (!window.history?.replaceState) {
    return;
  }
  const url = new URL(window.location.href);
  url.searchParams.set("model", modelId);
  if (hash) {
    url.hash = hash;
  }
  window.history.replaceState({}, "", url);
}

function modelDetailUrl(model) {
  const url = new URL(window.location.href);
  url.searchParams.set("model", model.id);
  url.hash = "model-detail-page";
  return `${url.pathname}${url.search}${url.hash}`;
}

function modelAgeDays(model) {
  const timestamp = sortDateValue(model.release_date);
  if (!timestamp) {
    return 9999;
  }
  return Math.max(0, Math.round((Date.now() - timestamp) / 86400000));
}

function modelStrengths(model) {
  const strengths = [];
  if (model.performance_index >= 95) {
    strengths.push("frontier quality");
  }
  if (model.value_score >= 90) {
    strengths.push("strong production value");
  }
  if (model.efficiency_index >= 90) {
    strengths.push("fast or cost-efficient lane");
  }
  if (model.trust_index >= 90) {
    strengths.push("high source confidence");
  }
  if ((model.context_window_tokens || 0) >= 1_000_000) {
    strengths.push("million-token context");
  }
  if (model.license_family === "open-weight") {
    strengths.push("deployment control");
  }
  return [...new Set([...strengths, ...model.best_for])].slice(0, 6);
}

function modelWeaknesses(model) {
  const weaknesses = [];
  const monthlyCost = estimateMonthlyCost(model);
  if (monthlyCost !== null && monthlyCost > 10000) {
    weaknesses.push("premium cost at this traffic");
  }
  if (model.license_family !== "open-weight") {
    weaknesses.push("closed model dependency");
  }
  if (model.efficiency_index < 70) {
    weaknesses.push("heavy latency or cost shape");
  }
  if (model.trust_index < 82) {
    weaknesses.push("needs stronger source evidence");
  }
  if ((model.context_window_tokens || 0) < 128_000) {
    weaknesses.push("limited long-context fit");
  }
  if (modelAgeDays(model) > 540) {
    weaknesses.push("legacy migration candidate");
  }
  if (!weaknesses.length) {
    weaknesses.push("still validate on your private eval set");
  }
  return weaknesses.slice(0, 5);
}

function renderProfileFact(label, value) {
  return `
    <div>
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
    </div>
  `;
}

function providerProfiles() {
  const byProvider = new Map();
  state.models.forEach((model) => {
    if (!byProvider.has(model.provider)) {
      byProvider.set(model.provider, []);
    }
    byProvider.get(model.provider).push(model);
  });

  return [...byProvider.entries()]
    .map(([provider, models]) => {
      const openCount = models.filter((model) => model.license_family === "open-weight").length;
      const modalityCount = new Set(models.flatMap((model) => model.modality.split("+"))).size;
      const avgPerformance = average(models, (model) => model.performance_index);
      const avgTrust = average(models, (model) => model.trust_index);
      const score = Math.round(avgPerformance * 0.42 + avgTrust * 0.34 + Math.min(models.length, 8) * 3);
      return {
        provider,
        models,
        count: models.length,
        openCount,
        modalityCount,
        score: clamp(score, 0, 100),
        strategy: providerStrategy(provider, openCount, models.length),
        bestUse: providerBestUse(models),
      };
    })
    .sort((a, b) => b.score - a.score || b.count - a.count);
}

function providerStrategy(provider, openCount, modelCount) {
  if (openCount >= Math.max(2, modelCount * 0.6)) {
    return "open ecosystem";
  }
  if (["OpenAI", "Anthropic", "Google"].includes(provider)) {
    return "frontier API";
  }
  if (modelCount >= 5) {
    return "broad catalog";
  }
  return "specialist provider";
}

function providerBestUse(models) {
  const tags = models.flatMap((model) => model.capability_tags);
  if (tags.filter((tag) => tag === "coding").length >= 3) {
    return "Strong for coding, agents, and developer workflows.";
  }
  if (tags.filter((tag) => tag === "open-weight").length >= 3) {
    return "Strong for open-control and self-hosted deployments.";
  }
  if (tags.filter((tag) => tag === "multimodal").length >= 3) {
    return "Strong for multimodal product experiments.";
  }
  return "Useful as a targeted lane in a routed model stack.";
}

function sortDateValue(value) {
  if (!value) {
    return 0;
  }
  const date = String(value).includes("T") ? new Date(value) : new Date(`${value}T00:00:00`);
  const time = date.getTime();
  return Number.isNaN(time) ? 0 : time;
}

function paperReadinessScore(paper) {
  const text = `${paper.title} ${paper.summary} ${(paper.topics || []).join(" ")}`.toLowerCase();
  const productTerms = ["benchmark", "agent", "model", "dataset", "inference", "multimodal", "eval"];
  const termScore = productTerms.reduce((total, term) => total + (text.includes(term) ? 5 : 0), 0);
  return clamp(Math.round((paper.signal_strength || 50) * 0.72 + termScore), 0, 100);
}

function sourceEvidenceCount(model) {
  return model.source_urls.length + model.benchmark_scores.length + verifiedBenchmarkCount(model);
}

function verifiedBenchmarkCount(model) {
  return model.benchmark_scores.filter((score) => score.verified).length;
}

function latencyLabel(model) {
  if (model.efficiency_index >= 92) {
    return "Fast lane";
  }
  if (model.efficiency_index >= 78) {
    return "Balanced";
  }
  return "Heavy";
}

function renderIntelList(items, emptyCopy) {
  if (!items.length) {
    return `<div class="empty-state">${escapeHtml(emptyCopy)}</div>`;
  }
  return items.map((item, index) => renderIntelItem(item, index)).join("");
}

function renderIntelItem(item, index = 0) {
  const metadata = [
    item.score !== null ? `${item.score} pts` : null,
    item.comments !== null ? `${item.comments} comments` : null,
    item.authors?.length ? item.authors.slice(0, 3).join(", ") : null,
    `Signal ${item.signal_strength}`,
  ].filter(Boolean);

  return `
    <article class="intel-item" style="--delay: ${Math.min(index * 55, 320)}ms">
      <div class="intel-source-row">
        <span>${escapeHtml(item.source)}</span>
        <time>${formatDateTime(item.published_at)}</time>
      </div>
      <div>
        <h4>${escapeHtml(item.title)}</h4>
        <p>${escapeHtml(item.summary)}</p>
      </div>
      <p>${escapeHtml(item.why_it_matters)}</p>
      <div class="intel-meta">
        ${metadata.map((entry) => `<span>${escapeHtml(entry)}</span>`).join("")}
      </div>
      <div class="intel-tags">
        ${item.topics.slice(0, 4).map((topic) => `<span>${escapeHtml(topic)}</span>`).join("")}
      </div>
      <a class="intel-link" href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer">Open source</a>
    </article>
  `;
}

function renderProviderPill(item, index = 0) {
  return `
    <a
      class="provider-pill"
      href="${escapeHtml(item.url)}"
      target="_blank"
      rel="noreferrer"
      style="--delay: ${Math.min(index * 50, 300)}ms"
    >
      <strong>${escapeHtml(item.title)}</strong>
      <span>${escapeHtml(item.source)} · ${formatDateTime(item.published_at)}</span>
    </a>
  `;
}

function renderFeedHealth(source) {
  return `
    <span class="${escapeHtml(source.status)}" title="${escapeHtml(source.note)}">
      ${escapeHtml(source.name)} · ${escapeHtml(source.status)} · ${source.item_count}
    </span>
  `;
}

function drawFrontier() {
  const canvas = els.frontierCanvas;
  const ctx = canvas.getContext("2d");
  const rect = canvas.getBoundingClientRect();
  const width = rect.width;
  const height = rect.height;

  if (!width || !height) {
    return;
  }

  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const models = state.filtered.length ? state.filtered : state.models;
  const padding = { top: 18, right: 18, bottom: 32, left: 38 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  const xMin = 55;
  const xMax = 100;
  const yMin = 75;
  const yMax = 100;

  ctx.fillStyle = "#0b0b0d";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 1;
  for (let tick = 0; tick <= 4; tick += 1) {
    const x = padding.left + (plotWidth * tick) / 4;
    const y = padding.top + (plotHeight * tick) / 4;
    ctx.beginPath();
    ctx.moveTo(x, padding.top);
    ctx.lineTo(x, height - padding.bottom);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
  }

  ctx.fillStyle = "#8f8f99";
  ctx.font = "11px system-ui, sans-serif";
  ctx.fillText("Efficiency", width / 2 - 22, height - 10);
  ctx.save();
  ctx.translate(13, height / 2 + 34);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText("Performance", 0, 0);
  ctx.restore();

  const xScale = (value) => padding.left + ((value - xMin) / (xMax - xMin)) * plotWidth;
  const yScale = (value) =>
    padding.top + plotHeight - ((value - yMin) / (yMax - yMin)) * plotHeight;

  models.forEach((model, index) => {
    const x = xScale(clamp(model.efficiency_index, xMin, xMax));
    const y = yScale(clamp(model.performance_index, yMin, yMax));
    const isSelected = model.id === state.selectedId;

    ctx.beginPath();
    ctx.arc(x, y, isSelected ? 8 : 5, 0, Math.PI * 2);
    ctx.fillStyle =
      model.license_family === "open-weight"
        ? "#22c55e"
        : modelColors[index % modelColors.length];
    ctx.fill();
    ctx.lineWidth = isSelected ? 3 : 1.5;
    ctx.strokeStyle = isSelected ? "#ffffff" : "rgba(255, 255, 255, 0.8)";
    ctx.stroke();
  });
}

function renderSourceLink(url) {
  const label = url.startsWith("/") ? "Internal source" : new URL(url).hostname.replace("www.", "");
  return `<a href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${escapeHtml(label)}</a>`;
}

function formatPrice(model) {
  if (model.input_price_per_million === null || model.output_price_per_million === null) {
    return "n/a";
  }
  return `$${model.input_price_per_million}/$${model.output_price_per_million}`;
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: value >= 100 ? 0 : 2,
  }).format(value);
}

function formatAlertDate(value) {
  if (!value) {
    return "--";
  }

  try {
    return String(value).includes("T") ? formatDateTime(value) : formatDate(value);
  } catch (error) {
    return "--";
  }
}

function trimText(value, limit = 120) {
  const text = String(value || "");
  if (text.length <= limit) {
    return text;
  }
  return `${text.slice(0, Math.max(0, limit - 1)).trim()}...`;
}

function shortBenchmarkName(value) {
  return value.replace("SWE-bench Verified", "SWE").replace("Arena preference", "Vote");
}

function initials(value) {
  return value
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
}

function formatDateTime(value) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value));
}

function compactNumber(value) {
  return new Intl.NumberFormat("en", {
    maximumFractionDigits: 1,
    notation: "compact",
  }).format(value);
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function renderError(error) {
  els.sourceMode.textContent = "offline";
  els.modelTable.innerHTML = `<div class="error-state">${escapeHtml(error.message)}</div>`;
  els.modelDetail.innerHTML = `<div class="error-state">Unable to load model detail.</div>`;
  els.signalsList.innerHTML = `<div class="error-state">Unable to load launch signals.</div>`;
}

function inspectDecisionModel(modelId) {
  if (!modelId) {
    return;
  }

  state.capability = "all";
  els.capabilityTabs.querySelectorAll("button").forEach((item) => {
    item.classList.toggle("active", item.dataset.capability === "all");
  });
  applyFilters();
  setSelectedModel(modelId);
  document.querySelector("#leaderboard")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

els.searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  applyFilters();
});

els.capabilityTabs.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-capability]");
  if (!button) {
    return;
  }
  state.capability = button.dataset.capability;
  els.capabilityTabs.querySelectorAll("button").forEach((item) => {
    item.classList.toggle("active", item === button);
  });
  applyFilters();
});

els.sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  applyFilters();
});

els.modelTable.addEventListener("click", (event) => {
  const row = event.target.closest(".model-row");
  if (!row) {
    return;
  }
  setSelectedModel(row.dataset.modelId);
});

if (els.decisionUseCase) {
  els.decisionUseCase.addEventListener("change", (event) => {
    state.decisionUseCase = event.target.value;
    renderDecisionSuite();
  });
}

[
  ["monthlyRequests", "monthlyRequests"],
  ["inputTokens", "inputTokens"],
  ["outputTokens", "outputTokens"],
].forEach(([stateKey, elementKey]) => {
  const input = els[elementKey];
  if (!input) {
    return;
  }
  input.addEventListener("input", (event) => {
    state[stateKey] = Math.max(0, Number(event.target.value) || 0);
    renderDecisionSuite();
  });
});

if (els.decisionRecommendation) {
  els.decisionRecommendation.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-model-id]");
    if (!button) {
      return;
    }
    inspectDecisionModel(button.dataset.modelId);
  });
}

if (els.routePlan) {
  els.routePlan.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-model-id]");
    if (!button) {
      return;
    }
    inspectDecisionModel(button.dataset.modelId);
  });
}

if (els.benchmarkDisagreement) {
  els.benchmarkDisagreement.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-model-id]");
    if (!button) {
      return;
    }
    inspectDecisionModel(button.dataset.modelId);
  });
}

if (els.modelProfilePage) {
  els.modelProfilePage.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-model-id]");
    if (!button) {
      return;
    }
    setSelectedModel(button.dataset.modelId, { hash: "model-detail-page" });
  });
}

if (els.routerPolicy) {
  els.routerPolicy.addEventListener("input", (event) => {
    const input = event.target.closest("input[data-router-lane]");
    if (!input) {
      return;
    }
    state.routerSplit[input.dataset.routerLane] = Number(input.value) || 0;
    renderRouterPolicy(rankModelsForDecision(state.decisionUseCase));
  });
}

window.addEventListener("resize", () => {
  window.requestAnimationFrame(drawFrontier);
});

loadDashboard();
