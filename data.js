// Fake data for the Retirement Radar mockup. Every name, number and person here is invented.
{
  const notices = [
    { id: 'n1', kind: 'model', name: 'lumen-13b-chat-v2', replacement: 'lumen-3-8b-instruct',
      announced: '2026-12-02', retires: '2027-03-03', source: 'Model catalog lifecycle notice', scanned: true,
      summary: 'lumen-13b-chat-v2 leaves the model catalog on 3 March 2027, and every call to it returns an error after that date.' },
    { id: 'n2', kind: 'library', name: 'vecstore-client 1.x', replacement: 'vecstore-client 2.0',
      announced: '2026-11-03', retires: '2027-02-01', source: 'vecstore-client 2.0 release notes', scanned: true,
      summary: 'Client.connect() is removed in 2.0, so labs must use Client.from_url() instead. The 1.x line gets no fixes after 1 February 2027.' },
    { id: 'n3', kind: 'model', name: 'lumen-embed-v1', replacement: 'lumen-embed-v2',
      announced: '2026-12-10', retires: '2027-05-15', source: 'Model catalog lifecycle notice', scanned: true,
      summary: 'lumen-embed-v2 returns 768-dimension vectors instead of 384, so stored indexes have to be rebuilt.' },
    { id: 'n4', kind: 'library', name: 'nbwidgets 6.x', replacement: 'nbwidgets 7.0',
      announced: '2026-12-14', retires: '2027-06-30', source: 'nbwidgets changelog', scanned: false,
      summary: 'nbwidgets 7 drops Python 3.9, so labs on the Python 3.9 image must move to 3.10 before the image is removed.' },
  ];

  // [title, owner, learnersPerMonth, lab titles]
  const courseRows = [
    ['Build a RAG chatbot with LangChain', 'Priya S.', 4200, ['Set up the project', 'Load and chunk your documents', 'Add memory to your chatbot', 'Embed and store chunks', 'Retrieve with a vector store', 'Answer questions with sources', 'Deploy the chatbot as an API']],
    ['Prompt engineering for developers', 'Marcus T.', 8700, ['Your first prompt', 'Zero-shot and few-shot prompts', 'Chain-of-thought prompting', 'Structured output with JSON', 'Reusable prompt templates', 'Reduce hallucinations', 'Build a prompt test suite']],
    ['Fine-tune a language model with LoRA', 'Aiko N.', 2100, ['Prepare an instruction dataset', 'Measure the base model', 'Train a LoRA adapter', 'Compare tuned and base outputs', 'Merge and export the adapter', 'Serve the tuned model', 'Evaluate on held-out data']],
    ['Generative AI for data analysts', 'Diego R.', 6400, ['Ask questions about a CSV', 'Generate SQL from plain English', 'Explain a chart in words', 'Clean messy text columns', 'Summarize survey responses', 'Search your past reports', 'Build a weekly digest']],
    ['Build AI agents with tool calling', 'Hannah K.', 5300, ['Call a single tool', 'Plan with ReAct', 'Give the agent a calculator', 'Search the web from an agent', 'Add a retrieval tool', 'Handle tool errors', 'Multi-step travel planner']],
    ['Vector databases in practice', 'Tomas V.', 3100, ['Run a local vector store', 'Insert and update vectors', 'Filter by metadata', 'Tune index settings', 'Hybrid keyword and vector search', 'Answer questions over the index', 'Back up and restore a collection']],
    ['Summarize documents with LLMs', 'Leila M.', 2700, ['Summarize a single article', 'Map-reduce over long reports', 'Summarize meeting transcripts', 'Search before you summarize', 'Control length and tone', 'Score summaries automatically', 'Batch-summarize a folder']],
    ['Evaluate and monitor LLM apps', 'Owen B.', 1500, ['Write your first eval', 'Use a model as a judge', 'Track cost and latency', 'Regression tests for prompts', 'Log traces from production', 'Detect drift in answers', 'Build an eval dashboard']],
    ['Semantic search from scratch', 'Sofia G.', 3800, ['What embeddings are', 'Embed a product catalog', 'Cosine similarity by hand', 'Store vectors for search', 'Rerank the top results', 'Search in many languages', 'Ship a search endpoint']],
    ['Classify text with foundation models', 'Ravi P.', 2400, ['Label support tickets', 'Few-shot sentiment', 'Route emails by intent', 'Extract entities to JSON', 'Measure accuracy', 'Handle unknown classes', 'Classify at scale']],
    ['Responsible AI: guardrails and safety', 'Grace W.', 1900, ['Spot harmful outputs', 'Filter personal data', 'Add an input guardrail', 'Red-team your chatbot', 'Ground answers in sources', 'Write a model card', 'Review flagged chats']],
    ['Code generation with LLMs', 'Jonas E.', 4600, ['Generate a function from a docstring', 'Write unit tests with a model', 'Explain legacy code', 'Translate Python to SQL', 'Fix failing tests', 'Review a pull request', 'Build a coding assistant']],
    ['Intro to Python for data science', 'Mei L.', 9000, []],
    ['Time series forecasting with Python', 'Kofi A.', 650, []],
  ];
  const courses = courseRows.map(([title, owner, learnersPerMonth], i) =>
    ({ id: 'c' + (i + 1), title, owner, initials: owner.replace(/[^A-Z]/g, ''), learnersPerMonth }));

  // When Radar drafted each fix, relative to RR.today. Picked by status so the timeline reads right.
  const DRAFTED = {
    running: ['3 min ago', '6 min ago'],
    ready: ['14 min ago', '2h ago', '41 min ago', '5h ago', 'yesterday', '1h ago', '3h ago'],
    review: ['2h ago', '27 min ago', 'yesterday', '4h ago'],
    merged: ['yesterday', '2 days ago', '3 days ago'],
  };

  // Code templates: [before, after, note, inRequirementsFile]. Review hits use the hard ones.
  const plans = {
    n1: {
      start: 1, prBase: 1287,
      courses: { c1: 6, c2: 7, c3: 3, c4: 5, c5: 5, c6: 2, c7: 4, c8: 3, c9: 2, c10: 4, c11: 3, c12: 3 },
      statuses: { merged: 9, ready: 31, review: 5, running: 2 },
      easy: [
        ['model_id = "lumen-13b-chat-v2"', 'model_id = "lumen-3-8b-instruct"', 'Model ID swap only; outputs still match the lab text.'],
        ['llm = LumenLLM(model_id="lumen-13b-chat-v2", params=params)', 'llm = LumenLLM(model_id="lumen-3-8b-instruct", params=params)', 'Model ID swap only.'],
        ['chat = ChatLumen(\n    model="lumen-13b-chat-v2",\n    max_new_tokens=512,\n)', 'chat = ChatLumen(\n    model="lumen-3-8b-instruct",\n    max_tokens=512,\n)', 'The new model takes max_tokens instead of max_new_tokens.'],
        ['params = {"decoding_method": "greedy", "max_new_tokens": 300}\nmodel = ModelInference(model_id="lumen-13b-chat-v2", params=params)', 'params = {"decoding_method": "greedy", "max_tokens": 300}\nmodel = ModelInference(model_id="lumen-3-8b-instruct", params=params)', 'Renamed the token limit parameter; decoding is unchanged.'],
        ['MODEL = "lumen-13b-chat-v2"  # used by every cell below', 'MODEL = "lumen-3-8b-instruct"  # used by every cell below', 'One constant drives the whole notebook.'],
        ['os.environ["LLM_MODEL_ID"] = "lumen-13b-chat-v2"', 'os.environ["LLM_MODEL_ID"] = "lumen-3-8b-instruct"', 'The lab helper module reads this variable.'],
        ['judge = LumenLLM(model_id="lumen-13b-chat-v2", temperature=0)', 'judge = LumenLLM(model_id="lumen-3-8b-instruct", temperature=0)', 'Judge model swap; scores within 2% of the old run.'],
        ['for model_id in ["lumen-13b-chat-v2", "orca-7b-base"]:\n    results[model_id] = run_eval(model_id)', 'for model_id in ["lumen-3-8b-instruct", "orca-7b-base"]:\n    results[model_id] = run_eval(model_id)', 'The comparison loop now uses the replacement model.'],
      ],
      hard: [
        ['prompt = f"<s>[INST] {question} [/INST]"\nllm = LumenLLM(model_id="lumen-13b-chat-v2")', 'prompt = f"<|user|>\\n{question}\\n<|assistant|>\\n"\nllm = LumenLLM(model_id="lumen-3-8b-instruct")', 'The new model needs a different prompt template, and the output in step 5 no longer matches the expected answer.'],
        ['splitter = TokenTextSplitter(chunk_size=6000, chunk_overlap=200)\nllm = LumenLLM(model_id="lumen-13b-chat-v2")', 'splitter = TokenTextSplitter(chunk_size=3000, chunk_overlap=200)\nllm = LumenLLM(model_id="lumen-3-8b-instruct")', 'The replacement has an 8k context window, so chunks were halved. The summary in step 4 now reads differently.'],
        ['answer = ask("lumen-13b-chat-v2", "What is the capital of France?")\nassert answer.strip() == "Paris"', 'answer = ask("lumen-3-8b-instruct", "What is the capital of France?")\nassert "Paris" in answer', 'The new model answers in a full sentence, so the exact-match check in cell 7 failed. The looser check needs the owner to agree.'],
        ['agent = create_agent(llm=LumenLLM(model_id="lumen-13b-chat-v2"),\n                     functions=tools)', 'agent = create_agent(llm=LumenLLM(model_id="lumen-3-8b-instruct"),\n                     tools=tools, tool_choice="auto")', 'The new model uses tools instead of functions. The agent took a different path in step 6, so the expected trace no longer matches.'],
        ['tokenizer = AutoTokenizer.from_pretrained("lumen/lumen-13b-chat-v2")\nprint(len(tokenizer(text).input_ids))', 'tokenizer = AutoTokenizer.from_pretrained("lumen/lumen-3-8b-instruct")\nprint(len(tokenizer(text).input_ids))', 'The new tokenizer counts 18% fewer tokens, so the cost table in step 3 and the lab text quoting 1,240 tokens are now wrong.'],
      ],
    },
    n2: {
      start: 3, prBase: 1201,
      courses: { c6: 6, c9: 5, c1: 4, c5: 3, c7: 3, c4: 2 },
      statuses: { merged: 4, ready: 16, review: 2, running: 1 },
      easy: [
        ['vecstore-client==1.8.2', 'vecstore-client==2.0.1', 'Pin bumped to 2.0.1.', true],
        ['client = vecstore.Client.connect("http://localhost:6333")', 'client = vecstore.Client.from_url("http://localhost:6333")', 'Client.connect() was removed in 2.0.'],
        ['client = Client.connect(host=VS_HOST, port=6333, api_key=VS_KEY)', 'client = Client.from_url(f"https://{VS_HOST}:6333", api_key=VS_KEY)', 'Host and port folded into one URL for from_url().'],
        ['%pip install -q "vecstore-client<2"', '%pip install -q "vecstore-client>=2.0,<3"', 'Install pin moved to the 2.x line.'],
        ['results = client.search(collection="docs", vector=q, top_k=5)', 'results = client.query(collection="docs", vector=q, limit=5)', 'search() is query() in 2.0, and top_k is now limit.'],
      ],
      hard: [
        ['hits = client.search(collection="docs", vector=q, top_k=5)\ntexts = [h.payload["text"] for h in hits]', 'hits = client.query(collection="docs", vector=q, limit=5)\ntexts = [h.metadata["text"] for h in hits]', '2.0 scores results differently. The ranked table in step 4 changed order, and the lab text describes the old order.'],
        ['store = Client.connect(path="data/index")  # prebuilt 1.x index', 'store = Client.from_url("file://data/index")  # prebuilt index', 'The saved index in data/ was built with 1.x and will not load in 2.0. The owner has to rebuild and re-upload it.'],
      ],
    },
    n3: {
      start: 2, prBase: 1341,
      courses: { c1: 3, c6: 3, c9: 3, c4: 2 },
      statuses: { merged: 2, ready: 7, review: 1, running: 1 },
      easy: [
        ['embeddings = LumenEmbeddings(model_id="lumen-embed-v1")', 'embeddings = LumenEmbeddings(model_id="lumen-embed-v2")', 'Model ID swap; the index is rebuilt in the same cell.'],
        ['EMBED_MODEL = "lumen-embed-v1"', 'EMBED_MODEL = "lumen-embed-v2"', 'One constant drives every embedding call.'],
        ['emb = Embeddings(model_id="lumen-embed-v1", truncate_input_tokens=512)', 'emb = Embeddings(model_id="lumen-embed-v2", truncate_input_tokens=512)', 'Model ID swap; similarity scores within 0.02 of the old run.'],
      ],
      hard: [
        ['EMBED_DIM = 384  # lumen-embed-v1\nindex = build_index(dim=EMBED_DIM, model="lumen-embed-v1")', 'EMBED_DIM = 768  # lumen-embed-v2\nindex = build_index(dim=EMBED_DIM, model="lumen-embed-v2")', 'v2 returns 768-dimension vectors, so the prebuilt index in data/ must be rebuilt before step 3 runs.'],
      ],
    },
  };

  const STOP = new Set('a an and the to your you with of in for from by on are as'.split(' '));
  let seed = 11;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const hits = [];

  for (const [noticeId, p] of Object.entries(plans)) {
    const statuses = Object.entries(p.statuses).flatMap(([s, n]) => Array(n).fill(s));
    for (let i = statuses.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [statuses[i], statuses[j]] = [statuses[j], statuses[i]];
    }
    let x = 0, easy = 0, hard = 0, pr = p.prBase;
    for (const [courseId, k] of Object.entries(p.courses)) {
      const labs = courseRows[courseId.slice(1) - 1][3];
      for (let j = 0; j < k; j++) {
        const i = hits.length, n = (p.start + j) % labs.length, status = statuses[x++];
        const [before, after, note, req] = status === 'review' ? p.hard[hard++ % p.hard.length] : p.easy[easy++ % p.easy.length];
        const words = labs[n].toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(w => !STOP.has(w)).slice(0, 3);
        const dir = `labs/${String(n + 1).padStart(2, '0')}-${words.slice(0, 2).join('-')}`;
        hits.push({
          id: 'h' + (i + 1), noticeId, courseId,
          lab: `Lab ${n + 1}: ${labs[n]}`,
          file: req ? dir + '/requirements.txt' : `${dir}/${words.join('_')}.ipynb`,
          line: req ? 2 + i % 7 : 8 + (i * 37) % 150,
          before, after, status,
          pr: status === 'running' ? null : pr++,
          runSeconds: status === 'running' ? null : 48 + (i * 53) % 190,
          note: status === 'running' ? 'Patch drafted; running the lab end to end now.' : note,
          drafted: DRAFTED[status][i % DRAFTED[status].length],
        });
      }
    }
  }

  window.RR = {
    today: '2026-12-15',
    state: { noticeId: 'n1', hitId: null },
    // Re-render when already on the view (hashchange would not fire).
    go(view) {
      if (location.hash === '#' + view) dispatchEvent(new Event('hashchange'));
      else location.hash = view;
    },
    notices, courses, hits,
  };
}
