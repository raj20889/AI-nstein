'use server';

import { z } from 'zod';
import { uselessAnswerGenerator } from '@/ai/flows/useless-answer-generator';
import { reverseTranslate } from '@/ai/flows/reverse-translator';
import { fakeMemoryMode } from '@/ai/flows/fake-memory-mode';

const AiModeSchema = z.enum(['useless', 'reverse', 'memory']);

const ActionInputSchema = z.object({
  message: z.string(),
  mode: AiModeSchema,
  memory: z.array(z.string()).optional(),
});

export async function getAiResponse(input: z.infer<typeof ActionInputSchema>) {
  const parsedInput = ActionInputSchema.safeParse(input);

  if (!parsedInput.success) {
    return { error: 'Invalid input.', response: null, memory: null };
  }

  const { message, mode, memory } = parsedInput.data;

  try {
    if (mode === 'useless') {
      const result = await uselessAnswerGenerator({ question: message });
      const responseText = (result.answer as any)?.answer || result.answer;
      return { error: null, response: responseText, memory: null };
    }

    if (mode === 'reverse') {
      const result = await reverseTranslate({ text: message });
      const responseText = (result.translatedText as any)?.translatedText || result.translatedText;
      return { error: null, response: responseText, memory: null };
    }

    if (mode === 'memory') {
      const result = await fakeMemoryMode({
        userInput: message,
        storedFacts: memory || [],
      });
      return { error: null, response: result.response, memory: result.updatedFacts };
    }
    
    return { error: 'Unknown mode.', response: null, memory: null };

  } catch (e: any) {
    console.error(e);
    return { error: "AI is too busy eating chips, try again.", response: null, memory: null };
  }
}
