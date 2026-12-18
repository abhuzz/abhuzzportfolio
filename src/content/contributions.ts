// Contribution Item Interface
export interface ContributionItem {
  id: number;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  imageUrl: string; // A copy in public/ about twice the 140 px it is shown at
  imageWidth: number; // The image file's size in pixels, so the page keeps its place while it loads
  imageHeight: number;
  redirectionLinks: string[]; // Supports multiple links
  topics: string[]; // Used by the topic filter, e.g. ['Swift', 'SwiftUI']
}

// ============================================================
// 📝 HOW TO ADD A NEW CONTRIBUTION:
// Simply add a new object at the TOP of this array (newest first).
// The listing page will automatically paginate with 10 items/page.
// ============================================================

export const contributions: ContributionItem[] = [
  {
    id: 6,
    topics: ['Algorithms'],
    title: "Visualize Algorithms!",
    subtitle: "Learn Faster, Code Smarter An interactive tool for students, educators, and developers.",
    date: "March 27, 2026",
    description:
      "Data Structure & Algorithm Visualization Tool, Welcome to our interactive visualization tool for data structures and algorithms! This tool provides a dynamic, visual way to understand how various data structures work and how algorithms manipulate them.",
    imageUrl: "stay_icon-280.png",
    imageWidth: 280,
    imageHeight: 280,
    redirectionLinks: [
      "https://staying.fun/en/docs/getting-started",
    ],
  },
  {
    id: 5,
    topics: ['Swift', 'SwiftUI'],
    title: "Hello, SwiftUI",
    subtitle: "Get to know Xcode, Swift, and SwiftUI",
    date: "March 26, 2026",
    description:
      "You will build Chat Prototype, a chat conversation using text views. The text and colors in the project are just suggestions, so feel free to make it your own by changing the words and style.",
    imageUrl: "swiftui-256x256_2x-280.png",
    imageWidth: 280,
    imageHeight: 280,
    redirectionLinks: [
      "https://developer.apple.com/tutorials/develop-in-swift/hello-swiftui",
    ],
  },
  {
    id: 4,
    topics: ['Flutter'],
    title: "Flutter Learning Resources",
    subtitle: "A catalog of tutorials, samples, and workshops",
    date: "March 25, 2026",
    description:
      "An extensive collection of curated learning materials including guided Codelabs, feature-rich demo applications, instructor-led workshops, and quick-solution recipes for common development challenges.",
    imageUrl: "Flutter_learning_resources_dashatar-280.png",
    imageWidth: 280,
    imageHeight: 228,
    redirectionLinks: [
      "https://docs.flutter.dev/learn/learning-resources",
    ],
  },
  {
    id: 3,
    topics: ['Kotlin', 'Android'],
    title: "Take Kotlin Tour",
    subtitle:
      "Kotlin is a modern language that's concise, multiplatform, and interoperable with Java and other languages.",
    date: "March 25, 2026",
    description:
      "Understand the fundamentals of Kotlin and Jetpack Compose, Build basic Android apps, Use Jetpack libraries and modern Android development practices, Create adaptive layouts optimized for different display sizes",
    imageUrl: "Kotlin_Icon-280.png",
    imageWidth: 280,
    imageHeight: 280,
    redirectionLinks: [
      "https://developer.android.com/courses/android-basics-compose/course",
      "https://kotlinlang.org/docs/getting-started.html",
    ],
  },
  {
    id: 2,
    topics: ['Flutter'],
    title: "Flutter Tutorial",
    subtitle: "Build pixel-perfect applications from scratch",
    date: "March 24, 2026",
    description:
      "A comprehensive guide to building Flutter apps for mobile, desktop, and web. Starting from a blank canvas, you'll build several small applications to master critical framework features. Note: Requires a Flutter environment and basic Dart knowledge.",
    imageUrl: "Flutter_tutorial-280.png",
    imageWidth: 280,
    imageHeight: 241,
    redirectionLinks: [
      "https://docs.flutter.dev/learn/pathway/tutorial",
      "https://www.youtube.com/playlist?list=PL4cUxeGkcC9jLYyp2Aoh6hcWuxFDX6PBJ",
    ],
  },
  {
    id: 1,
    topics: ['Swift'],
    title: "A Swift Tour",
    subtitle: "Explore the features and syntax of Swift",
    date: "March 24, 2026",
    description:
      "Get started with Apple's powerful and intuitive programming language. This guide provides a comprehensive overview of Swift's core features, from simple values and control flow to functions, closures, and object-oriented patterns. Perfect for developers looking to master the fundamentals of pure Swift through practical, hands-on examples.",
    imageUrl: "swift-256x256_2x-280.png",
    imageWidth: 280,
    imageHeight: 280,
    redirectionLinks: [
      "https://docs.swift.org/swift-book/documentation/the-swift-programming-language/guidedtour/",
    ],
  },
];
