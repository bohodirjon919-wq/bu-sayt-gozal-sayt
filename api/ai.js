// Vercel Serverless Function for secure AI API integration
// Keeps secret API keys (OPENAI_API_KEY / GEMINI_API_KEY) on the server, never in frontend code.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { mode, payload } = req.body || {};
  const openAiKey = process.env.OPENAI_API_KEY;

  if (!openAiKey) {
    return res.status(503).json({
      error: 'AI API key not configured on server. Using client fallback demo mode.',
      fallback: true,
    });
  }

  try {
    let systemPrompt = 'You are Smart Education AI, a patient, encouraging, and expert personal tutor.';
    let userPrompt = '';

    if (mode === 'tutor') {
      const { message, subject, language, history } = payload;
      systemPrompt = `You are Smart Education AI, an expert tutor in ${subject || 'all subjects'}. Respond in ${language || 'English'}. Explain concepts step-by-step with clear formatting, examples, and a quick practice check or hint when helpful.`;
      userPrompt = message;
      const messages = [
        { role: 'system', content: systemPrompt },
        ...(Array.isArray(history) ? history.slice(-6).map((m) => ({ role: m.role, content: m.content })) : []),
        { role: 'user', content: userPrompt },
      ];

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages,
          temperature: 0.7,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || 'AI request failed');
      return res.status(200).json({ reply: data.choices[0].message.content });
    }

    if (mode === 'quiz') {
      const { subject, difficulty, count } = payload;
      systemPrompt = 'You are an educational assessment generator. Return ONLY valid JSON with a "questions" array. Each item: { "question": string, "options": [string, string, string, string], "correctIndex": number, "explanation": string }.';
      userPrompt = `Generate ${count} ${difficulty} multiple-choice questions on ${subject}.`;
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || 'Quiz generation failed');
      return res.status(200).json(JSON.parse(data.choices[0].message.content));
    }

    if (mode === 'homework') {
      const { question, subject, hasImage } = payload;
      systemPrompt = 'You are a homework assistant. Return ONLY valid JSON: { "summary": string, "steps": [{ "title": string, "detail": string }], "finalAnswer": string, "practiceQuestions": [string, string] }.';
      userPrompt = `Subject: ${subject}. Question: ${question}${hasImage ? ' (Student also attached an image)' : ''}`;
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error?.message || 'Homework help failed');
      return res.status(200).json(JSON.parse(data.choices[0].message.content));
    }

    return res.status(400).json({ error: 'Unsupported mode' });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Internal AI error', fallback: true });
  }
}
