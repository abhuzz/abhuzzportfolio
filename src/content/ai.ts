export interface Certificate {
  title: string;
  issuer: string;
  /** The public certificate page. Left out when the right link is not confirmed yet. */
  url?: string;
}

// Licences and certificates behind the AI skills shown on Home, About, Experience and Contact.
export const certificates: Certificate[] = [
  {
    title: 'Building Agents with the Google Agent Development Toolkit (ADK)',
    issuer: 'LinkedIn Learning',
    url: 'https://www.linkedin.com/learning/certificates/23cc79829c355e084d81818b416704049b1dfb7aee911cb0c351efee594a63f0',
  },
  {
    title: 'Edge AI: Tools and Best Practices for Building AI Applications at the Edge',
    issuer: 'LinkedIn Learning',
  },
  {
    title: 'Integrating AI into the Product Architecture',
    issuer: 'LinkedIn Learning',
  },
  {
    title: 'ChatGPT for Work: Bite-Sized Strategies',
    issuer: 'LinkedIn Learning',
    url: 'https://www.linkedin.com/learning/certificates/9c51819451356d168a3c567bf06e6d13ddae6b3d6dbb997d9119f8fd460d9e17',
  },
];

export interface AiCapability {
  title: string;
  text: string;
  /** The certificate that backs it. */
  certificate: string;
}

// What the AI skills mean in practice, for the About page.
export const aiCapabilities: AiCapability[] = [
  {
    title: 'AI agents',
    text: 'Designing agents that plan, call tools and hand work between each other, using the Google Agent Development Kit (ADK).',
    certificate: 'Building Agents with the Google Agent Development Toolkit (ADK)',
  },
  {
    title: 'Edge AI on devices',
    text: 'Running models on the phone for speed, privacy and offline use, and weighing frame rate, battery and model size. SurgiNav XR does its pose detection fully on the device.',
    certificate: 'Edge AI: Tools and Best Practices for Building AI Applications at the Edge',
  },
  {
    title: 'AI in the product architecture',
    text: 'Deciding where a model fits in an app: clean module boundaries, fallbacks when it fails, cost and privacy, and how to measure whether it works.',
    certificate: 'Integrating AI into the Product Architecture',
  },
  {
    title: 'AI at work',
    text: 'Using AI assistants day to day for code, reviews, documents and faster release pipelines, with people still checking the result.',
    certificate: 'ChatGPT for Work: Bite-Sized Strategies',
  },
];

// Short chips for the Home page.
export const aiChips = ['AI agents · Google ADK', 'Edge AI', 'AI in product architecture', 'AI-assisted engineering'];
