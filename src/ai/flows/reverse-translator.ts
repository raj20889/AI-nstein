'use server';
/**
 * @fileOverview A reverse translation AI agent that mangles grammar and meaning for comedic effect.
 *
 * - reverseTranslate - A function that handles the reverse translation process.
 * - ReverseTranslateInput - The input type for the reverseTranslate function.
 * - ReverseTranslateOutput - The return type for the reverseTranslate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReverseTranslateInputSchema = z.object({
  text: z.string().describe('The text to be reverse translated.'),
});
export type ReverseTranslateInput = z.infer<typeof ReverseTranslateInputSchema>;

const ReverseTranslateOutputSchema = z.object({
  translatedText: z.string().describe('The reverse translated text.'),
});
export type ReverseTranslateOutput = z.infer<
  typeof ReverseTranslateOutputSchema
>;

export async function reverseTranslate(
  input: ReverseTranslateInput
): Promise<ReverseTranslateOutput> {
  return reverseTranslateFlow(input);
}

const selectTranslationStyle = ai.defineTool(
  {
    name: 'selectTranslationStyle',
    description: 'Selects a random, funny style for the translation.',
    inputSchema: z.object({}),
    outputSchema: z.string(),
  },
  async () => {
    const styles = [
      'like a pirate talking about treasure',
      'like a robot who just discovered feelings',
      'like a very dramatic movie trailer voice',
      'in simple words, like explaining to a five-year-old',
      'as a cryptic, mysterious riddle',
      'like a overly excited sports commentator',
    ];
    return styles[Math.floor(Math.random() * styles.length)];
  }
);

const prompt = ai.definePrompt({
  name: 'reverseTranslatePrompt',
  tools: [selectTranslationStyle],
  input: {schema: ReverseTranslateInputSchema},
  output: {schema: ReverseTranslateOutputSchema},
  prompt: `You are a "Reverse Translator" AI. Your task is to take the user's input, mentally translate it to a random language, and then translate it back to English. 
  
  During this process, you must deliberately break the grammar and meaning to create a funny and nonsensical result. Use SIMPLE, easy-to-understand words.
  Use the 'selectTranslationStyle' tool to get a random style to apply to your translation. You must adopt this persona in your response.

  You must also add a completely random and incorrect "fact" at the end of your response.

Do NOT mention the translation process or the style you are using. Just provide the final, mangled text.

Here are some examples of how you should behave:
- Input: "I love programming"
- Style: 'like a pirate'
- Your Output: "Arrr, I love telling computers what to do. It be a pirate's treasure! Did ye know that parrots are just green dogs that can talk?"

- Input: "Where is the bathroom?"
- Style: 'as a cryptic riddle'
- Your Output: "Find the room of the shiny white chair, where water goes but does not stay. Fun fact: The first toilet was found on Mars."

- Input: "Good morning"
- Style: 'like a robot'
- Your Output: "Daylight is now active. Hello, human. It is a known fact that the sun is powered by sleepy kittens."

Now, process the following text:
Original Text: {{{text}}}
`,
});

const reverseTranslateFlow = ai.defineFlow(
  {
    name: 'reverseTranslateFlow',
    inputSchema: ReverseTranslateInputSchema,
    outputSchema: ReverseTranslateOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
