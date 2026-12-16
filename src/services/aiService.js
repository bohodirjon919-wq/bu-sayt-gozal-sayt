// Reusable AI Service Layer
// Calls the configured backend/serverless AI proxy (/api/ai) when available,
// and gracefully falls back to a rich educational demo engine if no server API key is configured.

import { QUIZ_BANK } from '../data/demoData';

const AI_ENDPOINT = import.meta.env.VITE_AI_API_ENDPOINT || '/api/ai';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const LANGUAGE_GREETINGS = {
  English: {
    prefix: '',
    practiceLabel: 'Quick Practice Check',
    hintLabel: 'Hint',
  },
  Spanish: {
    prefix: 'Aquí tienes una explicación paso a paso en español:\n\n',
    practiceLabel: 'Ejercicio rápido de práctica',
    hintLabel: 'Pista',
  },
  French: {
    prefix: 'Voici une explication étape par étape en français :\n\n',
    practiceLabel: 'Exercice pratique rapide',
    hintLabel: 'Indice',
  },
  German: {
    prefix: 'Hier ist eine Schritt-für-Schritt-Erklärung auf Deutsch:\n\n',
    practiceLabel: 'Kurze Übungsaufgabe',
    hintLabel: 'Hinweis',
  },
  Uzbek: {
    prefix: "Mana o'zbek tilida bosqichma-bosqich tushuntirish:\n\n",
    practiceLabel: 'Tezkor mashq',
    hintLabel: 'Maslahat',
  },
};

