// Draws the 1200×630 share images (og-en.png, og-hi.png, og-gu.png) shown when a page is shared on WhatsApp, X or Facebook.
// Run: swift tools/shramlekha-site/make_og.swift public/ShramlekhaApp/assets
import AppKit

let dir = CommandLine.arguments[1]
let W: CGFloat = 1200, H: CGFloat = 630

let texts: [(String, String, String, String)] = [
  ("en", "Majdoor Khata", "Labour attendance & payroll app", "Hajri · Upad · Overtime · WhatsApp slips"),
  ("hi", "मजदूर खाता", "हाजिरी व पगार ऐप", "हाजिरी · उपाड़ · ओवरटाइम · WhatsApp स्लिप"),
  ("gu", "મજૂર ખાતું", "હાજરી અને પગાર એપ", "હાજરી · ઉપાડ · ઓવરટાઈમ · WhatsApp સ્લિપ"),
]

func draw(_ s: String, _ size: CGFloat, _ weight: NSFont.Weight, _ color: NSColor, _ x: CGFloat, _ yTop: CGFloat, maxW: CGFloat = 640) {
  let font = NSFont.systemFont(ofSize: size, weight: weight)
  let p = NSMutableParagraphStyle(); p.lineBreakMode = .byWordWrapping
  let a = NSAttributedString(string: s, attributes: [.font: font, .foregroundColor: color, .paragraphStyle: p])
  let r = a.boundingRect(with: NSSize(width: maxW, height: 400), options: [.usesLineFragmentOrigin])
  a.draw(with: NSRect(x: x, y: H - yTop - r.height, width: maxW, height: r.height), options: [.usesLineFragmentOrigin])
}

for (lang, title, sub, chips) in texts {
  let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(W), pixelsHigh: Int(H), bitsPerSample: 8, samplesPerPixel: 4,
                             hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
  NSGraphicsContext.saveGraphicsState()
  NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
  let g = NSGradient(colors: [NSColor(srgbRed: 0.106, green: 0.078, blue: 0.259, alpha: 1),
                              NSColor(srgbRed: 0.227, green: 0.133, blue: 0.722, alpha: 1),
                              NSColor(srgbRed: 0.416, green: 0.239, blue: 0.961, alpha: 1)])!
  g.draw(in: NSRect(x: 0, y: 0, width: W, height: H), angle: -25)
  // soft glow
  NSColor(srgbRed: 1, green: 0.83, blue: 0.48, alpha: 0.18).setFill()
  NSBezierPath(ovalIn: NSRect(x: 820, y: -160, width: 520, height: 520)).fill()

  if let icon = NSImage(contentsOfFile: "\(dir)/icon-512.png") {
    let r = NSRect(x: 64, y: H - 64 - 88, width: 88, height: 88)
    NSGraphicsContext.saveGraphicsState()
    NSBezierPath(roundedRect: r, xRadius: 22, yRadius: 22).addClip()
    icon.draw(in: r)
    NSGraphicsContext.restoreGraphicsState()
  }
  draw("Shramlekha", 34, .heavy, .white, 172, 74)
  draw("Made in India · Works offline", 20, .semibold, NSColor(white: 1, alpha: 0.72), 172, 118)
  draw(title, 84, .heavy, .white, 64, 196)
  draw(sub, 40, .bold, NSColor(srgbRed: 1, green: 0.83, blue: 0.48, alpha: 1), 64, 312)
  draw(chips, 26, .semibold, NSColor(white: 1, alpha: 0.86), 64, 392)
  // language strip
  let pill = NSRect(x: 64, y: 70, width: 470, height: 58)
  NSColor(white: 1, alpha: 0.14).setFill()
  NSBezierPath(roundedRect: pill, xRadius: 29, yRadius: 29).fill()
  draw("English  ·  हिन्दी  ·  ગુજરાતી  ·  Free to start", 22, .semibold, .white, 90, H - 70 - 58 + 14, maxW: 440)

  if let shot = NSImage(contentsOfFile: "\(dir)/shots/02_workers.jpg") {
    let pw: CGFloat = 300, ph = pw * 2736 / 1260
    let frame = NSRect(x: 840, y: H - 56 - (ph + 20), width: pw + 20, height: ph + 20)
    NSColor(srgbRed: 0.086, green: 0.078, blue: 0.173, alpha: 1).setFill()
    NSBezierPath(roundedRect: frame, xRadius: 46, yRadius: 46).fill()
    let inner = frame.insetBy(dx: 10, dy: 10)
    NSGraphicsContext.saveGraphicsState()
    NSBezierPath(roundedRect: inner, xRadius: 38, yRadius: 38).addClip()
    shot.draw(in: inner)
    NSGraphicsContext.restoreGraphicsState()
  }
  NSGraphicsContext.restoreGraphicsState()
  let png = rep.representation(using: .png, properties: [:])!
  try! png.write(to: URL(fileURLWithPath: "\(dir)/og-\(lang).png"))
  print("og-\(lang).png")
}
