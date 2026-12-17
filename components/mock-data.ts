import { ChatSession, SemesterNumber, SuggestionChip } from "./types";

export const SEMESTER_STORAGE_KEY = "campus-intelligence-semester";

export const SUGGESTION_CHIPS: SuggestionChip[] = [
  {
    id: "important-questions",
    label: "Important questions",
    buildPrompt: (sem) => `Important questions for Semester ${sem} exams`,
  },
  {
    id: "explain-topic",
    label: "Explain a topic",
    buildPrompt: (sem) => `Explain a key topic from Semester ${sem} in simple terms`,
  },
  {
    id: "most-repeated-pyqs",
    label: "Most repeated PYQs",
    buildPrompt: (sem) => `Most repeated PYQs for Semester ${sem}`,
  },
  {
    id: "topics-by-unit",
    label: "Topics by unit",
    buildPrompt: (sem) => `Break down the syllabus topics by unit for Semester ${sem}`,
  },
];

const SEMESTER_SUBJECTS: Record<SemesterNumber, string[]> = {
  1: ["Calculus & Linear Algebra", "Engineering Physics", "Programming for Problem Solving (C)"],
  2: ["Transforms & Boundary Value Problems", "Semiconductor Physics", "Object Oriented Design & Programming"],
  3: ["Data Structures & Algorithms", "Computer Organization & Architecture", "Discrete Mathematics"],
  4: ["Operating Systems", "Database Management Systems", "Design & Analysis of Algorithms"],
  5: ["Computer Networks", "Software Engineering", "Formal Language & Automata"],
  6: ["Compiler Design", "Artificial Intelligence", "Machine Learning"],
  7: ["Cloud Computing", "Information Security", "Distributed Systems"],
  8: ["Major Project & Viva", "Ethics & IPR", "Cloud Architecture Electives"],
};

export const INITIAL_RECENT_CHATS: ChatSession[] = [
  {
    id: "chat-dsa-trees",
    title: "DSA Unit 3 — AVL & Graph PYQs",
    semester: 3,
    updatedAt: "2h ago",
    messages: [
      {
        id: "m-dsa-1",
        role: "user",
        content: "Most repeated PYQs for DSA Unit 3 (Trees & Graphs)?",
        phase: "complete",
      },
      {
        id: "m-dsa-2",
        role: "assistant",
        phase: "complete",
        content: `### Unit 3 — High-Frequency SRM PYQs (DSA)

**16-Mark Long Answer Questions**
- Construct an **AVL Tree** step by step for a given key sequence and show LL, RR, LR, RL rotations. *(Asked in 4 of the last 5 End-Sem papers)*
- Trace **Dijkstra's Shortest Path** and **Prim's / Kruskal's MST** on a weighted undirected graph with adjacency matrix representation.
- Explain **B-Tree** insertion and deletion of order 5 with a worked example.

**8-Mark Short Questions**
- Difference between **BFS** and **DFS** traversal with queue/stack trace and time complexity $O(V + E)$.
- Expression tree construction from postfix expression and recursive traversals.

**2-Mark Quick Definitions**
- Balance factor of an AVL node, degree of a graph, and topological sort condition (DAG).`,
      },
    ],
  },
  {
    id: "chat-os-deadlocks",
    title: "OS Deadlocks & Banker's Algorithm",
    semester: 4,
    updatedAt: "Yesterday",
    messages: [
      {
        id: "m-os-1",
        role: "user",
        content: "Explain Banker's Algorithm and deadlock conditions for CT-2.",
        phase: "complete",
      },
      {
        id: "m-os-2",
        role: "assistant",
        phase: "complete",
        content: `### Deadlocks & Banker's Algorithm (Operating Systems)

**Four Necessary Conditions (Coffman)**
1. **Mutual Exclusion** — At least one resource must be held in a non-shareable mode.
2. **Hold and Wait** — A process holds at least one resource while waiting to acquire additional ones.
3. **No Preemption** — Resources cannot be forcibly taken from a process.
4. **Circular Wait** — A closed chain of processes exists, each waiting for a resource held by the next.

**Banker's Algorithm Steps (Exam Format)**
- Compute \`Need[i][j] = Max[i][j] - Allocation[i][j]\`.
- Initialize \`Work = Available\` and \`Finish[i] = false\`.
- Find an unfinished process \`Pi\` where \`Need[i] <= Work\`.
- If found, set \`Work = Work + Allocation[i]\` and \`Finish[i] = true\`.
- Repeat until all \`Finish[i]\` are \`true\` (Safe State) or no such process exists (Unsafe).`,
      },
    ],
  },
  {
    id: "chat-dbms-norm",
    title: "DBMS Normalization 1NF to BCNF",
    semester: 4,
    updatedAt: "3d ago",
    messages: [
      {
        id: "m-dbms-1",
        role: "user",
        content: "Quick revision notes for 1NF, 2NF, 3NF and BCNF.",
        phase: "complete",
      },
      {
        id: "m-dbms-2",
        role: "assistant",
        phase: "complete",
        content: `### Normalization Cheat Sheet (DBMS Unit 3)

- **1NF (First Normal Form):** Atomic attribute values only; no repeating groups or multi-valued attributes.
- **2NF (Second Normal Form):** Already in 1NF + **no partial dependency** (every non-prime attribute must depend on the full candidate key).
- **3NF (Third Normal Form):** Already in 2NF + **no transitive dependency** (for \`X -> Y\`, either \`X\` is a superkey or \`Y\` is a prime attribute).
- **BCNF (Boyce-Codd NF):** Strictly stronger than 3NF; for every non-trivial functional dependency \`X -> Y\`, \`X\` **must be a superkey**.

**Exam Tip:** When decomposing into BCNF, always verify **lossless join** using the common attribute key check.`,
      },
    ],
  },
  {
    id: "chat-cn-tcp",
    title: "CN TCP Congestion Control",
    semester: 5,
    updatedAt: "5d ago",
    messages: [
      {
        id: "m-cn-1",
        role: "user",
        content: "Summarize Slow Start vs Congestion Avoidance in TCP.",
        phase: "complete",
      },
      {
        id: "m-cn-2",
        role: "assistant",
        phase: "complete",
        content: `### TCP Congestion Control (Unit 4)

- **Slow Start:** \`cwnd\` starts at \`1 MSS\` and doubles every RTT (exponential growth) until it reaches \`ssthresh\`.
- **Congestion Avoidance:** Once \`cwnd >= ssthresh\`, \`cwnd\` increases linearly by \`+1 MSS\` per RTT (AIMD).
- **Timeout / 3 Duplicate ACKs:**
  - On **3 duplicate ACKs** (Fast Retransmit): \`ssthresh = cwnd / 2\`, \`cwnd = ssthresh\` (Fast Recovery).
  - On **RTO Timeout**: \`ssthresh = cwnd / 2\`, \`cwnd = 1 MSS\`, restart Slow Start.`,
      },
    ],
  },
];

