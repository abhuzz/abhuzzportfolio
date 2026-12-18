export interface Service {
  title: string;
  summary: string;
  points: string[];
}

// The "Hire me for" section on the Contact page.
export const services: Service[] = [
  {
    title: 'Architecture reviews',
    summary: 'A clear look at an existing mobile codebase, with a written plan of what to fix first.',
    points: ['Modularization and layering', 'State management and data flow', 'Testing, CI/CD and release process', 'Performance, crashes and app size'],
  },
  {
    title: 'Flutter and native builds',
    summary: 'New apps or features for iPhone, Android and watches, from Figma to the stores.',
    points: ['Flutter and Dart', 'Swift and SwiftUI, watchOS', 'Kotlin and Jetpack Compose, Wear OS', 'Payments, offline sync and real-time data'],
  },
  {
    title: 'Team leadership',
    summary: 'Leading and growing mobile teams so they ship steadily and safely.',
    points: ['Design docs and ADRs', 'Code review and quality gates', 'Mentoring engineers', 'Release planning'],
  },
];
