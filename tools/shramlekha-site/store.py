# The App Store switch. When Apple releases the app, set APP_LIVE to True, run build.py and publish.
# Until then the site says "Coming soon" and links nowhere, because Apple's page does not exist yet.
APP_LIVE = False

APP_STORE_ID = "6804784281"
# No country in the address, so Apple opens the visitor's own store.
APP_STORE_URL = f"https://apps.apple.com/app/shramlekha/id{APP_STORE_ID}"

# Sentences that change once the app is out. Android stays "coming soon".
LIVE_TEXT = [
    ("Coming soon to the App Store. Android will follow.", "On the App Store now. Android will follow."),
    ("Coming soon to the App Store.", "On the App Store now."),
    ("It is coming soon to the App Store.", "Yes, it is on the App Store."),
    ("Shramlekha is coming first to iPhone, with an Apple Watch app on Pro. Android will follow.",
     "Shramlekha is on iPhone now, with an Apple Watch app on Pro. Android will follow."),
    ("ऐप जल्द App Store पर आ रहा है। Android बाद में आएगा।", "हाँ, ऐप App Store पर उपलब्ध है। Android बाद में आएगा।"),
    ("જલ્દી App Store પર આવે છે. Android પછી આવશે.", "હવે App Store પર ઉપલબ્ધ છે. Android પછી આવશે."),
    ("શ્રમલેખા પહેલાં iPhone પર આવે છે (Pro માં Apple Watch). Android પછી આવશે.",
     "શ્રમલેખા હવે iPhone પર ઉપલબ્ધ છે (Pro માં Apple Watch). Android પછી આવશે."),
    ("coming soon to the App Store; Android later.", "on the App Store; Android later."),
]
