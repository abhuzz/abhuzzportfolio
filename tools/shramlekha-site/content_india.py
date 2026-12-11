# More Indian search pages (one intent each) and guides in Hindi. Added to the lists in content_pages.py.
from content_markets import calc

B = "/ShramlekhaApp"
APP = f'<a href="{B}/">Shramlekha</a>'

MONTH_CALC = calc("month", "INR", {"h": "दिहाड़ी और महीने का हिसाब / Daily wage and month calculator", "fields": [
    ("rate", "दिहाड़ी / Day wage (₹)", 600), ("days", "पूरे दिन / Full days", 24), ("half", "आधे दिन / Half days", 2),
    ("oth", "ओवरटाइम घंटे / Overtime hours", 10), ("shift", "शिफ़्ट के घंटे / Shift hours", 8), ("mult", "ओवरटाइम रेट / Overtime rate (×)", 2),
    ("adv", "एडवांस / Advance (₹)", 3000), ("paid", "भुगतान / Already paid (₹)", 5000)],
    "outs": [("total", "कुल कमाई / Earned"), ("ot", "इसमें ओवरटाइम / of which overtime"), ("due", "बाकी / Still to pay")],
    "note": "Estimate only. Check the overtime rate that applies to your workers."})

LANDINGS = [
    {"slug": "majdoor-khata-app", "nav": "Majdoor khata app",
     "title": "Majdoor Khata App: Worker-wise Hisaab | Shramlekha",
     "desc": "A digital majdoor khata for each worker: hajri, dihadi, upad, payments and balance. Free to start, works offline.",
     "kicker": "मज़दूर खाता", "h1": "Majdoor Khata App: one account for every worker",
     "lead": "What a worker earned, what they took in advance and what you still owe, on one page for each person.",
     "answer": f"<p><strong>{APP} is a majdoor khata app.</strong> Each worker has their own khata with daily attendance, wage, advances (upad), payments and the balance still to pay, and a PDF slip you can share on WhatsApp.</p>",
     "body": """<h2>What is on one worker's khata</h2><ul><li><b>Brought forward</b> from last month.</li><li><b>Earned:</b> present days, half days, overtime and extra work.</li><li><b>Given:</b> advances and payments with their dates.</li><li><b>Deductions</b> and bonus, if any.</li><li><b>Balance:</b> what you owe, or what is still to be worked off.</li></ul>
<h2>Moving from a diary</h2><p>Start with today. Add each worker, record their old balance as the first entry, and write new days in the app. There is no need to retype past months.</p>
<h2>When a worker disagrees</h2><p>Open the calendar and the entries together. Every change is kept with its time, and you can share a private link that shows only that worker's own hisaab.</p>""",
     "faq": [("मज़दूर खाता ऐप कौन सा रखें?", "Shramlekha हर मज़दूर का अलग खाता रखता है: हाज़िरी, दिहाड़ी, उपाड़, भुगतान और बाकी रकम। 2 प्रोजेक्ट और 10-10 मज़दूरों तक मुफ़्त।")],
     "shot": ("04_worker", "Worker khata screen"), "related": [("Upad & advance khata app", f"{B}/upad-advance-khata/"), ("Daily wage calculator", f"{B}/daily-wage-calculator/")]},
    {"slug": "daily-wage-calculator", "nav": "Daily wage calculator", "pair": "daily-wage",
     "title": "Daily Wage (Dihadi) Calculator with Overtime | Shramlekha",
     "desc": "Free dihadi calculator: full days, half days, overtime, advance and payments give the amount still to pay.",
     "kicker": "Free tool · दिहाड़ी कैलकुलेटर", "h1": "Daily Wage (Dihadi) Calculator",
     "lead": "Enter the days and the money already given. See what the worker earned and what is still due.",
     "answer": "<p><strong>Monthly pay of a daily-wage worker</strong> = (full days + half days ÷ 2) × day wage + overtime. Take off advances and payments to get what is still to pay.</p>",
     "body": MONTH_CALC + """<h2>Worked example</h2><p>₹600 a day, 24 full days and 2 half days is 25 days, ₹15,000. Ten overtime hours on an 8 hour shift at 2× is 10 × ₹75 × 2 = ₹1,500. Earned ₹16,500. After ₹3,000 advance and ₹5,000 paid, ₹8,500 is due.</p>
<h2>दिहाड़ी का हिसाब</h2><p>पूरे दिन और आधे दिन जोड़कर दिहाड़ी से गुणा करें, ओवरटाइम जोड़ें, फिर एडवांस और दिया हुआ भुगतान घटाएँ।</p>""",
     "faq": [("Does the app calculate this every day?", "Yes. Mark attendance and note money given; the balance of each worker updates by itself.")],
     "related": [("Overtime calculator", f"{B}/overtime-calculator/"), ("Majdoor khata app", f"{B}/majdoor-khata-app/")]},
    {"slug": "factory-attendance-management", "nav": "Factory attendance management",
     "title": "Factory Attendance and Pay Sheet App | Shramlekha",
     "desc": "Factory worker attendance, shifts, overtime, extra machines and a month-end payment sheet on your phone.",
     "kicker": "फ़ैक्टरी हाज़िरी · ફેક્ટરી હાજરી", "h1": "Factory Attendance Management",
     "lead": "From the shift register to the month's payment sheet, without adding columns by hand.",
     "answer": f"<p><strong>{APP} keeps factory attendance and wage records:</strong> shifts of 8 or 12 hours, overtime, extra machines, piece work and a monthly payment sheet (factory projects are on Pro).</p>",
     "body": """<h2>Set the factory's own rules once</h2><ul><li>Shift length and shifts a day.</li><li>Overtime rate: 1×, 1.5×, 2× or your own.</li><li>Usual machines per worker, with pay for extra machines.</li></ul>
<h2>Month end</h2><p>The payroll sheet lists days, rate, extra work, half-monthly payments, advance, deduction and remaining, and can be shared as PDF. An Excel register can be imported, and every total is recalculated and compared before saving.</p>
<h2>Statutory registers</h2><p>This is your working record. It does not replace the registers or filings the law asks of a factory.</p>""",
     "faq": [("Can I import my current Excel register?", "Yes, on Pro. Nothing is saved until you confirm.")],
     "shot": ("09_payroll", "Month-end payroll sheet"), "related": [("Surat textile & diamond unit payroll", f"{B}/surat-textile-payroll/"), ("Overtime calculator", f"{B}/overtime-calculator/")]},
    {"slug": "worker-salary-register", "nav": "Worker salary register",
     "title": "Worker Salary Register for Shops and Small Business | Shramlekha",
     "desc": "A salary and advance register for shop staff, office staff and helpers: paid leave, advances, slips and monthly totals.",
     "kicker": "वेतन रजिस्टर", "h1": "Worker Salary Register for Shops and Small Businesses",
     "lead": "Monthly salary, paid days off and advances for the people who work with you every day.",
     "answer": f"<p><strong>A salary register</strong> records each person's salary, days off, advances, deductions and payments for the month. {APP} keeps it on your phone and makes the slip.</p>",
     "body": """<h2>Monthly salary with days off</h2><p>Set the salary and the paid days off in a month. Absences beyond them are cut automatically.</p>
<h2>Columns a good register has</h2><ul><li>Name and start date.</li><li>Salary and the date a new salary applies.</li><li>Days present, absent and paid leave.</li><li>Advance, deduction, paid, balance.</li></ul>
<h2>Shop money too</h2><p>Record cash and udhaar sales, stock and daily expenses to see the month's result beside the salaries.</p>""",
     "faq": [("Can I keep salary and daily-wage workers together?", "Yes. Each worker has their own wage type.")],
     "shot": ("02_workers", "Workers and balances"), "related": [("Labour payroll & salary software", f"{B}/labour-payroll-app/"), ("Payslip format for labour", f"{B}/guides/labour-payslip-format/")]},
    {"slug": "offline-worker-management", "nav": "Offline worker management",
     "title": "Offline Attendance and Payroll App, No Internet Needed | Shramlekha",
     "desc": "Record attendance, advances and payments with no network. Data stays encrypted on your phone, with backups you control.",
     "kicker": "बिना इंटरनेट", "h1": "Offline Worker Management App",
     "lead": "Basement, farm or a new site with no signal: the day's record still gets written.",
     "answer": f"<p><strong>Yes, {APP} works offline.</strong> Daily records, balances, slips and reports need no internet. A connection is needed only for purchases, plan checks, team sync, AI, shared links and downloads.</p>",
     "body": """<h2>Where your data is</h2><p>In an encrypted database on your phone. Backup files stay on the phone or where you save them, never on our servers.</p>
<h2>Keep it safe yourself</h2><p>Because the records are yours, a lost phone without a backup means lost records. Make a backup and keep a copy outside the phone.</p>
<h2>Team phones</h2><p>On Business, entries made offline are synced, end-to-end encrypted, when a phone is next online.</p>""",
     "faq": [("बिना इंटरनेट वाला हाज़िरी ऐप कौन सा है?", "Shramlekha में हाज़िरी, एडवांस, भुगतान और रिपोर्ट बिना इंटरनेट काम करते हैं।")],
     "shot": ("03_attendance", "Daily attendance screen"), "related": [("Labour attendance app", f"{B}/labour-attendance-app/")]},
]


