// All content data for the portfolio
// Centralized so editing copy doesn't require touching component files

import { assetPath } from "./site";

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  link: string;
  category: string;
  demoUrl?: string;
}

export interface CaseStudy {
  slug: string; // matches Project.id
  title: string;
  tagline: string;
  kind?: string; // short type label shown beside the "Case Study" eyebrow
  video?: { provider: "youtube" | "loom"; id: string };
  github: string;
  demoUrl?: string;
  overview: string;
  highlights: { value: string; label: string }[];
  sections: { heading: string; body: string[] }[];
  architecture?: {
    agent: string;
    agentNote?: string;
    stages: { name: string; detail: string }[];
    note?: string;
  };
  stack: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  dates: string;
  location: string;
  achievements: string[];
}

export interface WritingLink {
  title: string;
  url: string;
  excerpt?: string;
  featured?: boolean;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export const projects: Project[] = [
  {
    id: "pallet",
    name: "Pallet",
    tagline: "Forecasts demand and plans inventory, with an AI agent that runs the numbers",
    description:
      "A retail demand and inventory system on the M5 Walmart dataset (~21M daily sales rows). A LightGBM model forecasts how much each product will sell, a set of inventory rules turns that into when and how much to reorder, and a day-by-day simulation tests how those rules would have performed. On top sits an AI agent that does the work with you: it runs the forecasts, tries what-if scenarios, compares options, and pulls real figures from the sales data, and it checks every number it reports against an actual calculation, so it never makes figures up.",
    tags: ["AI Agents", "LangGraph", "LightGBM", "Time series forecasting", "Gemini", "FastAPI", "DuckDB", "MLflow", "Langfuse", "Next.js"],
    link: "https://github.com/MelakuAlehegn/inventory-copilot",
    category: "AI / Agentic · ML · Full Stack",
  },
  {
    id: "project-chimera",
    name: "Chimera",
    tagline: "Autonomous AI influencer agent in Java 21",
    description:
      "Manager / Worker / Judge agent architecture with LLM-backed reasoning (Gemini), event-sourced memory in PostgreSQL, a custom Model Context Protocol client, and autonomous Bluesky publishing. End-to-end production-grade agentic AI architecture, built from scratch.",
    tags: ["Java 21", "Gemini", "PostgreSQL", "MCP", "LLM", "AI Agents", "Multi-Agent Systems"],
    link: "https://github.com/MelakuAlehegn/project-chimera",
    category: "AI / Agentic",
  },
  {
    id: "verba",
    name: "Verba",
    tagline: "Full-stack RAG application for document Q&A",
    description:
      "Multi-tenant Retrieval-Augmented Generation app, built backend-first. Documents are parsed, chunked, and embedded into the Qdrant vector store by an async Celery worker; questions are answered only from a user's own files, refusing to guess below a relevance threshold, with citations linking back to the exact source passages. Answers stream token-by-token over Server-Sent Events. Strict route → service → crud layering on FastAPI, with Postgres as the source of truth and the vector store as a rebuildable index.",
    tags: ["FastAPI", "Qdrant", "RAG", "Celery", "React"],
    link: "https://github.com/MelakuAlehegn/verba",
    category: "Full Stack · AI / Agentic",
  },
  {
    id: "data-warehouse",
    name: "Data Warehouse",
    tagline: "Builds an analytics warehouse from pNEUMA drone telemetry",
    description:
      "The pNEUMA dataset captures roughly half a million vehicle trajectories from drone swarms over downtown Athens, stored as irregular-width CSV that breaks vanilla pandas. This project lands the data in Postgres via Airflow, transforms it into a star schema with dbt, and exposes the result as Metabase dashboards, all dockerised, with Cosmos rendering each dbt model as its own Airflow task and Elementary tracking run history. Tests gate downstream models, so a failing assertion stops the pipeline before bad data reaches the dashboards.",
    tags: ["Airflow", "dbt", "PostgreSQL", "Docker", "Metabase"],
    link: "https://github.com/MelakuAlehegn/pneuma-data-warehouse",
    category: "Data Engineering",
  },
  {
    id: "nl-to-sql",
    name: "Natural Language to SQL",
    tagline: "LLM-based tool for querying databases",
    description:
      "Translates natural-language questions into safe, read-only SQL with Gemini, executes them live against PostgreSQL, and returns results, a plain-English explanation, and an auto-inferred chart. A self-correcting loop feeds execution errors back to the model to repair its own queries, and defense-in-depth (keyword screening, EXPLAIN pre-flight, a least-privilege read-only role) keeps generation safe. Backed by an execution-accuracy eval harness, a pytest suite, and GitHub Actions CI.",
    tags: ["FastAPI", "Gemini", "PostgreSQL", "Next.js", "Docker"],
    link: "https://github.com/MelakuAlehegn/natural-language-to-sql",
    category: "Full Stack · AI / Agentic",
  },
  {
    id: "telecom-analysis",
    name: "Telecom User Analysis",
    tagline: "Engagement & growth analytics for a telecom",
    description:
      "Data analysis and dashboard project evaluating business growth opportunities in the telecommunications industry. Focuses on user engagement and satisfaction, with end-to-end exploratory analysis through to interactive visualization.",
    tags: ["Python", "Pandas", "Streamlit", "Analytics"],
    link: "https://github.com/MelakuAlehegn/TelecomUserAnalysis",
    category: "Data Science",
  },
];

export const caseStudies: Record<string, CaseStudy> = {
  pallet: {
    slug: "pallet",
    title: "Pallet",
    tagline: "Forecasts demand and plans inventory, with an AI agent that runs the numbers",
    video: { provider: "youtube", id: "0vwCXfhoAFs" },
    github: "https://github.com/MelakuAlehegn/inventory-copilot",
    demoUrl: "https://www.youtube.com/watch?v=0vwCXfhoAFs",
    overview:
      "Pallet helps a retail planner answer a hard daily question: how much of each product to stock. It is built on the M5 Walmart dataset, about 21 million daily sales rows. A machine-learning model forecasts how much each product will sell, a set of inventory rules turns that forecast into concrete numbers (when to reorder, how much buffer to hold, how much to order), and a day-by-day simulation shows how those numbers would have played out. On top sits an AI agent that does the work with you: it runs the forecast, tries what-if scenarios, compares the options side by side, and checks every number it reports against a real calculation before you see it.",
    highlights: [
      { value: "+19.6%", label: "more accurate demand forecasts than the standard baseline" },
      { value: "93.2%", label: "of demand met from stock, up from 92.3%" },
      { value: "-12.4%", label: "lower cost from lost sales than the standard policy" },
      { value: "~21M", label: "daily sales rows analyzed" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "Stores lose money in two opposite ways. Order too much and cash sits frozen in stock that lingers on the shelf. Order too little and products run out, so customers leave and the sale is gone for good.",
          "Finding the right amount for every product is hard. You first need a good guess of future demand, then rules for how much stock to keep on hand, and a way to test those rules before betting real money on them. Pallet ties that whole chain together so the decision is easier and safer to make.",
        ],
      },
      {
        heading: "The approach",
        body: [
          "Pallet works in three steps. First, a LightGBM model, trained on years of daily sales together with prices and calendar events like holidays and promotions, forecasts future demand. It predicts a range rather than a single number, so we see both the likely demand and the busy-day highs worth preparing for.",
          "Second, that forecast feeds a set of inventory rules that calculate the three numbers a planner actually acts on: the reorder point (the stock level that triggers a new order), the safety stock (a buffer for demand that runs higher than expected), and the order-up-to level (how far to top stock back up).",
          "Third, a simulation replays those rules day by day against real history to show how they would have performed on service and cost. The same inputs always produce the same numbers, so the output is something a planner can check and trust rather than a black box.",
        ],
      },
      {
        heading: "The AI agent",
        body: [
          "The forecasting and inventory math is powerful but not easy to drive by hand. The agent makes it usable: you ask a question in plain English and it does the work. It runs the forecast, changes an assumption and re-runs a what-if, compares two stocking policies side by side, and pulls real figures straight from the sales data to back up an answer. It is a hands-on assistant that executes and compares, not just one that talks.",
          "It also has a strict rule that makes it safe to rely on. Before any answer reaches you, every number in it is matched against the actual calculation that produced it. If a figure was not computed by a real tool, the answer is thrown out, so the agent cannot invent numbers. For questions about past sales it uses a look-only connection to the data that can read but never change anything.",
        ],
      },
      {
        heading: "Results",
        body: [
          "The forecast is 19.6% more accurate than the standard baseline most teams start from. Feeding that better forecast into the inventory rules lifts the share of demand met from stock to 93.2% (from 92.3%) while cutting the cost of lost sales by 12.4%.",
          "And because every number the agent reports is tied back to a real calculation, the explanations you read are backed by the same math that drives the decisions.",
        ],
      },
      {
        heading: "Engineering",
        body: [
          "The backend is FastAPI with async Postgres for app state and DuckDB over Parquet for fast analytical queries. The frontend is Next.js. MLflow tracks every training run and keeps the trained forecasting model in a registry, and Langfuse records each agent run so its steps can be inspected.",
          "The whole system is Dockerized and gated by CI that runs the test suite plus ruff and strict mypy, so the code stays clean as it grows.",
        ],
      },
    ],
    architecture: {
      agent: "AI agent",
      agentNote:
        "Takes a plain-English question, runs the right steps, compares the options, and verifies the numbers.",
      stages: [
        { name: "Data", detail: "Daily sales, prices, and calendar events" },
        { name: "Forecast", detail: "LightGBM predicts a range of demand" },
        { name: "Inventory rules", detail: "Reorder point, safety stock, order-up-to level" },
        { name: "Simulation", detail: "Replays the rules to measure service level and cost" },
      ],
      note: "verifies every number in an answer against the calculation that produced it, before you see it.",
    },
    stack: [
      "LangGraph",
      "Gemini",
      "LightGBM",
      "Polars",
      "DuckDB",
      "FastAPI",
      "Postgres",
      "MLflow",
      "Langfuse",
      "Next.js",
      "Docker",
    ],
  },
  verba: {
    slug: "verba",
    title: "Verba",
    tagline: "Chat with your own documents, with answers grounded in the source",
    kind: "Multi-tenant RAG system",
    video: { provider: "loom", id: "535736e09c8d43a2b4c26bc06de13152" },
    github: "https://github.com/MelakuAlehegn/verba",
    overview:
      "Verba lets you upload your own documents and ask questions about them in plain language. It reads and indexes your files, then answers only from what they actually say, streaming the response as it writes and citing the exact passages it used. If the answer is not in your documents, it says so instead of guessing. It is multi-tenant and self-hostable, so each person only ever sees their own files, and you can run the whole thing on your own infrastructure.",
    highlights: [
      { value: "Cited", label: "every answer links back to the exact source passage" },
      { value: "Grounded", label: "answers come only from your files, with an honest \"I don't know\"" },
      { value: "Hybrid", label: "meaning-based and keyword search combined for retrieval" },
      { value: "Streamed", label: "answers arrive token by token as they are written" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "A general chatbot is confidently wrong about your own documents. It has never read your contract, your policy manual, or your research notes, so when you ask about them it either guesses from general knowledge or invents an answer that sounds right. For anything you actually need to rely on, that is worse than no answer at all.",
          "What you want instead is an assistant that reads your files, answers only from what they say, shows you where each answer came from, and admits when the answer simply is not there.",
        ],
      },
      {
        heading: "How it works",
        body: [
          "When you upload a file, Verba parses it, splits it into passages, and turns each passage into a vector (a numeric fingerprint of its meaning) stored in a search index. This happens on a background worker, so a large upload never freezes the app while it processes.",
          "When you ask a question, Verba finds the passages most relevant to it, hands only those passages to the language model, and instructs the model to answer strictly from them and to cite each one it uses. Your original files stay the source of truth in the database; the search index is just a fast, rebuildable copy.",
        ],
      },
      {
        heading: "Getting retrieval right",
        body: [
          "The quality of a RAG answer is decided almost entirely by which passages it retrieves, so most of the work went there. Verba runs two searches for every question and merges them: a meaning-based vector search that catches paraphrased ideas, and a keyword search that nails exact terms like a product code or a clause number. Merging them (with a technique called reciprocal rank fusion) means a passage that ranks well in either search rises to the top, so neither fuzzy nor exact questions fall through.",
          "Two more steps sharpen the results. Follow-up questions like \"summarise that\" are first rewritten into a standalone question using the recent conversation, so the search has something meaningful to match. And the top passages are re-ranked to remove near-duplicates, so the answer draws on several distinct parts of your documents rather than three copies of the same paragraph.",
        ],
      },
      {
        heading: "Grounding and trust",
        body: [
          "The model is given strict instructions: use only the supplied passages, never outside knowledge, cite each source actually used, and refuse anything the passages do not cover. A relevance threshold backs this up, so an off-topic question returns an honest \"I couldn't find that in your documents\" rather than a plausible-sounding guess.",
          "Because every claim is tied to a cited passage you can open and read, you are never asked to simply trust the model. To keep the retrieval honest as the system changes, there is an evaluation harness that scores retrieval quality (how often the right document is found, how high it ranks, and how varied the results are) across the plain, re-ranked, and hybrid strategies.",
        ],
      },
      {
        heading: "Engineering",
        body: [
          "The backend is FastAPI in a strict route -> service -> crud -> model layering, with Postgres as the source of truth and Qdrant as the vector index. Document ingestion runs asynchronously on a Celery worker backed by Redis, raw files live in S3-compatible object storage, and Google Gemini provides both the embeddings and the generation. Answers stream to the browser over Server-Sent Events.",
          "Multi-tenancy is enforced on every query so no user can ever reach another's files, with a dedicated isolation test guarding it. The frontend is a React and TypeScript single-page app, the whole stack runs locally with one Docker Compose command, and CI runs linting and tests on every change.",
        ],
      },
    ],
    architecture: {
      agent: "Ask a question",
      agentNote:
        "A follow-up is first rewritten into a standalone question, then answered only from the passages retrieved below.",
      stages: [
        { name: "Ingest", detail: "Parse, chunk, and embed uploaded files on a background worker" },
        { name: "Retrieve", detail: "Hybrid vector + keyword search, fused and de-duplicated" },
        { name: "Generate", detail: "Answer strictly from the retrieved passages" },
        { name: "Cite", detail: "Stream the answer with links to each source passage" },
      ],
      note: "constrains the model to the retrieved passages and refuses when the answer is not in your documents.",
    },
    stack: [
      "FastAPI",
      "Postgres",
      "Qdrant",
      "Celery",
      "Redis",
      "Gemini",
      "RAG",
      "React",
      "TypeScript",
      "Docker",
    ],
  },
  "project-chimera": {
    slug: "project-chimera",
    title: "Chimera",
    tagline: "An autonomous AI influencer that writes, critiques, and publishes on its own, and knows when to stop",
    kind: "Autonomous multi-agent system (Java 21)",
    github: "https://github.com/MelakuAlehegn/project-chimera",
    overview:
      "Chimera is an autonomous agent that runs a social account end to end: it picks a trending topic, writes a short script and caption, critiques its own draft against safety and brand rules, rewrites until the draft passes or is rejected, and publishes the result to Bluesky, all without a human in the loop. It started as a 30-page enterprise specification for an autonomous AI influencer, which I rebuilt as a working, smaller-scale system: one agent, one account, one LLM provider. The interesting part was never the posting. It was building the parts that make it an agent rather than a single LLM call: separated roles, a feedback loop, a memory it actually uses, and plain code for the decisions that should not be left to a model.",
    highlights: [
      { value: "~12s", label: "end-to-end autonomous cycle: trend to written to judged to published" },
      { value: "3 roles", label: "Manager, Worker, and Judge, with deliberately separated knowledge" },
      { value: "~150 LOC", label: "Model Context Protocol client written from scratch, no SDK" },
      { value: "0 migrations", label: "event-sourced JSONB store absorbed three result-shape changes" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "A single call to a language model can write a social post. But it cannot decide whether the post is safe, notice that it just repeated last week's topic, stop itself when something looks wrong, or remember what it did yesterday. The moment you want a system that runs on its own and can be trusted to keep running, the hard parts are everything around the model, not the model itself.",
          "Chimera is where I worked those parts out in the open. The goal was not to post to Bluesky; that is a few lines of HTTP. The goal was to build the structure that turns a clever text generator into an agent you can leave running: roles that check each other, a loop that revises, a memory that informs the next decision, and code (not the model) in charge of the choices that must not go wrong.",
        ],
      },
      {
        heading: "Three roles that check each other",
        body: [
          "The work is split across three agents with deliberately separated knowledge. The Worker is the creative one: it picks a trending topic and writes the script and caption. The Judge is the critic: it evaluates a draft for safety, brand fit, and factual problems, and returns one of three verdicts, APPROVE, REVISE, or REJECT, along with a safety score and the specific issues it found. The Manager is the coordinator: it starts each cycle, acts on the Judge's verdict, decides whether to publish, and decides when to stop.",
          "The separation is the point. The Worker does not know how it will be judged, so it cannot quietly write to the test. The Judge does not know the goal, so it cannot talk itself into approving borderline content on the grounds that it is 'what we're trying to do.' Two narrow roles that cannot see each other's incentives catch more than one model asked to both create and police its own work.",
        ],
      },
      {
        heading: "The revision loop",
        body: [
          "After the Worker produces a draft, the Manager runs the Judge. While the verdict is REVISE and the draft is still under a fixed revision limit, the Manager sends it back to the Worker to rewrite, with the Judge's specific issues attached, then judges it again. With the limit set to two revisions, a single published post can cost up to six model calls, and that is by design: the budget buys self-correction.",
          "In one run the Judge flagged an unverified health claim about cortisol, and the Worker rewrote the line with hedged, defensible language before it was approved. Nothing external intervened. That loop, output being checked and sent back until it is good enough or explicitly rejected, is what made the system feel like an agent rather than a request-and-response pipeline.",
        ],
      },
      {
        heading: "A memory that answers the agent's questions",
        body: [
          "Chimera's memory is event-sourced in PostgreSQL. Every Manager cycle is written as one immutable row in a run_history table: a run id, a timestamp, and the goal and result stored as JSONB. Nothing is updated in place; the history is the source of truth. The schema is built around the questions the agent actually asks, not around tidy normalized tables, so there are expression indexes for the three lookups it makes often: by category, by content id, and by most recent run.",
          "That memory earns its place by serving three concrete needs: novelty (don't pick a trend we just used), idempotency (don't double-post the same content if a step is retried), and budget (a daily cap policy that reads how much has already been done today). Storing the result as JSONB also meant the shape of the pipeline result could change three times over the project without a single database migration, which kept the schema out of the way while the design was still moving.",
        ],
      },
      {
        heading: "Knowing when not to use an LLM",
        body: [
          "Not every decision belongs to the model. The Manager makes three decisions each cycle, budget approval, trend selection, and the publish decision, and each one sits behind a small policy interface, so a rule-based version and an LLM-backed version are interchangeable. Trend selection, for example, has three implementations: a naive baseline, a memory-aware one that filters out previously used trends in plain code, and an LLM-backed one. Swapping between them is a one-line constructor change.",
          "The Judge's output parser is strict on purpose. Malformed or unparseable output throws an error instead of silently defaulting to approval, because for a system that publishes on its own, 'I don't know' has to mean 'stop,' never 'proceed.' Rule-based and model-backed logic coexist behind the same interfaces, and the code keeps authority over the decisions that are too important to guess.",
        ],
      },
      {
        heading: "Building the MCP client by hand",
        body: [
          "The agent saves a markdown draft of every cycle, including the chosen trend and the Judge's verdict, to a drafts folder through a tool server, and it talks to that server over the Model Context Protocol. Rather than pull in the Java MCP SDK, I wrote the client from scratch, about 150 lines, specifically to see the protocol on the wire and understand it rather than treat it as magic.",
          "It speaks JSON-RPC 2.0 over stdio, one JSON message per line, and covers the full exchange: the handshake, listing the available tools, and calling them. Responses are matched back to their requests by id on a shared output stream, and notifications are ignored. It is small, but writing it meant the protocol holds no surprises, which is exactly the understanding you want before relying on it.",
        ],
      },
      {
        heading: "Results and scope",
        body: [
          "A representative end-to-end run completes in about twelve seconds: four model calls, one HTTP post to Bluesky, one record written to Postgres, and one markdown draft saved. Bluesky itself is reached through direct HTTP rather than MCP, since a single well-understood integration did not need the extra layer.",
          "I was deliberate about what to leave out. The original spec called for a Weaviate vector store; I used Postgres JSONB instead because the agent's queries are structured, not semantic. Per-agent persona files and human-in-the-loop approval were deferred, though the architecture leaves a clean seam for approval through the verdict policy. The lesson that carried over to everything since: a feedback loop between checked roles, plus plain code for the decisions that must not go wrong, is what separates an LLM call from an agent.",
        ],
      },
    ],
    architecture: {
      agent: "Manager",
      agentNote:
        "Starts each cycle, acts on the Judge's verdict, and decides whether to publish or stop.",
      stages: [
        { name: "Trend", detail: "The Worker picks a trending topic and writes a script and caption" },
        { name: "Judge", detail: "Scores it for safety and brand fit: APPROVE, REVISE, or REJECT" },
        { name: "Revise", detail: "On REVISE, the Worker rewrites with the issues attached, up to a fixed limit" },
        { name: "Publish", detail: "On APPROVE, posts to Bluesky and records the run in memory" },
      ],
      note: "the Worker never learns how it will be judged and the Judge never learns the goal, so neither can game the other.",
    },
    stack: [
      "Java 21",
      "Gemini",
      "PostgreSQL",
      "JSONB",
      "Model Context Protocol",
      "JSON-RPC 2.0",
      "Bluesky API",
    ],
  },
};

