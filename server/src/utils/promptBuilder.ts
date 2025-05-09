/**
 * Builds a prompt for the Claude LLM based on provided Java source files and any user instructions.
 * @param files - Array of objects: { filename: string, content: string }
 * @param userInstructions - Optional string of extra instructions from the user
 * @returns The full prompt string to send to Claude
 */
export function buildPrompt(files: { filename: string; content: string }[], userInstructions?: string): string {
  let prompt = `You are an expert at generating Mermaid diagrams from Java code. Given the following Java files, produce a Mermaid diagram that best represents the structure and relationships in the code.\n\n`;

  files.forEach((file, idx) => {
    prompt += `// File ${idx + 1}: ${file.filename}\n`;
    prompt += `${file.content}\n\n`;
  });

  if (userInstructions) {
    prompt += `\nAdditional instructions from the user: ${userInstructions}\n`;
  }

  prompt += `\nPlease respond ONLY with the Mermaid diagram code.`;
  return prompt;
}