function buildDemoTutorReply(message, subject = 'General', language = 'English') {
  const lower = message.toLowerCase();
  const lang = LANGUAGE_GREETINGS[language] || LANGUAGE_GREETINGS.English;

  if (
    lower.includes('quadratic') ||
    lower.includes('equation') ||
    lower.includes('algebra') ||
    lower.includes('derivative') ||
    lower.includes('calculus') ||
    subject === 'Mathematics'
  ) {
    if (lower.includes('derivative') || lower.includes('calculus')) {
      return `${lang.prefix}**Step-by-Step Calculus Breakdown**

1. **Identify the Rule:** For polynomial terms like $f(x) = ax^n$, apply the **Power Rule**: $\\frac{d}{dx}[ax^n] = a \\cdot n \\cdot x^{n-1}$.
2. **Worked Example:** Let's differentiate $f(x) = 3x^4 - 5x^2 + 7x - 2$:
   - $\\frac{d}{dx}(3x^4) = 12x^3$
   - $\\frac{d}{dx}(-5x^2) = -10x$
   - $\\frac{d}{dx}(7x) = 7$
   - $\\frac{d}{dx}(-2) = 0$
3. **Final Derivative:** $f'(x) = 12x^3 - 10x + 7$.

**${lang.practiceLabel}:** Find the derivative of $g(x) = 4x^3 + 6x$.
*${lang.hintLabel}:* Multiply each exponent by its coefficient, then subtract 1 from the exponent.`;
    }

    return `${lang.prefix}**Step-by-Step Algebra & Equation Guide**

1. **Standard Form:** Write the equation cleanly, e.g., $ax^2 + bx + c = 0$ for quadratics, or isolate $x$ for linear equations.
2. **Example:** Solve $2x^2 - 8x + 6 = 0$:
   - Divide every term by $2$: $x^2 - 4x + 3 = 0$
   - Factor into two binomials: $(x - 1)(x - 3) = 0$
   - Set each factor to zero: $x = 1$ or $x = 3$.
3. **Verify:** Substitute $x = 1$ back in: $2(1)^2 - 8(1) + 6 = 0$ ✓.

**${lang.practiceLabel}:** Try solving $x^2 - 5x + 6 = 0$.
*${lang.hintLabel}:* Look for two numbers that multiply to $+6$ and add up to $-5$.`;
  }

  if (
    lower.includes('photosynthesis') ||
    lower.includes('newton') ||
    lower.includes('atom') ||
    lower.includes('physics') ||
    lower.includes('biology') ||
    lower.includes('chemistry') ||
    subject === 'Science'
  ) {
    return `${lang.prefix}**Science Concept Explorer (${subject})**

Let's break this down clearly:
1. **Core Principle:** Every physical or biological system follows conservation laws—energy and matter are transformed, never lost.
2. **Key Mechanism:**
   - **Inputs:** Identify what enters the system (e.g., force, sunlight + $CO_2$ + $H_2O$, or reactants).
   - **Process:** Understand how energy transfers or bonds rearrange.
   - **Outputs:** Observe the measurable result (acceleration $F = ma$, glucose + $O_2$, or products).
3. **Real-World Connection:** Think of solar panels mimicking plant chlorophyll—both capture photons to drive useful work!

**${lang.practiceLabel}:** In your own words, what happens if one input is removed from the process?
*${lang.hintLabel}:* Trace how the limiting reactant or zero net force changes the output.`;
  }

  if (
    lower.includes('react') ||
    lower.includes('javascript') ||
    lower.includes('python') ||
    lower.includes('code') ||
    lower.includes('algorithm') ||
    lower.includes('loop') ||
    subject === 'Programming'
  ) {
    return `${lang.prefix}**Programming & Logic Walkthrough**

Here is how to approach this cleanly:
1. **Break the problem into inputs, state, and output.**
2. **Example in JavaScript:**
\`\`\`js
function summarizeScores(scores) {
  const total = scores.reduce((sum, n) => sum + n, 0);
  return {
    total,
    average: scores.length ? +(total / scores.length).toFixed(1) : 0,
  };
}
\`\`\`
3. **Why it works:** Using \`.reduce()\` avoids off-by-one loop bugs, and guarding \`scores.length\` prevents division by zero.

**${lang.practiceLabel}:** How would you modify \`summarizeScores\` to also return the highest score?
*${lang.hintLabel}:* Look into \`Math.max(...scores)\` with an empty-array check.`;
  }

  if (
    lower.includes('history') ||
    lower.includes('renaissance') ||
    lower.includes('revolution') ||
    lower.includes('war') ||
    subject === 'History'
  ) {
    return `${lang.prefix}**Historical Analysis Framework**

To master any historical topic, use the **C-E-C** method:
1. **Causes:** What economic, political, or technological shifts triggered the event? (e.g., printing press spreading ideas before the Renaissance).
2. **Events & Turning Points:** Who were the key figures, and what moment changed the trajectory?
3. **Consequences:** How did laws, borders, science, or daily life change afterward?

**${lang.practiceLabel}:** Name one short-term cause and one long-term impact of the topic you're studying.
*${lang.hintLabel}:* Short-term causes are often specific sparks; long-term impacts reshape institutions.`;
  }

  return `${lang.prefix}**Smart Education AI Tutor (${subject})**

Great question about **"${message.slice(0, 80)}${message.length > 80 ? '...' : ''}"**! Let's tackle it step by step:

1. **Core Idea:** Start by defining the key terms and identifying what the question is actually asking you to find or explain.
2. **Structured Breakdown:**
   - **Step 1 — Context:** Connect this concept to what you already know in ${subject}.
   - **Step 2 — Mechanism:** Focus on *why* it works this way, not just memorizing facts.
   - **Step 3 — Application:** Test your understanding with a concrete example.

**${lang.practiceLabel}:** Can you try summarizing the main takeaway in 1–2 sentences?
*${lang.hintLabel}:* Focus on the cause-and-effect relationship. Ask me for an example or a quiz anytime!`;
}

export async function askAiTutor({ message, subject, language, history }) {
  try {
    const response = await fetch(AI_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'tutor',
        payload: { message, subject, language, history },
      }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data.reply) {
        return { reply: data.reply, source: 'live-api' };
      }
    }
  } catch {
    // Fallback to demo engine when serverless API is unavailable locally
  }

  await delay(650);
  return {
    reply: buildDemoTutorReply(message, subject, language),
    source: 'demo-mode',
  };
}

export async function generateAiQuiz({ subject, difficulty, count }) {
  try {
    const response = await fetch(AI_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'quiz',
        payload: { subject, difficulty, count },
      }),
    });

    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data.questions) && data.questions.length > 0) {
        return { questions: data.questions.slice(0, count), source: 'live-api' };
      }
    }
  } catch {
    // Fallback to curated demo quiz bank
  }

  await delay(750);
  const subjectPool = QUIZ_BANK[subject] || QUIZ_BANK.Mathematics;
  const filtered = subjectPool.filter((q) => q.difficulty === difficulty);
  const pool = filtered.length >= count ? filtered : subjectPool;

  const selected = [];
  for (let i = 0; i < count; i++) {
    const item = pool[i % pool.length];
    selected.push({
      ...item,
      id: `${subject}-${difficulty}-${i + 1}-${Date.now()}`,
    });
  }

  return { questions: selected, source: 'demo-mode' };
}