export const projectCategories = [
  "All",
  "AI / Agentic",
  "ML",
  "Data Engineering",
  "Data Science",
  "Full Stack",
];

export const experience: Experience[] = [
  {
    id: "internova",
    company: "Internova Travel Group",
    role: "Snowflake Architect",
    dates: "Oct 2026 - Present",
    location: "Addis Ababa, Ethiopia",
    achievements: [
      "Architecting Snowflake workloads and data pipelines end to end, from ingestion and transformation to secure data sharing, while managing users, roles, and access control, and building the tasks, stored procedures, and infrastructure-as-code deployments that run the platform.",
    ],
  },
  {
    id: "wickedanalytics",
    company: "WickedAnalytics",
    role: "Data/ML Engineer (Snowflake)",
    dates: "Jan 2026 - Present",
    location: "Remote",
    achievements: [
      "Built a Snowflake-based ML forecasting pipeline producing weekly demand forecasts per client, raising forecast accuracy from 81% to 88.6%.",
      "Replaced an Excel-driven demand-planning process with an automated Snowflake data layer and an internal web tool that puts forecast, supply, and inventory data in front of planners directly.",
      "Built and refactored dbt models across 11 client deployments, adding incremental deduplication with natural-key merges and fixing data grain for vendors with one-to-many product hierarchies.",
      "Built and maintained Airflow pipelines loading supplier data into Snowflake through Azure Blob staging, pandas transformations, and templated COPY INTO loads.",
    ],
  },
  {
    id: "arifpay",
    company: "Arifpay",
    role: "Data Scientist / Data Engineer",
    dates: "Jan 2025 - May 2026",
    location: "Addis Ababa, Ethiopia",
    achievements: [
      "Built and deployed fraud-detection models on high-volume, severely imbalanced payment data, with behavioral and temporal feature pipelines that contributed to a 15% reduction in fraud incidents.",
      "Developed a merchant credit-scoring service in FastAPI, improving lending decision accuracy by ~40%.",
      "Built the pipelines behind the models: continuous-learning workflows with MLflow and Celery, and Airflow DAGs orchestrating data and training jobs.",
      "Built RAG systems over internal documents to support analytics and decision-making.",
      "Designed Metabase dashboards tracking executive KPIs: revenue, churn, acquisition, and efficiency.",
    ],
  },
  {
    id: "nedamco",
    company: "Nedamco Africa",
    role: "Cloud Consultant",
    dates: "Dec 2023 - Mar 2024",
    location: "Addis Ababa, Ethiopia (Remote)",
    achievements: [
      "Cloud architecture consulting on AWS for client deployments.",
      "Python tooling for cloud automation and infrastructure scripting.",
      "Worked across the data ingestion and processing layers for client workloads.",
    ],
  },
  {
    id: "openstack",
    company: "OpenStack",
    role: "Software Developer Intern",
    dates: "Dec 2023 - Mar 2024",
    location: "Remote (Outreachy program)",
    achievements: [
      "Enhanced the UI of OpenStack Manila, implementing a streamlined Django-based workflow for share network creation.",
      "Achieved 90% unit test coverage on the manila-ui project.",
      "Introduced pre-commit and tox configurations to standardize development.",
      "Worked directly with OpenStack core reviewers to merge patches within release cycles.",
    ],
  },
  {
    id: "mmcy-tech",
    company: "MMCY Tech",
    role: "Full Stack Developer Intern",
    dates: "Jul 2023 - Jan 2024",
    location: "Addis Ababa, Ethiopia",
    achievements: [
      "Built a full-stack Applicant Tracking System with Vue.js, Express.js, and Tailwind CSS, including schema design and API endpoints.",
      "Implemented core features: authentication, candidate listings, job listings, admin dashboard.",
    ],
  },
];

