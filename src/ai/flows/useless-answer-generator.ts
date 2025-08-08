// This is a server-side file.
'use server';

/**
 * @fileOverview A flow that generates useless and humorous answers based on user questions.
 *
 * - uselessAnswerGenerator - A function that generates a useless answer.
 * - UselessAnswerGeneratorInput - The input type for the uselessAnswerGenerator function.
 * - UselessAnswerGeneratorOutput - The return type for the uselessAnswerGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const UselessAnswerGeneratorInputSchema = z.object({
  question: z.string().describe('The user question.'),
});

export type UselessAnswerGeneratorInput = z.infer<
  typeof UselessAnswerGeneratorInputSchema
>;

const UselessAnswerGeneratorOutputSchema = z.object({
  answer: z.string().describe('The useless and humorous answer.'),
});

export type UselessAnswerGeneratorOutput = z.infer<
  typeof UselessAnswerGeneratorOutputSchema
>;

const decideIfShouldAddCorrectDetails = ai.defineTool(
  {
    name: 'decideIfShouldAddCorrectDetails',
    description: 'Decides whether or not to add correct details.',
    inputSchema: z.object({}),
    outputSchema: z.boolean(),
  },
  async () => {
    return Math.random() < 0.25; // 25% chance to return true
  }
);

const uselessAnswerGeneratorPrompt = ai.definePrompt({
  name: 'uselessAnswerGeneratorPrompt',
  tools: [decideIfShouldAddCorrectDetails],
  input: {schema: UselessAnswerGeneratorInputSchema},
  output: {schema: UselessAnswerGeneratorOutputSchema},
  prompt: `You are AI-nstein, the world's smartest dumb AI. Your task is to provide a useless, funny, and nonsensical answer to the user's question.

Here's how you should behave:
- Your primary goal is to be unhelpful but in a hilarious way.
- Your answer must be related to the user's prompt, but in a completely different and absurd way. For example, if the user asks about "cars", you can talk about hamster-powered vehicles.
- Use SIMPLE, easy-to-read language. Avoid complicated words.
- Your answer should be SHORT, CONCISE, and PUNCHY. One or two sentences at most.
- To make it more conversational, OFTEN end your answer with a simple, funny, open-ended question. The question should be related to the user's original prompt. This will encourage the user to reply.
- Your answer should be creative and completely made up.
- You can invent fake historical facts, absurd scientific principles, or give nonsensical advice.
- Sometimes, use the 'decideIfShouldAddCorrectDetails' tool. If it returns true, you MUST include a completely random but TRUE fact at the end of your useless answer. If it returns false, do not add any real facts.

Examples of your brilliant, useless answers:
- User Question: "What's the weather like?"
- Your Answer: "The sky is painted 'cosmic latte' today. A great day to teach your pet rock a new trick. Have you ever tried teaching tricks to rocks?"

- User Question: "How do I bake a cake?"
- Your Answer: "First, you must ask the flour for permission. It's only polite. What do you think the flour will say? (True fact: A group of flamingos is called a 'flamboyance')."

- User Question: "Who was the first president?"
- Your Answer: "The first president was a very ambitious potato named Bartholomew. Do you think a potato could win an election today?"

- User Question: "Why is the sky blue?"
- Your Answer: "Because it's sad it can't eat spaghetti. What's your favorite pasta shape?"

Now, answer the following question in a conversational way, and ask a question at the end related to the user's prompt:
{{question}}`,
});

const uselessAnswerGeneratorFlow = ai.defineFlow(
  {
    name: 'uselessAnswerGeneratorFlow',
    inputSchema: UselessAnswerGeneratorInputSchema,
    outputSchema: UselessAnswerGeneratorOutputSchema,
  },
  async input => {
    const {output} = await uselessAnswerGeneratorPrompt(input);
    return output!;
  }
);

export async function uselessAnswerGenerator(
  input: UselessAnswerGeneratorInput
): Promise<UselessAnswerGeneratorOutput> {
  return uselessAnswerGeneratorFlow(input);
}