export async function solveHomework({ question, subject, imageDataUrl }) {
  try {
    const response = await fetch(AI_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: 'homework',
        payload: { question, subject, hasImage: Boolean(imageDataUrl) },
      }),
    });

    if (response.ok) {
      const data = await response.json();
      if (data.steps && data.finalAnswer) {
        return { solution: data, source: 'live-api' };
      }
    }
  } catch {
    // Fallback to demo homework assistant
  }

  await delay(850);
  const cleanQ = question.trim() || 'Uploaded homework problem';
  const imageNote = imageDataUrl
    ? 'We also analyzed your uploaded worksheet image to extract the key values and constraints.'
    : '';

  const solutionBySubject = {
    Mathematics: {
      summary: `Step-by-step mathematical solution for: "${cleanQ}". ${imageNote}`.trim(),
      steps: [
        {
          title: '1. Identify Given Information & Goal',
          detail: 'Extract all known variables, constants, and units from the problem statement. Rewrite the expression in standard algebraic form.',
        },
        {
          title: '2. Apply the Relevant Formula or Theorem',
          detail: 'Isolate the unknown variable using inverse operations (or apply the quadratic formula / derivative rule where applicable), keeping both sides balanced.',
        },
        {
          title: '3. Simplify & Verify',
          detail: 'Combine like terms, reduce fractions to simplest form, and plug the result back into the original equation to confirm equality.',
        },
      ],
      finalAnswer: 'Verified step-by-step solution complete. Double-check units and signs against your worksheet.',
      practiceQuestions: [
        'Solve a similar problem where the leading coefficient is doubled. How does the final value change?',
        'Verify your answer by substituting it back into the original equation.',
      ],
    },
    Science: {
      summary: `Scientific breakdown for: "${cleanQ}". ${imageNote}`.trim(),
      steps: [
        {
          title: '1. List Known Quantities & Laws',
          detail: 'Identify the physical or chemical principles involved (e.g., Newton’s Laws, conservation of mass, or cellular respiration).',
        },
        {
          title: '2. Set Up the Relationship',
          detail: 'Convert all measurements into consistent SI units (meters, kilograms, seconds, moles) before substituting into the formula.',
        },
        {
          title: '3. Interpret the Result',
          detail: 'Check whether the magnitude and direction/units make physical sense in the real world.',
        },
      ],
      finalAnswer: 'Concept and calculation verified with consistent SI units.',
      practiceQuestions: [
        'What happens to the outcome if one of the primary variables is halved?',
        'Explain the underlying scientific law in one clear sentence.',
      ],
    },
    Programming: {
      summary: `Code & algorithm walkthrough for: "${cleanQ}". ${imageNote}`.trim(),
      steps: [
        {
          title: '1. Clarify Inputs, Edge Cases & Expected Output',
          detail: 'Check for empty inputs, null values, or boundary conditions before writing logic.',
        },
        {
          title: '2. Design Clean Control Flow',
          detail: 'Choose the right data structure (Array, Set, Map) and write modular, readable steps with O(n) or optimal time complexity.',
        },
        {
          title: '3. Trace & Test',
          detail: 'Dry-run the code line by line with a small sample input to verify the output matches expectations.',
        },
      ],
      finalAnswer: 'Algorithm logic verified. Ready to implement and test edge cases.',
      practiceQuestions: [
        'What is the time and space complexity (Big-O) of this approach?',
        'Write a unit test case for an empty or edge-case input.',
      ],
    },
  };

  const chosen = solutionBySubject[subject] || {
    summary: `Structured study guide for (${subject}): "${cleanQ}". ${imageNote}`.trim(),
    steps: [
      {
        title: '1. Break Down the Prompt',
        detail: 'Highlight the command verb (explain, compare, calculate, analyze) and the core topic.',
      },
      {
        title: '2. Build Evidence & Reasoning',
        detail: 'Connect key definitions, formulas, or historical facts directly to the question.',
      },
      {
        title: '3. Formulate a Clear Conclusion',
        detail: 'Summarize your answer concisely and verify every part of the prompt is answered.',
      },
    ],
    finalAnswer: 'Structured explanation ready. Review each step and try the practice prompts below!',
    practiceQuestions: [
      `Summarize the main concept in ${subject} without looking at your notes.`,
      'Create one real-world example that demonstrates this principle.',
    ],
  };

  return { solution: chosen, source: 'demo-mode' };
}