export const featuredPosts: WritingLink[] = [
  {
    title: "From Spec to System: Building a Real AI Agent Architecture",
    url: "https://medium.com/@melakualehegn34/from-spec-to-system-building-a-real-ai-agent-architecture-c3d6ca4f630f",
    excerpt:
      "A deep dive into the production architecture of agentic AI -- memory, role separation, the revision loop, LLM-as-Judge, and writing a Model Context Protocol client from scratch.",
    featured: true,
  },
  {
    title: "Building a Robust Data Warehouse for Complex Vehicle Trajectory Data",
    url: "https://medium.com/@melakualehegn34/building-a-robust-data-warehouse-for-complex-vehicle-trajectory-data",
    excerpt:
      "A technical deep dive into building a production-grade data warehouse for high-volume vehicle trajectory data using Postgres, Airflow, dbt, Cosmos, and Elementary.",
    featured: true,
  },
];

export const writingLinks: WritingLink[] = [
  {
    title: "All posts on Medium",
    url: "https://medium.com/@melakualehegn34",
  },
  // {
  //   title: "All posts on Hashnode",
  //   url: "https://hashnode.com/@Melaku",
  // },
];

export const contact = {
  email: "melakualehegn34@gmail.com",
  linkedin: "https://linkedin.com/in/melakualehegn",
  github: "https://github.com/MelakuAlehegn",
  portfolioRepo: "https://github.com/MelakuAlehegn/portfolio",
  medium: "https://medium.com/@melakualehegn34",
  // hashnode: "https://hashnode.com/@Melaku",
  location: "Addis Ababa, Ethiopia",
};