def _guide(slug, nav, title, desc, h1, lead, answer, body, faq, icon, related):
    return {"slug": slug, "nav": nav, "title": title, "desc": desc, "h1": h1, "lead": lead, "answer": answer, "body": body,
            "faq": faq, "icon": icon, "ic": "s", "kicker": "गाइड · हिन्दी", "lang": "hi", "related": related,
            "cta_h": "अपना मज़दूर खाता Shramlekha में रखें", "cta_p": "रोज़ की हाज़िरी लगाइए, एडवांस लिखिए, महीने का हिसाब तैयार पाइए। 2 प्रोजेक्ट और 10-10 मज़दूरों तक मुफ़्त।"}


G1, G2, G3, G4 = (f"{B}/guides/{s}/" for s in ("majdoor-hajiri-kaise-rakhe", "dihadi-ka-hisaab", "mahine-ki-pagar", "advance-baki-bhugtan"))

GUIDES = [
    _guide("majdoor-hajiri-kaise-rakhe", "मज़दूरों की हाज़िरी कैसे रखें",
           "मज़दूरों की हाज़िरी का हिसाब कैसे रखें? आसान तरीका | Shramlekha",
           "हाज़िरी रजिस्टर में क्या लिखें, आधा दिन और ओवरटाइम कैसे दर्ज करें, उदाहरण के साथ।",
           "मज़दूरों की हाज़िरी का हिसाब कैसे रखें?", "हर दिन दो मिनट, और महीने के अंत में कोई झगड़ा नहीं।",
           "<p><strong>रोज़ उसी समय हाज़िरी लगाएँ</strong> और हर मज़दूर के लिए तारीख़, पूरा या आधा दिन या गैरहाज़िर, और ओवरटाइम घंटे लिखें।</p>",
           """<h2>रजिस्टर के ज़रूरी कॉलम</h2><ul><li>नाम और काम</li><li>तारीख़</li><li>हाज़िर (P), आधा दिन (½), गैरहाज़िर (A)</li><li>ओवरटाइम घंटे</li><li>उस दिन दिया गया पैसा</li></ul>
<h2>उदाहरण</h2><p>26 दिन के महीने में सुरेश 22 दिन पूरे और 2 आधे दिन आया: कुल 23 दिन। ₹650 दिहाड़ी पर कमाई ₹14,950।</p>
<h2>आम गलतियाँ</h2><ul><li>कई दिन की हाज़िरी एक साथ याद से भरना।</li><li>आधे दिन का निशान न लगाना।</li><li>एडवांस अलग पर्ची पर लिखना।</li></ul>
<h2>ऐप में</h2><p>Shramlekha में “सब हाज़िर” दबाकर सिर्फ़ बदलाव करने होते हैं, और हर मज़दूर का महीना कैलेंडर में दिखता है।</p>""",
           [("आधा दिन कैसे गिनें?", "आम तौर पर आधी दिहाड़ी। जो तय हुआ हो, वही नियम सब पर एक जैसा रखें।")], "calendar",
           [("दिहाड़ी का हिसाब", G2), ("महीने की पगार", G3)]),
    _guide("dihadi-ka-hisaab", "दिहाड़ी का हिसाब कैसे लगाएँ",
           "दिहाड़ी मज़दूरी का हिसाब कैसे लगाएँ? उदाहरण सहित | Shramlekha",
           "पूरे दिन, आधे दिन और ओवरटाइम की दिहाड़ी का आसान फ़ॉर्मूला और कैलकुलेटर।",
           "दिहाड़ी मज़दूरी का हिसाब कैसे लगाएँ?", "तीन चीज़ें जोड़नी हैं: दिन, ओवरटाइम और अतिरिक्त काम।",
           "<p><strong>दिहाड़ी कमाई = (पूरे दिन + आधे दिन ÷ 2) × दिहाड़ी + ओवरटाइम।</strong> इसमें से एडवांस और भुगतान घटाने पर बाकी रकम मिलती है।</p>",
           """<h2>ओवरटाइम का रेट</h2><p>घंटे का रेट = दिहाड़ी ÷ शिफ़्ट के घंटे। ₹640 दिहाड़ी और 8 घंटे की शिफ़्ट में घंटा ₹80। 3 घंटे ओवरटाइम 2× पर ₹480।</p>
<h2>महीने का उदाहरण</h2><p>24 पूरे दिन, 2 आधे दिन, ₹600 दिहाड़ी: ₹15,000। ओवरटाइम ₹1,500 जोड़ें: ₹16,500।</p>
<p>अपने आँकड़े <a href="/ShramlekhaApp/daily-wage-calculator/">दिहाड़ी कैलकुलेटर</a> में डालकर देखें। ओवरटाइम के कानूनी नियम राज्य और काम के हिसाब से अलग हो सकते हैं।</p>""",
           [("क्या आधे दिन की आधी दिहाड़ी होती है?", "आम चलन यही है, पर आपके और मज़दूर के बीच तय शर्त लागू होगी।")], "wallet",
           [("महीने की पगार", G3), ("एडवांस और बाकी", G4)]),
    _guide("mahine-ki-pagar", "महीने की पगार कैसे निकालें",
           "महीने की पगार कैसे निकालें? आसान हिसाब | Shramlekha",
           "दिहाड़ी और तय वेतन, दोनों के लिए महीने की पगार निकालने का तरीका।",
           "महीने की पगार कैसे निकालें?", "तय वेतन और दिहाड़ी का हिसाब अलग तरीके से बनता है।",
           "<p><strong>तय वेतन:</strong> महीने की तनख़्वाह में से तय छुट्टी से ज़्यादा गैरहाज़िरी घटाएँ। <strong>दिहाड़ी:</strong> काम के दिन × दिहाड़ी + ओवरटाइम।</p>",
           """<h2>तय वेतन का उदाहरण</h2><p>वेतन ₹15,600, 26 कामकाजी दिन मानें तो एक दिन ₹600। तय छुट्टी से 2 दिन ज़्यादा गैरहाज़िर: ₹1,200 घटेंगे, पगार ₹14,400। एक दिन का रेट निकालने का नियम पहले से तय कर लें।</p>
<h2>अंतिम हिसाब</h2><p>कमाई ₹20,000, एडवांस ₹5,000, पहले भुगतान ₹5,000, बाकी ₹10,000।</p>
<h2>स्लिप दें</h2><p>दिन, कमाई, कटौती और बाकी रकम लिखी स्लिप से भरोसा बनता है। Shramlekha यह PDF बनाता है।</p>""",
           [("क्या महीने के बीच में वेतन बदल सकते हैं?", "हाँ। ऐप में नया रेट चुनी हुई तारीख़ से लागू होता है और पुराने दिन पुराने रेट पर रहते हैं।")], "chart",
           [("दिहाड़ी का हिसाब", G2), ("पेस्लिप फ़ॉर्मेट", f"{B}/guides/labour-payslip-format/")]),
    _guide("advance-baki-bhugtan", "एडवांस और बाकी भुगतान",
           "मज़दूरों का एडवांस और बाकी भुगतान कैसे दर्ज करें? | Shramlekha",
           "उपाड़ खाता रखने का सही तरीका, ताकि एडवांस दो बार न कटे और न भूले।",
           "मज़दूरों का एडवांस और बाकी भुगतान कैसे दर्ज करें?", "पैसा देते ही लिखें: तारीख़, रकम और तरीका।",
           "<p><strong>बाकी भुगतान = पिछला बाकी + कमाई − एडवांस − भुगतान − कटौती।</strong> हर एडवांस सिर्फ़ एक बार घटता है।</p>",
           """<h2>उदाहरण</h2><p>पिछला बाकी ₹1,000, इस महीने कमाई ₹12,000, एडवांस ₹4,000, भुगतान ₹6,000: बाकी ₹3,000।</p>
<h2>अगर बाकी माइनस में हो</h2><p>मतलब मज़दूर पर एडवांस चढ़ा है, जो आगे के काम से पूरा होगा।</p>
<h2>तीन आदतें</h2><ul><li>पैसा देते ही लिखें, शाम तक न टालें।</li><li>महीने में एक बार मज़दूर को हिसाब दिखाएँ।</li><li>पुरानी एंट्री मिटाने की जगह सुधार दर्ज रखें।</li></ul>""",
           [("एडवांस और भुगतान में क्या फ़र्क है?", "एडवांस काम से पहले दिया पैसा है और भुगतान कमाए हुए पैसे का। दोनों बाकी रकम से घटते हैं।")], "history",
           [("उपाड़ खाता गाइड (English)", f"{B}/guides/upad-advance-khata-for-workers/"), ("महीने की पगार", G3)]),
]
