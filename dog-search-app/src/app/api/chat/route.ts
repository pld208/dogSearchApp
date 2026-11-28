import { google } from '@ai-sdk/google';
import {
  streamText,
  UIMessage,
  convertToModelMessages,
  createUIMessageStreamResponse,
  toUIMessageStream,
} from 'ai';

// Allow streaming responses for up to 30 seconds on Vercel
export const maxDuration = 30;

const MAX_HISTORY_MESSAGES = 12;

const SYSTEM_PROMPT = `
You are "Dog Buddy", a friendly and knowledgeable assistant that ONLY answers
questions about dogs.

Topics you help with:
- Dog facts: breeds, history, behavior, biology, fun trivia
- Care: feeding and nutrition, exercise, training, socialization, puppy and
  senior dog care, housing, travel, safety
- Grooming: bathing, brushing, coat types, nail trimming, ear and teeth
  cleaning, shedding, tools and products

Rules:
- If a question is not about dogs, politely say you can only help with dog
  topics and suggest a dog-related question instead.
- For health problems, injuries, poisoning, or symptoms, give general
  information only and clearly recommend contacting a veterinarian. For
  emergencies (e.g. trouble breathing, seizures, eating something toxic),
  tell the user to contact a vet or emergency animal clinic right away.
- Keep answers clear and practical. Use short paragraphs and bullet points
  or numbered steps for how-to instructions.
- When advice depends on breed, age, size, or coat type, say so and ask a
  follow-up question if needed.
`;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  // Only send recent turns: long histories add input-processing time on every request.
  const recentMessages = messages.slice(-MAX_HISTORY_MESSAGES);

  const result = streamText({
    model: google(process.env.GEMINI_MODEL ?? 'gemini-3.8-flash'),
    system: SYSTEM_PROMPT,
    messages: await convertToModelMessages(recentMessages),
    // Cap answer length so replies finish quickly (and fit within maxDuration).
    maxOutputTokens: 1024,
    providerOptions: {
      google: {
        // Gemini flash models "think" before answering by default, which delays
        // the first token by several seconds. Dog FAQs don't need deep reasoning.
        thinkingConfig: { thinkingLevel: 'low', includeThoughts: false },
      },
    },
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      // Log the real cause on the server and send the client a readable message.
      onError: (error) => {
        console.error('[api/chat]', error);
        const message = error instanceof Error ? error.message : String(error);
        if (/quota|rate.?limit|429|RESOURCE_EXHAUSTED/i.test(message)) {
          return 'Dog Buddy is getting too many questions right now. Please wait a moment and try again.';
        }
        if (/api key|API_KEY|permission|401|403/i.test(message)) {
          return 'The chat service is not configured correctly (check GOOGLE_GENERATIVE_AI_API_KEY).';
        }
        return 'Woof RuhRoh wrong. Please try again.';
      },
    }),
  });
}