export const resume = {
  href: assetPath("/resumeMelakuAlehegn.pdf"),
  downloadName: "resumeMelakuAlehegn.pdf",
};

export const heroNowTopics = [
  "agent memory · tool routing · loops that know when to stop",
  "RAG · embeddings · answers tied to real sources",
  "feature pipelines · model registries · retraining in production",
  "Airflow · dbt · warehouses that stay honest at scale",
  "fraud signals · drift checks · ML when the data fights back",
  "MCP · LLM judges · systems you can reason about",
  "FastAPI · batch + online inference · APIs models can live behind",
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Blog", href: "#writing" },
  { label: "Contact", href: "#contact" },
];

export const skills = {
  Languages: ["Python", "SQL", "Java", "TypeScript", "Bash"],
  "Data & ML": [
    "Airflow",
    "dbt",
    "Snowflake",
    "MLflow",
    "Celery",
    "Pandas",
    "Polars",
    "scikit-learn",
    "LightGBM",
    "TensorFlow",
    "Time series forecasting",
    "DuckDB",
    "Cosmos",
  ],
  "Backend & Databases": [
    "FastAPI",
    "Flask",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "SQLAlchemy + Alembic",
    "Docker",
  ],
  "LLMs & AI": ["Gemini", "Claude", "LangChain", "LangGraph", "Langfuse", "ChromaDB", "Qdrant", "MCP", "RAG"],
  "Cloud & BI": [
    "AWS",
    "Azure",
    "Azure Blob Storage",
    "GCP",
    "Metabase",
    "PowerBI",
    "Redash",
  ],
};

// Certifications data
export const certifications: Certification[] = [
  {
    name: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    date: "Mar 2024",
    url: "https://learn.microsoft.com/en-us/users/melakualehegn-1927/credentials/3dacc35787d2d42d",
  },
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "Feb 2024",
    url: "https://www.credly.com/badges/e332b405-1b9c-4f74-a874-7a073ec708fe",
  },
  {
    name: "Data Engineering, ML & Generative AI",
    issuer: "10 Academy",
    date: "Apr 2024 - Sep 2024",
  },
  {
    name: "Software Engineering",
    issuer: "Holberton School",
    date: "Feb 2021 - Mar 2022",
    url: "https://drive.google.com/file/d/1SB7EekgTGeuDmyxsr5fOHdTwNylTx4wD/view",
  },
];
