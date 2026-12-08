// Draws the QR code shown next to the store buttons on desktop. It points at /ShramlekhaApp/get/,
// which sends a phone to its app store, so the code never needs to change when store links are added.
// Run: swift tools/shramlekha-site/make_qr.swift > public/ShramlekhaApp/assets/qr-get.svg
import CoreImage
import Foundation

let url = "https://abhaykorat.com/ShramlekhaApp/get/"
let f = CIFilter(name: "CIQRCodeGenerator")!
f.setValue(url.data(using: .utf8), forKey: "inputMessage")
f.setValue("M", forKey: "inputCorrectionLevel")
let img = f.outputImage!
let w = Int(img.extent.width), h = Int(img.extent.height)
var px = [UInt8](repeating: 0, count: w * h * 4)
let ctx = CIContext(options: [.useSoftwareRenderer: true])
ctx.render(img, toBitmap: &px, rowBytes: w * 4, bounds: img.extent, format: .RGBA8, colorSpace: CGColorSpaceCreateDeviceRGB())
var d = ""
for y in 0..<h { for x in 0..<w where px[(y * w + x) * 4] < 128 && px[(y * w + x) * 4 + 3] > 128 { d += "M\(x) \(y)h1v1h-1z" } }
// CoreImage rows run bottom-up; flip so the code reads correctly.
let svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \(w) \(h)\" shape-rendering=\"crispEdges\"><rect width=\"\(w)\" height=\"\(h)\" fill=\"#fff\"/><path transform=\"matrix(1 0 0 -1 0 \(h))\" fill=\"#14122B\" d=\"\(d)\"/></svg>"
print(svg)
