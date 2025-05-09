import { buildPrompt } from '../../src/utils/promptBuilder';

describe('buildPrompt', () => {
  it('should build a prompt with file contents and user instructions', () => {
    const files = [
      { filename: 'A.java', content: 'class A {}' },
      { filename: 'B.java', content: 'class B {}' },
    ];
    const userInstructions = 'Focus on class relationships.';
    const prompt = buildPrompt(files, userInstructions);
    expect(prompt).toContain('A.java');
    expect(prompt).toContain('B.java');
    expect(prompt).toContain('Focus on class relationships.');
    expect(prompt).toContain('Please respond ONLY with the Mermaid diagram code.');
  });
});
