import { describe, expect, it } from 'vitest';
import { aiCapabilities, certificates } from './ai';
import { experiences } from './experience';
import { services } from './services';

describe('AI skills content', () => {
  it('lists the four certificates, each from LinkedIn Learning', () => {
    expect(certificates).toHaveLength(4);
    for (const cert of certificates) expect(cert.issuer).toBe('LinkedIn Learning');
  });

  it('links only to LinkedIn certificate pages, without tracking parameters', () => {
    for (const cert of certificates.filter(c => c.url)) {
      expect(cert.url).toMatch(/^https:\/\/www\.linkedin\.com\/learning\/certificates\/[0-9a-f]{64}$/);
    }
  });

  it('never points two certificates at the same page', () => {
    const urls = certificates.map(c => c.url).filter(Boolean);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it('backs every capability with a listed certificate', () => {
    const titles = certificates.map(c => c.title);
    for (const item of aiCapabilities) expect(titles).toContain(item.certificate);
  });

  it('adds AI skills to the Project Architecture, Lead Software Engineer and Lead Mobile Engineer roles', () => {
    const withAi = experiences.filter(e => e.aiSkills?.length).map(e => e.role);
    expect(withAi).toEqual(['Supportive Project Manager / Project Architecture', 'Lead Software Engineer', 'Lead Mobile Engineer']);
  });

  it('offers AI in your product as a service', () => {
    expect(services.map(s => s.title)).toContain('AI in your product');
  });
});
