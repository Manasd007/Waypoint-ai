import {
  batch1Schema,
  batch2Schema,
  batch3Schema,
} from "../schemas";

function getOpenAIAPIKey() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY environment variable is not set");
  }
  return apiKey;
}

const OPENAI_MODEL = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

const promptSuffix = `Generate travel data that strictly matches the provided JSON schema.
Respond with only a JSON object and nothing outside the curly braces.
Personalize the recommendations to the given trip dates, activity preferences, and travel companions so the plan genuinely fits this specific traveller.

Accuracy rules (must follow):
- Only reference real, currently existing places, attractions, restaurants, and neighbourhoods that you are confident actually exist at the named destination. Never invent names.
- If you are unsure whether something exists, choose a well-known, verifiable alternative instead of guessing.
- Coordinates must be the real latitude and longitude of the named place. Do not fabricate coordinates; if you are not confident, use the coordinates of the destination's city centre.
- Do not state opening hours, prices, or event dates as facts. Keep descriptions general and time-independent.
- Prefer widely-documented, established places over obscure ones you cannot verify.`;

type SchemaType =
  | typeof batch1Schema
  | typeof batch2Schema
  | typeof batch3Schema;

export type OpenAICompletion = {
  choices: Array<{
    message: {
      function_call: {
        arguments: string;
      };
    };
  }>;
};

export async function callOpenAIAPI(
  prompt: string,
  schema: SchemaType,
  description: string,
  schemaName: string
): Promise<OpenAICompletion> {
  if (!prompt || prompt.trim().length === 0) {
    throw new Error("Empty prompt provided to OpenAI API");
  }

  const apiKey = getOpenAIAPIKey();

  const structuredPrompt = `You are a helpful travel assistant.

${description}

User request: ${prompt}`;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content:
            "You are a travel planning assistant. Always respond with valid JSON only.",
        },
        { role: "user", content: structuredPrompt },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: schemaName,
          strict: true,
          schema,
        },
      },
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    console.error("OpenAI API error:", err);
    if (response.status === 401) {
      throw new Error("Invalid OpenAI API key");
    }
    if (response.status === 429) {
      throw new Error("OpenAI API quota exceeded. Please try again later.");
    }
    throw new Error(`OpenAI API failed: ${response.status} ${err}`);
  }

  const data = await response.json();
  const message = data?.choices?.[0]?.message;

  if (message?.refusal) {
    throw new Error(`OpenAI refused the request: ${message.refusal}`);
  }

  const content = message?.content;
  if (!content) {
    throw new Error("OpenAI API returned empty response");
  }

  JSON.parse(content);

  return {
    choices: [
      {
        message: {
          function_call: {
            arguments: content,
          },
        },
      },
    ],
  };
}

export const generatebatch1 = (promptText: string) => {
  const prompt = `${promptText}, ${promptSuffix}`;
  const description = `Generate a description of information about a place or location according to the following schema:

- About the Place:
  - A string containing information about the place, comprising at least 50 words.

- Best Time to Visit:
  - A string specifying the best time to visit the place.

Ensure that the function response adheres to the schema provided and is in JSON format. The response should not contain anything outside of the defined schema.`;

  return callOpenAIAPI(prompt, batch1Schema, description, "place_overview");
};

export type PlanGenerationInput = {
  userPrompt: string;
  activityPreferences?: string[] | undefined;
  fromDate?: number | undefined;
  toDate?: number | undefined;
  companion?: string | undefined;
};

export const generatebatch2 = (inputParams: PlanGenerationInput) => {
  const description = `Generate a description of recommendations for an adventurous trip according to the following schema:

- Top Adventures Activities:
  - An array listing top adventure activities to do, including at least 5 activities.
  - Each activity should be specified along with its location.

- Local Cuisine Recommendations:
  - An array providing recommendations for local cuisine to try during the trip.

- Packing Checklist:
  - An array containing items that should be included in the packing checklist for the trip.

Ensure that the function response adheres to the schema provided and is in JSON format. The response should not contain anything outside of the defined schema.`;

  return callOpenAIAPI(getPrompt(inputParams), batch2Schema, description, "trip_recommendations");
};

export const generatebatch3 = (inputParams: PlanGenerationInput) => {
  const description = `Generate a description of a travel itinerary and top places to visit according to the following schema:

- Itinerary:
  - An array containing details of the itinerary for the specified number of days.
  - Each day's itinerary includes a title and activities for morning, afternoon, and evening.
  - Activities are described as follows:
    - Morning, Afternoon, Evening:
      - Each includes an array of itinerary items, where each item has a description and a brief description.

- Top Places to Visit:
  - An array listing the top places to visit along with their coordinates.
  - Each place includes a name and coordinates (latitude and longitude).

Ensure that the function response adheres to the schema provided and is in JSON format. The response should not contain anything outside of the defined schema.`;

  return callOpenAIAPI(getPrompt(inputParams), batch3Schema, description, "itinerary_and_places");
};

const getPrompt = ({
  userPrompt,
  activityPreferences,
  companion,
  fromDate,
  toDate,
}: PlanGenerationInput) => {
  let prompt = userPrompt;

  if (typeof fromDate === "number" && typeof toDate === "number") {
    const fmt = (ms: number) =>
      new Date(ms).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    const noOfDays = Math.max(
      1,
      Math.round((toDate - fromDate) / 86_400_000) + 1
    );
    prompt += `. Trip dates: ${fmt(fromDate)} to ${fmt(toDate)}, spanning ${noOfDays} day${noOfDays > 1 ? "s" : ""}`;
  }

  if (companion && companion.length > 0) {
    prompt += `. Travelling with: ${companion}`;
  }

  if (activityPreferences && activityPreferences.length > 0) {
    prompt += `. Preferred activities: ${activityPreferences.join(", ")}`;
  }

  prompt += `. ${promptSuffix}`;
  return prompt;
};

export async function generateJsonFromPrompt(
  userPrompt: string,
  systemPrompt = "You are a helpful assistant. Always respond with valid JSON only."
): Promise<string> {
  const apiKey = getOpenAIAPIKey();

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" },
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`OpenAI API failed: ${response.status} ${err}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("OpenAI API returned empty response");
  }

  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error("No valid JSON found in OpenAI response");
  }

  return jsonMatch[0];
}
