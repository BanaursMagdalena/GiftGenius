function buildPrompt({ age, relation, hobbies, details }) {
  return `
Genereaza 3 idei de cadouri cu adevarat utile in limba romana.

Context:
- Varsta: ${age}
- Relatie: ${relation}
- Hobby-uri: ${hobbies}
- Detalii suplimentare: ${details || "fara detalii suplimentare"}

Reguli obligatorii:
1) Nu repeta textul utilizatorului ca idee de cadou.
2) Fiecare idee trebuie sa fie un obiect concret sau o experienta concreta.
3) Fiecare idee trebuie sa includa:
   - nume idee
   - de ce se potriveste (maxim 1 fraza)
   - buget estimativ in RON
4) Ideile trebuie sa fie diferite intre ele (ex: tech, experienta, personalizat).
5) Raspuns scurt, clar, in romana.
`;
}

function fallbackIdeas({ age, relation, hobbies, details }) {
  const normalized = (hobbies || "").toLowerCase().trim();
  const normalizedDetails = (details || "").toLowerCase();
  const hobbyList = normalized
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const relationText = normalizeRelationForRomanian(relation);
  const hobbyContext = pickNaturalHobbyContext(
    normalized,
    normalizedDetails,
    hobbyList
  );

  if (hobbyContext.isPetOwner) {
    return [
      `Set de ingrijire premium pentru pisica (perie delicata, jucarie interactiva si paturica). Este util pentru ${relationText} si arata ca ii sustii grija pentru animalut. Buget: 150-300 RON.`,
      `Voucher la pet shop pentru hrana si accesorii de calitate. E un cadou practic pentru ${relationText}, mai ales daca vrea sa aleaga personal ce ii trebuie pisicii. Buget: 100-250 RON.`,
      `Sesiune foto profesionala cu pisica + album printat. Este un cadou emotional pentru ${relationText} si creeaza o amintire foarte personala. Buget: 250-500 RON.`,
    ];
  }

  return [
    `Kit premium pentru ${hobbyContext.label} (instrumente + accesorii utile). Se potriveste pentru ${relationText} deoarece sustine direct un interes real. Buget: 250-450 RON.`,
    `Experienta tematica (workshop sau voucher activitate) pentru cineva de ${age} ani pasionat de ${hobbyContext.label}. Creeaza amintiri si e mai personal decat un obiect generic. Buget: 200-500 RON.`,
    `Cadou personalizat util (obiect gravat sau set custom) legat de ${hobbyContext.label}. Arata atentie la detalii si la relatia voastra. Buget: 120-300 RON.`,
  ];
}

function normalizeRelationForRomanian(relation) {
  const raw = (relation || "").trim().toLowerCase();
  const map = {
    sora: "sora ta",
    frate: "fratele tau",
    prieten: "prietenul tau",
    prietena: "prietena ta",
    mama: "mama ta",
    tata: "tatal tau",
    coleg: "colegul tau",
    colega: "colega ta",
  };

  if (!raw) {
    return "persoana respectiva";
  }

  return map[raw] || `${raw} tau`;
}

function pickNaturalHobbyContext(normalizedHobbies, normalizedDetails, hobbyList) {
  const hasPetSignal =
    normalizedHobbies.includes("pisic") ||
    normalizedDetails.includes("pisic") ||
    normalizedHobbies.includes("cat") ||
    normalizedDetails.includes("cat") ||
    normalizedHobbies.includes("animal");

  if (hasPetSignal) {
    return { label: "ingrijirea animalutelor", isPetOwner: true };
  }

  const first = hobbyList[0] || "";
  if (!first) {
    return { label: "activitati creative", isPetOwner: false };
  }

  // Avoid awkward phrasing when user writes a full sentence.
  if (first.includes(" ") && first.length > 25) {
    return { label: "activitati de timp liber", isPetOwner: false };
  }

  return { label: first, isPetOwner: false };
}

function extractIdeasFromJsonText(rawText) {
  const cleaned = (rawText || "").replace(/```json|```/g, "").trim();
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  const jsonCandidate = jsonMatch ? jsonMatch[0] : cleaned;
  const parsed = JSON.parse(jsonCandidate || "{}");
  const ideas = Array.isArray(parsed.ideas) ? parsed.ideas : [];
  return ideas.filter(Boolean).slice(0, 3);
}

async function getMockGiftIdeas({ age, relation, hobbies, details }) {
  await new Promise((resolve) => setTimeout(resolve, 900));

  return fallbackIdeas({ age, relation, hobbies, details });
}

async function getOpenAIGiftIdeas(payload) {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("Lipseste VITE_OPENAI_API_KEY.");
  }

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: import.meta.env.VITE_OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Esti un asistent care ofera idei de cadouri. Raspunzi strict in JSON cu cheia ideas.",
        },
        {
          role: "user",
          content: `${buildPrompt(payload)}
Returneaza DOAR JSON valid in format:
{ "ideas": ["ideea 1", "ideea 2", "ideea 3"] }`,
        },
      ],
      temperature: 0.9,
      response_format: { type: "json_object" },
    }),
  });

  if (!response.ok) {
    throw new Error("OpenAI request failed.");
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content || "{}";
  const ideas = extractIdeasFromJsonText(content);
  return ideas.length >= 3 ? ideas : fallbackIdeas(payload);
}

async function getGeminiGiftIdeas(payload) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Lipseste VITE_GEMINI_API_KEY.");
  }

  const model = import.meta.env.VITE_GEMINI_MODEL || "gemini-1.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const prompt = `${buildPrompt(payload)}
Returneaza DOAR JSON valid in format:
{ "ideas": ["ideea 1", "ideea 2", "ideea 3"] }`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.95,
      },
    }),
  });

  if (!response.ok) {
    throw new Error("Gemini request failed.");
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
  const ideas = extractIdeasFromJsonText(text);
  return ideas.length >= 3 ? ideas : fallbackIdeas(payload);
}

export async function getGiftIdeas(payload) {
  const provider = (import.meta.env.VITE_AI_PROVIDER || "mock").toLowerCase();
  try {
    if (provider === "openai") {
      return await getOpenAIGiftIdeas(payload);
    }

    if (provider === "gemini") {
      return await getGeminiGiftIdeas(payload);
    }

    return await getMockGiftIdeas(payload);
  } catch (error) {
    console.error("AI provider failed, using fallback ideas:", error);
    return fallbackIdeas(payload);
  }
}
