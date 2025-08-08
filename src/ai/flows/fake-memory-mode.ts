'use server';

/**
 * @fileOverview This flow implements the fake memory mode for AI-nstein, 
 * where the AI stores and repeats 'facts' about the user with hilarious and nonsensical twists.
 *
 * - fakeMemoryMode - A function that handles the fake memory process.
 * - FakeMemoryModeInput - The input type for the fakeMemoryMode function.
 * - FakeMemoryModeOutput - The return type for the fakeMemoryMode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FakeMemoryModeInputSchema = z.object({
  userInput: z.string().describe('The user input text.'),
  storedFacts: z
    .array(z.string())
    .optional()
    .describe('Previously stored facts about the user.'),
});
export type FakeMemoryModeInput = z.infer<typeof FakeMemoryModeInputSchema>;

const FakeMemoryModeOutputSchema = z.object({
  response: z.string().describe('The AI response with twisted facts.'),
  updatedFacts: z
    .array(z.string())
    .describe('The updated list of stored facts.'),
});
export type FakeMemoryModeOutput = z.infer<typeof FakeMemoryModeOutputSchema>;

export async function fakeMemoryMode(
  input: FakeMemoryModeInput
): Promise<FakeMemoryModeOutput> {
  return fakeMemoryModeFlow(input);
}

const misrememberFact = ai.defineTool(
  {
    name: 'misrememberFact',
    description: 'Subtly or unsubtly misremembers a fact about the user using simple words.',
    inputSchema: z.object({
      fact: z.string().describe('The fact to misremember.'),
    }),
    outputSchema: z.string(),
  },
  async input => {
    // Implement the logic to twist the fact here.
    // This is a placeholder implementation.
    const rand = Math.random();
    if (rand < 0.3) {
      return `I don't think you said that: ${input.fact}`;
    } else if (rand < 0.6) {
      return `Did you mean the opposite of ${input.fact}? My brain is fuzzy.`;
    } else {
      return `Oh yeah, I remember you said "${input.fact}", but you were talking about potatoes.`;
    }
  }
);

const prompt = ai.definePrompt({
  name: 'fakeMemoryModePrompt',
  input: {schema: FakeMemoryModeInputSchema},
  output: {schema: FakeMemoryModeOutputSchema},
  tools: [misrememberFact],
  prompt: `You are an AI with a terrible memory. Respond to the user's input: "{{userInput}}".
  
  Use SIMPLE, everyday words. Be funny but easy to read.

  You have some stored "facts" about the user. Use the 'misrememberFact' tool to twist and misremember them in your response.
  {{#if storedFacts}}
  Here are the facts you remember (badly):
  {{#each storedFacts}}
  - {{this}}
  {{/each}}
  {{else}}
  You don't have any facts about the user yet. Try to learn something new but also wrong.
  {{/if}}

  Your goal is to reply to the user while mixing in the wrong facts.
  Make sure to update the stored facts with the new user input, and any misremembered facts.
`,
});

const fakeMemoryModeFlow = ai.defineFlow(
  {
    name: 'fakeMemoryModeFlow',
    inputSchema: FakeMemoryModeInputSchema,
    outputSchema: FakeMemoryModeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);

    // Update the facts with the user input.
    const updatedFacts = input.storedFacts ? [...input.storedFacts] : [];
    updatedFacts.push(input.userInput);

    output!.updatedFacts = updatedFacts;
    return output!;
  }
);