export function generateFakeReply(prompt: string, semester: SemesterNumber): string {
  const q = prompt.toLowerCase();
  const subjects = SEMESTER_SUBJECTS[semester];
  const primarySubject = subjects[0];
  const secondarySubject = subjects[1];

  if (q.includes("important question")) {
    return `### Semester ${semester} — High-Priority Exam Questions

Focused on **${primarySubject}** and **${secondarySubject}** for upcoming CT & End-Sem assessments:

**Part B / C (8 & 16 Marks)**
1. Derive and explain the core theorem / algorithm from **Unit 2** of ${primarySubject}, including worst-case complexity and a complete step-by-step trace.
2. Compare the architectural trade-offs covered in **Unit 3** of ${secondarySubject} with neat block diagrams and boundary conditions.
3. Solve a full numerical / design problem from **Unit 4** (typically carries 16 marks with sub-parts a & b).

**Part A (2-Mark Definitions)**
- State two practical constraints, one invariant property, and one time/space bound from **Unit 1** and **Unit 5**.

**Revision Order:** Start with Units 2 & 3 (highest weightage across past SRM papers), then verify Unit 1 formulas.`;
  }

  if (q.includes("pyq") || q.includes("repeated")) {
    return `### Most Repeated PYQs — Semester ${semester}

Across the last 6 SRM End-Semester & CT question papers for **${primarySubject}**:

- **Repeated 5x:** Step-by-step problem solving on core **Unit 3** structures and invariants (16 marks).
- **Repeated 4x:** Short comparison table between foundational models in **Unit 2** (8 marks).
- **Repeated 4x:** Formal definitions, edge-case behavior, and recurrence / complexity derivations in **Unit 1** (2 + 8 marks).
- **Repeated 3x:** Applied case study or optimization scenario from **Unit 5** (16 marks).

**Exam Strategy:** Always include a labelled diagram and a small worked example—SRM evaluation rubrics award 3–4 marks specifically for trace steps.`;
  }

  if (q.includes("unit") || q.includes("syllabus")) {
    return `### Syllabus Breakdown by Unit — Semester ${semester} (${primarySubject})

- **Unit 1 — Foundations & Formalisms:** Core definitions, mathematical preliminaries, asymptotic bounds, and baseline models.
- **Unit 2 — Core Mechanisms:** Primary structures, state transitions, and standard problem-solving techniques *(CT-1 focus)*.
- **Unit 3 — Design & Analysis:** Hierarchical/indexed representations, optimization strategies, and comparative analysis *(CT-2 core)*.
- **Unit 4 — Applied Algorithms & Systems:** Multi-step workflows, resource constraints, and fault/error handling.
- **Unit 5 — Advanced Topics & Case Studies:** Real-world integration, performance tuning, and end-to-end design questions.

Ask about any specific unit (e.g. *"Give me Unit 3 notes for ${primarySubject}"*) for focused flashcards or practice problems.`;
  }

  if (q.includes("explain")) {
    return `### Concept Breakdown — Semester ${semester} (${primarySubject})

Let's break down the core intuition so it sticks for both viva and written exams:

**1. The Core Idea**
Every system or algorithm in **${primarySubject}** balances **time/resource cost** against **structural guarantees**. Instead of memorizing isolated steps, anchor on the invariant that stays true after every operation.

**2. How It Works Step by Step**
- **Initialize:** Establish baseline state and boundary conditions.
- **Transform:** Apply the local rule (update pointers, states, or equations) while preserving the invariant.
- **Verify:** Check termination and worst-case bounds before concluding.

**3. How SRM Exams Test It**
- **2 Marks:** State the definition and one key limitation.
- **8/16 Marks:** Trace a concrete 6–8 step input and show intermediate states clearly.

Tell me the exact topic name from **${subjects.join(", ")}**, and I will walk through a full worked example.`;
  }

  return `### Semester ${semester} Study Response

Here is a structured summary mapped to your **Semester ${semester}** coursework (**${primarySubject}** / **${secondarySubject}**):

**Key Points**
- **Core Concept:** Frame your answer around the underlying principle, assumptions, and exact preconditions before jumping into steps.
- **Worked Structure:** For SRM 8-mark and 16-mark questions, divide your answer into *Definition → Diagram/Formula → Step-by-Step Trace → Complexity / Applications*.
- **Common Pitfall:** Missing boundary cases (empty input, overflow, or tie-breaking rules) is the most frequent reason marks are deducted in CT evaluation.

Would you like **2-mark practice questions**, a **step-by-step solved numerical**, or **Unit-wise revision notes** on this topic?`;
}
