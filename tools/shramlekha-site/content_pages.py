# Landing pages (one search intent each), guides and the support page. English (India).
# Each page: a direct answer near the top (for search snippets and AI answers), real detail below, a short FAQ.

B = "/ShramlekhaApp"
APP = f'<a href="{B}/">Shramlekha</a>'

R_HOME = ("Shramlekha home", f"{B}/")
R_ATT = ("Labour attendance app", f"{B}/labour-attendance-app/")
R_PAY = ("Labour payroll & salary software", f"{B}/labour-payroll-app/")
R_UPAD = ("Upad & advance khata app", f"{B}/upad-advance-khata/")
R_HAJRI = ("Mazdoor hajri & pagar app", f"{B}/mazdoor-hajri-pagar-app/")
R_OT = ("Overtime calculator", f"{B}/overtime-calculator/")
R_CON = ("Payroll app for labour contractors", f"{B}/labour-contractor-payroll/")
R_SURAT = ("Surat textile & diamond unit payroll", f"{B}/surat-textile-payroll/")
R_FARM = ("Farm labour attendance", f"{B}/farm-labour-attendance/")
G_SAL = ("Labour salary calculation format", f"{B}/guides/labour-salary-calculation-format/")
G_UPAD = ("How to maintain an upad khata", f"{B}/guides/upad-advance-khata-for-workers/")
G_MUSTER = ("Muster roll format for contractors", f"{B}/guides/labour-muster-roll-format/")
G_OT = ("Overtime calculation in India", f"{B}/guides/overtime-calculation-factory-workers-india/")
G_SLIP = ("Payslip format for labour", f"{B}/guides/labour-payslip-format/")
G_SURAT = ("Payroll for Surat textile & diamond units", f"{B}/guides/surat-textile-diamond-payroll/")

LAW_NOTE = ('<p class="meta" style="font-size:14.5px;color:var(--muted)"><em>General information, not legal advice. '
            'Wage and overtime rules depend on your state, your industry and the agreement with your workers; '
            'check the current rules or ask your CA or labour consultant.</em></p>')

LANDINGS = [
    {
        "slug": "labour-attendance-app", "nav": "Labour attendance app",
        "title": "Labour Attendance App for Contractors & Factories | Shramlekha",
        "desc": "Mark daily labour attendance in seconds: present, half day, absent, overtime and shifts. Free app for contractors and factories. Works offline.",
        "kicker": "Labour attendance", "h1": "Labour Attendance App for Contractors & Factories",
        "lead": "Mark the whole team's hajri in a few taps, even at a site with no network, and let the wages work themselves out.",
        "answer": f"<p><strong>{APP} is a free labour attendance app</strong> for Indian contractors, factories, shops and farms. You mark each worker present, half day or absent, add overtime or shift hours, and the app keeps a monthly calendar and works out every worker's pay. It works offline and in Hindi, Gujarati and English.</p>",
        "body": """<h2>Why a register or Excel sheet is not enough</h2>
<p>A paper muster roll gets wet, torn or lost, and the totals are added by hand at month end, usually late at night. Excel needs a laptop and someone who knows formulas. Neither tells you, at a glance, who is owed how much today.</p>
<h2>What you can mark</h2>
<ul>
<li><strong>Present, half day or absent</strong> for each worker, one tap each, or the whole team at once.</li>
<li><strong>Overtime hours</strong> and <strong>shift length</strong>: 8 hours, 12 hours or any length you use.</li>
<li><strong>Extra machines</strong> run by a worker in a shift (common in looms and embroidery units).</li>
<li><strong>Units of piece work</strong> such as square feet, pieces or quintals, for piece-rate karigar.</li>
</ul>
<h2>What you get back</h2>
<ul>
<li>A month calendar for every worker, so disputes are settled in seconds.</li>
<li>Today's count: how many present, half day, absent, per site.</li>
<li>Pay worked out from attendance, overtime, upad and payments.</li>
<li>A month-end sheet you can export to Excel, and salary slips you can send on WhatsApp.</li>
</ul>
<h2>Built for real sites</h2>
<p>Construction sites, farms and factory floors often have weak or no network. Shramlekha works fully offline and keeps your records encrypted on your phone. On the Business plan you can add supervisors who mark attendance for their own site.</p>""",
        "faq": [
            ("Is there a free labour attendance app?", "Yes. Shramlekha is free for up to 2 projects (sites) and 10 workers per project, with attendance, upad and payments."),
            ("Can I mark half day and overtime?", "Yes. Mark half day with one tap and add overtime hours or shift length on any day; the pay is adjusted automatically."),
            ("Can supervisors mark attendance?", "On the Business plan you can invite managers and supervisors, choose which sites each can see, and approve their entries."),
        ],
        "shot": ("03_attendance", "Shramlekha daily attendance screen"),
        "related": [R_HAJRI, R_OT, G_MUSTER, R_CON],
    },
    {
        "slug": "labour-payroll-app", "nav": "Labour payroll & salary software",
        "title": "Labour Payroll & Salary App with WhatsApp Payslip | Shramlekha",
        "desc": "Simple labour payroll for small businesses: daily, monthly, piece-rate and contract wages, upad deductions, overtime and WhatsApp payslips. Free.",
        "kicker": "Payroll & salary", "h1": "Labour Payroll & Salary Software with WhatsApp Payslip",
        "lead": "Payroll made for people who pay workers in cash or UPI, not for HR departments.",
        "answer": f"<p><strong>{APP} is a simple payroll app for labour and small-business staff.</strong> It supports daily wage, monthly salary, piece rate and contract pay; adds overtime, half days and shifts; takes off upad (advances); and makes a PDF salary slip you can share on WhatsApp in English, Hindi or Gujarati.</p>",
        "body": """<h2>Every way you pay people</h2>
<table><thead><tr><th>Wage type</th><th>Who uses it</th><th>How Shramlekha pays it</th></tr></thead><tbody>
<tr><td>Daily wage (dihadi)</td><td>Site labour, farm labour, helpers</td><td>Days present × daily rate, half days at half</td></tr>
<tr><td>Monthly salary</td><td>Shop and office staff, drivers, home staff</td><td>Monthly pay for the days worked</td></tr>
<tr><td>Piece rate</td><td>Karigar, tile and plaster work, looms, embroidery</td><td>Units done (sq ft, pieces, metres) × rate</td></tr>
<tr><td>Contract</td><td>Teams paid for a fixed job</td><td>The agreed amount, with payments against it</td></tr>
</tbody></table>
<h2>From hajri to payslip</h2>
<ol>
<li>Mark attendance and overtime through the month.</li>
<li>Note every upad (advance) and part payment as you give it.</li>
<li>At month end, Shramlekha shows each worker's balance, highest first.</li>
<li>Pay, and share the salary slip on WhatsApp. The month is settled.</li>
</ol>
<h2>What is on the salary slip</h2>
<p>Worker name, month, days present and half days, overtime, rate, gross pay, upad and payments taken off, and the balance, in the worker's language. See the <a href="/ShramlekhaApp/guides/labour-payslip-format/">payslip format guide</a>.</p>
<h2>Month-end payroll sheet</h2>
<p>On Pro, factory projects get a monthly pay sheet with days, overtime hours, rate, advances and balance for every worker, which you can export to Excel for your accountant.</p>""",
        "faq": [
            ("Is this payroll software for small businesses?", "Yes. Shramlekha is made for contractors, shops, factories, farms and households who pay a few or a few hundred workers, often in cash or UPI."),
            ("Can I send payslips on WhatsApp?", "Yes. Each slip is a PDF you can share on WhatsApp or any app, in English, Hindi or Gujarati."),
            ("Does it handle PF and ESI?", "Shramlekha focuses on attendance, wages, advances and payments. If you file PF or ESI, export the monthly sheet to Excel and give it to your accountant."),
        ],
        "shot": ("09_payroll", "Shramlekha month-end payroll sheet"),
        "related": [G_SAL, G_SLIP, R_UPAD, R_OT],
    },
    {
        "slug": "upad-advance-khata", "nav": "Upad & advance khata app",
        "title": "Upad & Advance Khata App for Workers – Shramlekha",
        "desc": "Keep every worker's upad (advance) khata on your phone. Each advance is taken off the next payment automatically. Free, offline, Hindi and Gujarati.",
        "kicker": "Upad khata", "h1": "Upad & Advance Khata App for Workers",
        "lead": "Every upad written down, every balance right, no more “I took only ₹2,000, not ₹3,000”.",
        "answer": f"<p><strong>{APP} keeps an upad (advance) khata for every worker.</strong> Note each advance with its date and amount; the app keeps a running advance balance and takes it off the worker's next payment automatically, and the salary slip shows exactly what was deducted.</p>",
        "body": """<h2>Why upad causes fights</h2>
<p>Advances are given in a hurry, at the site, at the gate, on the phone. They get written on a slip, a diary page or nowhere. At month end nobody agrees on the total. A clear upad khata protects both you and the worker.</p>
<h2>How the upad khata works in Shramlekha</h2>
<ul>
<li><strong>Two taps to note an upad</strong>, or say it: “Ramesh upad 500”.</li>
<li><strong>Running balance</strong> for each worker: earned so far, upad given, payments made, still to pay.</li>
<li><strong>Automatic deduction</strong> from the next payment, shown line by line on the salary slip.</li>
<li><strong>Full history</strong> of every change, so an entry can never be quietly edited.</li>
</ul>
<h2>Example</h2>
<table><thead><tr><th>Date</th><th>Entry</th><th class="num">Amount</th><th class="num">Balance to pay</th></tr></thead><tbody>
<tr><td>1–15 Dec</td><td>13 days × ₹650</td><td class="num">+₹8,450</td><td class="num">₹8,450</td></tr>
<tr><td>5 Dec</td><td>Upad (cash)</td><td class="num">−₹2,000</td><td class="num">₹6,450</td></tr>
<tr><td>12 Dec</td><td>Upad (UPI)</td><td class="num">−₹1,500</td><td class="num">₹4,950</td></tr>
<tr class="total"><td>15 Dec</td><td>Payment to settle</td><td class="num">−₹4,950</td><td class="num">₹0</td></tr>
</tbody></table>
<p>Read the full guide: <a href="/ShramlekhaApp/guides/upad-advance-khata-for-workers/">how to maintain an upad khata for workers</a>.</p>""",
        "faq": [
            ("What is upad?", "Upad (ઉપાડ) is the Gujarati and Marathi word for an advance taken by a worker against wages not yet paid. In Hindi it is often called advance or peshgi."),
            ("Is the advance taken off automatically?", "Yes. Shramlekha takes outstanding upad off the worker's balance, and the salary slip shows each deduction."),
            ("Can I note an advance without internet?", "Yes. Shramlekha works fully offline."),
        ],
        "shot": ("06_pay", "Giving upad or payment in Shramlekha"),
        "related": [G_UPAD, R_PAY, G_SAL, R_HAJRI],
    },
    {
        "slug": "mazdoor-hajri-pagar-app", "nav": "Mazdoor hajri & pagar app",
        "title": "Mazdoor Hajri & Pagar App – Majdoor Khata | Shramlekha",
        "desc": "Mazdoor hajri and pagar app in Hindi, Gujarati and English: daily attendance, wages, upad and payments in one majdoor khata. Free and offline.",
        "kicker": "मजदूर हाजिरी · મજૂર હાજરી", "h1": "Mazdoor Hajri & Pagar App",
        "lead": "Majdoor ki hajri, pagar aur upad, ek hi khate mein, aapki bhasha mein.",
        "answer": f"<p><strong>{APP} (Majdoor Khata) is a mazdoor hajri and pagar app</strong> for Indian contractors, farmers and business owners. It records each majdoor's daily attendance (hajri), works out the wage (pagar) with overtime and half days, keeps the upad khata, and sends the salary slip on WhatsApp, in Hindi (मजदूर खाता), Gujarati (મજૂર ખાતું) or English.</p>",
        "body": """<h2>Hajri, pagar, upad, all three in one place</h2>
<table><thead><tr><th>You do</th><th>Shramlekha does</th></tr></thead><tbody>
<tr><td>Mark hajri: haazir, aadha din, gairhaazir</td><td>Keeps a calendar for every majdoor</td></tr>
<tr><td>Add overtime hours</td><td>Adds overtime to the pagar</td></tr>
<tr><td>Note upad when you give it</td><td>Takes it off the next payment</td></tr>
<tr><td>Pay at week or month end</td><td>Shows the exact balance and makes the slip</td></tr>
</tbody></table>
<h2>Bina internet, apni bhasha mein</h2>
<p>Shramlekha works without internet at the site or farm. Use it in हिन्दी, ગુજરાતી or English, and send slips in the worker's own language.</p>
<h2>For every kind of majdoor</h2>
<p>Construction labour and mistri, factory and loom workers, khet majdoor, loading and transport helpers, catering staff, paid by the day, the month, the piece or the contract.</p>
<p lang="hi-IN">हिन्दी में पढ़ें: <a href="/ShramlekhaApp/hi/">मजदूर खाता: हाजिरी व पगार ऐप</a> · <span lang="gu-IN">ગુજરાતીમાં વાંચો: <a href="/ShramlekhaApp/gu/">મજૂર ખાતું: હાજરી અને પગાર એપ</a></span></p>""",
        "faq": [
            ("What is the best app for mazdoor hajri?", "Pick an app that works offline, speaks your language, handles half days, overtime and upad, and sends slips on WhatsApp. Shramlekha does all of these and is free for up to 2 sites and 10 workers each."),
            ("Is the app available in Hindi and Gujarati?", "Yes. The whole app, slips and reports are in Hindi, Gujarati and English."),
            ("Can I pay weekly instead of monthly?", "Yes. Shramlekha keeps a running balance, so you can pay any day; it shows what is due up to that day."),
        ],
        "shot": ("04_worker", "A worker's khata in Shramlekha"),
        "related": [R_ATT, R_UPAD, R_FARM, R_CON],
    },
    {
        "slug": "overtime-calculator", "nav": "Overtime calculator",
        "title": "Overtime Calculator for Labour & Staff (India) | Shramlekha",
        "desc": "Free overtime calculator for India: enter a daily or monthly wage, normal hours and overtime hours to get overtime pay at 1×, 1.5× or 2×.",
        "kicker": "Free tool", "h1": "Overtime Calculator for Labour & Staff",
        "lead": "Work out overtime pay in seconds, from a daily wage or a monthly salary.",
        "answer": """<p><strong>Overtime pay = (daily wage ÷ normal hours per day) × overtime rate × overtime hours.</strong> For a monthly salary, first get the daily wage by dividing by the working days in the month (often 26). Under India's factory law, overtime is paid at twice the ordinary rate.</p>""",
        "body": """<form class="calc" id="otcalc" onsubmit="return false" aria-label="Overtime calculator">
<div class="fields">
  <div><label for="ot-type">Wage type</label><select id="ot-type"><option value="day">Daily wage</option><option value="month">Monthly salary</option></select></div>
  <div><label for="ot-wage">Wage (₹)</label><input id="ot-wage" type="number" inputmode="decimal" min="0" value="700"></div>
  <div id="ot-days-row"><label for="ot-days">Working days in the month</label><input id="ot-days" type="number" inputmode="numeric" min="1" value="26"></div>
  <div><label for="ot-hours">Normal hours per day</label><input id="ot-hours" type="number" inputmode="decimal" min="1" value="8"></div>
  <div><label for="ot-ot">Overtime hours</label><input id="ot-ot" type="number" inputmode="decimal" min="0" value="10"></div>
  <div><label for="ot-mult">Overtime rate</label><select id="ot-mult"><option value="2">2× (twice, factory rule)</option><option value="1.5">1.5×</option><option value="1">1× (same as normal)</option></select></div>
</div>
<div class="out" aria-live="polite">
  <div><span>Normal rate per hour</span><b id="ot-hourly">–</b></div>
  <div><span>Overtime rate per hour</span><b id="ot-rate">–</b></div>
  <div class="main"><span>Overtime pay</span><b id="ot-pay">–</b></div>
</div>
<p class="how">Daily wage ÷ normal hours = rate per hour. Rate per hour × overtime rate × overtime hours = overtime pay.</p>
</form>
<h2>Worked example</h2>
<table><tbody>
<tr><td>Daily wage</td><td class="num">₹700</td></tr>
<tr><td>Normal hours</td><td class="num">8</td></tr>
<tr><td>Rate per hour (700 ÷ 8)</td><td class="num">₹87.50</td></tr>
<tr><td>Overtime rate per hour at 2×</td><td class="num">₹175</td></tr>
<tr class="total"><td>Overtime pay for 10 hours</td><td class="num">₹1,750</td></tr>
</tbody></table>
<h2>Let Shramlekha do it every day</h2>
<p>In Shramlekha you just enter the overtime hours (or the shift length) on the day. The overtime is added to the worker's pay automatically, together with half days, double shifts and extra machines, and shows up on the salary slip.</p>
<p>Want the rules behind the numbers? Read <a href="/ShramlekhaApp/guides/overtime-calculation-factory-workers-india/">overtime calculation for factory workers in India</a>.</p>""" + LAW_NOTE,
        "faq": [
            ("How is overtime calculated for daily wage workers?", "Divide the daily wage by the normal hours to get the hourly rate, multiply by the overtime rate (2× under factory law) and by the overtime hours."),
            ("How is overtime calculated on a monthly salary?", "Divide the monthly salary by the working days in the month (many use 26) to get the daily wage, then by the normal hours to get the hourly rate, then multiply by the overtime rate and hours."),
            ("What is the overtime rate in India?", "For workers covered by factory law, overtime is paid at twice the ordinary rate of wages. For other workers, follow your state rules and your agreement."),
        ],
        "shot": ("05_worker_calendar", "Overtime and shifts on a worker's calendar"),
        "related": [G_OT, R_PAY, G_SAL, R_SURAT],
    },
    {
        "slug": "labour-contractor-payroll", "nav": "Payroll app for labour contractors",
        "title": "Payroll App for Labour Contractors: Sites & Reports | Shramlekha",
        "desc": "Payroll app for labour contractors: attendance and wages per site, upad, payments, client receipts, expenses and profit per site. Free for 2 sites.",
        "kicker": "For contractors", "h1": "Payroll App for Labour Contractors",
        "lead": "Many sites, many gangs, one phone. See what every site costs and earns.",
        "answer": f"<p><strong>{APP} is a payroll app for labour contractors.</strong> Make a project for each site; mark hajri, overtime and piece work per site; note upad and payments; record what the client paid and what you spent; and see each site's real profit, with monthly reports and Excel export.</p>",
        "body": """<h2>Run every site from one app</h2>
<ul>
<li><strong>A project per site</strong> with its own workers, khata and reports, or move a worker between sites.</li>
<li><strong>Daily, piece-rate and contract pay</strong>: for example tile or plaster work per square foot.</li>
<li><strong>Client payments and site expenses</strong>, so you see the real profit of each site.</li>
<li><strong>Monthly and site-wise reports</strong> with Excel export for your accountant.</li>
<li><strong>Supervisors</strong> (Business plan) who mark attendance only for their own site, with your approval.</li>
</ul>
<h2>Example: one month, two sites</h2>
<table><thead><tr><th>Site</th><th class="num">Wages</th><th class="num">Expenses</th><th class="num">Client paid</th><th class="num">Profit</th></tr></thead><tbody>
<tr><td>Residential – Adajan</td><td class="num">₹3,42,000</td><td class="num">₹48,500</td><td class="num">₹4,60,000</td><td class="num">₹69,500</td></tr>
<tr><td>Shop fit-out – Varachha</td><td class="num">₹1,18,600</td><td class="num">₹22,000</td><td class="num">₹1,55,000</td><td class="num">₹14,400</td></tr>
</tbody></table>
<h2>The muster roll, done for you</h2>
<p>Shramlekha keeps the attendance, wages and payments that a contractor's muster roll and wage register need. See the <a href="/ShramlekhaApp/guides/labour-muster-roll-format/">muster roll format for contractors</a>.</p>""",
        "faq": [
            ("Can I manage many sites?", "Yes. The free plan covers 2 sites (projects); Pro removes the limit."),
            ("Can I track what the client paid me?", "Yes. Record client payments and site expenses in each project to see its real profit."),
            ("Can my supervisors use it?", "On the Business plan, invite supervisors, choose which sites they see, and approve their entries. Team sync is end-to-end encrypted."),
        ],
        "shot": ("01_home", "All sites in Shramlekha"),
        "related": [G_MUSTER, R_ATT, R_PAY, R_UPAD],
    },
    {
        "slug": "surat-textile-payroll", "nav": "Surat textile & diamond units",
        "title": "Payroll & Attendance App for Surat Textile Units | Shramlekha",
        "desc": "Payroll for Surat textile, powerloom, embroidery and diamond units: 12-hour shifts, overtime, extra machines, piece rate and Gujarati salary slips.",
        "kicker": "Surat · સુરત", "h1": "Payroll & Labour Attendance App for Surat Textile Units",
        "lead": "Shifts, looms, machines, piece rate and upad, the way Surat's units actually pay.",
        "answer": f"<p><strong>{APP} is built for Surat's textile, powerloom, embroidery and diamond units.</strong> It handles day and night shifts of any length, overtime, extra machines run by one worker, piece rate, and upad, and makes salary slips in Gujarati, Hindi or English, so karigar from Gujarat, Odisha, UP or Bihar can all read theirs.</p>",
        "body": """<h2>What makes Surat payroll different</h2>
<ul>
<li><strong>12-hour shifts</strong>, day and night, and double shifts.</li>
<li><strong>One worker, several machines</strong>: extra machines are paid extra.</li>
<li><strong>Piece rate</strong> for embroidery, folding, checking and diamond work.</li>
<li><strong>Upad every week</strong> and settlement at month end.</li>
<li><strong>Workers from many states</strong>, so slips are needed in more than one language.</li>
</ul>
<h2>How Shramlekha handles it</h2>
<table><thead><tr><th>Situation</th><th>In Shramlekha</th></tr></thead><tbody>
<tr><td>12-hour day or night shift</td><td>Set the shift length; overtime counts beyond it</td></tr>
<tr><td>Double shift</td><td>Mark the extra shift on that day</td></tr>
<tr><td>Running 2–4 looms or heads</td><td>Enter extra machines; paid at your rate</td></tr>
<tr><td>Piece work</td><td>Enter units; paid at the piece rate</td></tr>
<tr><td>Attendance cards for 100+ workers</td><td>Scan them with AI (Business plan) and check each card</td></tr>
</tbody></table>
<h2>Month-end in minutes</h2>
<p>Factory projects (Pro) include a monthly pay sheet, days, overtime hours, machines, rate, upad and balance for every worker, with Excel export and Excel register import.</p>
<p lang="gu-IN">ગુજરાતીમાં: <a href="/ShramlekhaApp/gu/">મજૂર ખાતું: હાજરી અને પગાર એપ</a></p>""",
        "faq": [
            ("Does it support 12-hour shifts?", "Yes. Set the shift length to 12 hours (or any length) and overtime is counted beyond it."),
            ("Can it pay extra for extra machines?", "Yes. Record extra machines run in a shift and they are paid at the rate you set."),
            ("Can it read our attendance cards?", "On the Business plan, Shramlekha's AI reads attendance cards and registers. In a real test it read 20 workers' cards for a full month in 50 seconds; you check every card before saving."),
        ],
        "shot": ("09_payroll", "Monthly pay sheet for a factory in Shramlekha"),
        "related": [G_SURAT, R_OT, G_OT, R_PAY],
    },
    {
        "slug": "farm-labour-attendance", "nav": "Farm labour attendance",
        "title": "Farm Labour Attendance & Wages App for Farmers | Shramlekha",
        "desc": "Khet majdoor hajri and pagar app: daily farm labour attendance, harvest piece rate, upad and payments. Works offline in Hindi and Gujarati. Free.",
        "kicker": "For farmers · किसान · ખેડૂત", "h1": "Farm Labour Attendance & Wages App for Farmers",
        "lead": "Khet majdoor ki hajri, kataai ka hisaab aur upad, bina internet, apne phone mein.",
        "answer": f"<p><strong>{APP} helps farmers keep farm labour accounts.</strong> Mark daily attendance of khet majdoor, pay by the day or by the piece (per bag, quintal, row or acre), note upad, and see each worker's balance. It works without internet in the field, in Hindi, Gujarati and English.</p>",
        "body": """<h2>Farm labour, the way it really works</h2>
<ul>
<li><strong>Daily labour</strong> for sowing, weeding and spraying, full day or half day.</li>
<li><strong>Seasonal gangs</strong> at harvest, often through a mukadam (gang leader).</li>
<li><strong>Piece work</strong> such as picking per kg, cutting per acre or loading per bag.</li>
<li><strong>Advances</strong> given before the season, recovered at harvest.</li>
</ul>
<h2>One khata per farm</h2>
<p>Make a project for each farm or crop season. Every worker's days, piece work, upad and payments are in one place, and you can see the labour cost of the season at the end.</p>
<h2>Works in the field</h2>
<p>No network in the field? Shramlekha works fully offline, and your records stay encrypted on your phone.</p>""",
        "faq": [
            ("Can I pay farm labour by piece rate?", "Yes. Pay per kg, bag, quintal, row or acre as piece rate, or by the day."),
            ("Does it work without internet in the field?", "Yes. Shramlekha works fully offline."),
            ("Can I use it in Hindi or Gujarati?", "Yes, the whole app and slips are in Hindi, Gujarati and English."),
        ],
        "shot": ("03_attendance", "Marking daily attendance in Shramlekha"),
        "related": [R_HAJRI, R_UPAD, R_ATT, G_SAL],
    },
]

GUIDES_INDEX = {
    "title": "Labour Salary, Upad, Muster Roll & Payslip Guides | Shramlekha",
    "desc": "Free guides for Indian employers: labour salary format, upad khata, muster roll, overtime calculation, payslip format and Surat unit payroll.",
    "kicker": "Free guides", "h1": "Guides for paying workers the right way",
    "lead": "Formats, formulas and examples for contractors, factories, shops and farmers, with free templates.",
}

GUIDES = [
    {
        "slug": "labour-salary-calculation-format", "nav": "Labour salary calculation format", "icon": "chart", "ic": "",
        "title": "Labour Salary Calculation Format (Excel + Example)",
        "desc": "Labour salary calculation format with formula and example: days, half days, overtime, piece work, upad deduction and net pay. Free Excel template.",
        "kicker": "Guide · Salary", "h1": "Labour Salary Calculation Format in Excel and App",
        "lead": "The one formula behind every labour salary, with a worked example and a free template.",
        "answer": """<p><strong>Net pay = (full days × daily rate) + (half days × daily rate ÷ 2) + overtime pay + piece-work pay − upad (advances) − payments already made.</strong> For a monthly salary, the daily rate is the monthly salary ÷ working days in the month.</p>""",
        "body": """<h2>The columns you need</h2>
<table><thead><tr><th>Column</th><th>What goes in it</th></tr></thead><tbody>
<tr><td>Worker name</td><td>As the worker knows it; add mobile number if you share slips</td></tr>
<tr><td>Rate</td><td>Daily rate, or monthly salary, or piece rate</td></tr>
<tr><td>Full days (P)</td><td>Days marked present</td></tr>
<tr><td>Half days (H)</td><td>Days marked half day</td></tr>
<tr><td>Overtime hours</td><td>Total OT hours in the month</td></tr>
<tr><td>Piece units</td><td>Sq ft, pieces, metres, bags…</td></tr>
<tr><td>Gross pay</td><td>Days + half days + OT + piece work</td></tr>
<tr><td>Upad</td><td>All advances in the month</td></tr>
<tr><td>Net pay</td><td>Gross − upad − payments already made</td></tr>
</tbody></table>
<h2>Worked example (daily wage)</h2>
<table><tbody>
<tr><td>Daily rate</td><td class="num">₹650</td></tr>
<tr><td>Full days: 24 × ₹650</td><td class="num">₹15,600</td></tr>
<tr><td>Half days: 2 × ₹325</td><td class="num">₹650</td></tr>
<tr><td>Overtime: 12 h × (₹650 ÷ 8 × 2)</td><td class="num">₹1,950</td></tr>
<tr><td><strong>Gross pay</strong></td><td class="num"><strong>₹18,200</strong></td></tr>
<tr><td>Upad taken (5 Dec, 18 Dec)</td><td class="num">−₹4,000</td></tr>
<tr class="total"><td>Net pay</td><td class="num">₹14,200</td></tr>
</tbody></table>
<h2>Excel formulas</h2>
<p>If your columns are B = rate, C = full days, D = half days, E = OT hours, F = normal hours, G = upad:</p>
<ul>
<li>Gross: <code>=B2*C2 + B2/2*D2 + B2/F2*2*E2</code></li>
<li>Net: <code>=H2 - G2</code> (where H is gross)</li>
</ul>
<p><a class="dl" href="/ShramlekhaApp/assets/templates/labour-salary-sheet.csv" download>⬇ Download the salary sheet template (opens in Excel)</a></p>
<h2>The faster way</h2>
<p>Excel still needs you to count the days from the register. In Shramlekha you mark hajri and upad as they happen, and the net pay is ready every day, with a WhatsApp slip for each worker.</p>""" + LAW_NOTE,
        "faq": [
            ("How do I calculate salary for half days?", "Pay half the daily rate for each half day. For monthly staff, first get the daily rate by dividing the monthly salary by the working days in the month."),
            ("Should upad be deducted before or after overtime?", "Work out the full gross pay first (days, half days, overtime and piece work), then take off upad and payments already made."),
        ],
        "shot": ("09_payroll", "Monthly salary sheet in Shramlekha"),
        "related": [R_PAY, G_OT, G_SLIP, R_OT],
    },
    {
        "slug": "upad-advance-khata-for-workers", "nav": "How to maintain an upad khata", "icon": "wallet", "ic": "s",
        "title": "How to Maintain an Upad / Advance Khata for Workers",
        "desc": "How to maintain an upad (advance) khata for workers: what to write, a ready format, how to deduct advances from wages, and how to avoid disputes.",
        "kicker": "Guide · Upad", "h1": "How to Maintain an Upad / Advance Khata for Workers",
        "lead": "A clean upad khata ends month-end arguments. Here is exactly what to write and how to settle it.",
        "answer": """<p><strong>Write every upad on the day you give it: date, worker, amount, cash or UPI, and who gave it.</strong> Keep a running balance per worker (earned − upad − payments), take the advance off the next payment, and show the deduction on the salary slip.</p>""",
        "body": """<h2>Five rules for a dispute-free upad khata</h2>
<ol>
<li><strong>Write it the same day.</strong> Memory is the main cause of disputes.</li>
<li><strong>One line per upad:</strong> date, worker, amount, mode (cash / UPI) and who gave it.</li>
<li><strong>Keep a running balance</strong> for each worker, not just a list of advances.</li>
<li><strong>Show it on the slip:</strong> every deduction listed, so the worker can check.</li>
<li><strong>Never overwrite.</strong> If an entry was wrong, correct it and keep the old one visible.</li>
</ol>
<h2>Upad khata format</h2>
<table><thead><tr><th>Date</th><th>Worker</th><th class="num">Upad</th><th>Mode</th><th>Given by</th><th class="num">Advance balance</th></tr></thead><tbody>
<tr><td>03-12</td><td>Ramesh</td><td class="num">₹1,000</td><td>Cash</td><td>Self</td><td class="num">₹1,000</td></tr>
<tr><td>09-12</td><td>Ramesh</td><td class="num">₹1,500</td><td>UPI</td><td>Supervisor</td><td class="num">₹2,500</td></tr>
<tr><td>31-12</td><td>Ramesh</td><td class="num">−₹2,500</td><td>Adjusted in salary</td><td>-</td><td class="num">₹0</td></tr>
</tbody></table>
<h2>Big advances spread over months</h2>
<p>For a large advance (for a wedding or a festival), agree with the worker how much to take off each month and write it down. Take only what you agreed, and keep the remaining balance visible.</p>
<h2>Doing it in Shramlekha</h2>
<p>Tap the worker, choose upad, enter the amount, or say “Ramesh upad 500”. The advance balance updates, is taken off the next payment, and appears on the salary slip. Every change is kept in the history.</p>""",
        "faq": [
            ("What is the difference between upad and payment?", "Upad is money given before the wage is due. A payment settles wages already earned. Both reduce what you still owe."),
            ("Can a worker take more upad than he has earned?", "It happens, especially before festivals. The worker's balance then shows that the worker owes you, and it is recovered from later wages."),
        ],
        "shot": ("07_entries", "Upad and payment entries in Shramlekha"),
        "related": [R_UPAD, G_SAL, G_SLIP, R_HAJRI],
    },
    {
        "slug": "labour-muster-roll-format", "nav": "Muster roll format for contractors", "icon": "calendar", "ic": "c",
        "title": "Labour Muster Roll Format for Contractors + Free Template",
        "desc": "Labour muster roll format for contractors: the columns, attendance codes (P, A, H, OT), a sample and a free Excel template.",
        "kicker": "Guide · Muster roll", "h1": "Labour Muster Roll Format for Contractors",
        "lead": "What a muster roll must show, how to mark it, and a free template you can print or open in Excel.",
        "answer": """<p><strong>A muster roll is the daily attendance register of workers.</strong> For each worker it lists name, father's or husband's name, gender, work type and wage rate, then one column for each day of the month marked P (present), A (absent), H (half day) or with overtime hours, and the total days at the end.</p>""",
        "body": """<h2>Columns in a contractor's muster roll</h2>
<ol>
<li>Serial number</li>
<li>Worker name and father's / husband's name</li>
<li>Gender and age</li>
<li>Type of work (mason, helper, carpenter…)</li>
<li>Wage rate</li>
<li>Days 1 to 31: P, A, H, and OT hours</li>
<li>Total days present, half days and overtime hours</li>
<li>Signature or thumb impression (on paper registers)</li>
</ol>
<h2>Attendance codes</h2>
<table><thead><tr><th>Code</th><th>Meaning</th></tr></thead><tbody>
<tr><td>P</td><td>Present, full day</td></tr><tr><td>H</td><td>Half day</td></tr><tr><td>A</td><td>Absent</td></tr>
<tr><td>P+2</td><td>Present with 2 hours overtime</td></tr><tr><td>W</td><td>Weekly off</td></tr>
</tbody></table>
<p>The older Contract Labour rules called this register the muster roll (alongside a register of wages and wage slips). India's new labour codes simplify these registers, so check the current format that applies to you.</p>
<p><a class="dl" href="/ShramlekhaApp/assets/templates/labour-muster-roll.csv" download>⬇ Download the muster roll template (opens in Excel)</a></p>
<h2>Keep the muster roll on your phone</h2>
<p>In Shramlekha the muster roll fills itself as you mark hajri each day. Every worker's month is on a calendar, totals are always up to date, and the monthly sheet exports to Excel. Supervisors can mark their own site on the Business plan.</p>""" + LAW_NOTE,
        "faq": [
            ("What is a muster roll?", "A muster roll is a register of daily attendance of workers, with one row per worker and one column per day of the month."),
            ("Who has to keep a muster roll?", "Employers and contractors who employ workers are generally required to keep attendance and wage records. The exact form depends on the law that applies to you; check the current rules."),
        ],
        "shot": ("05_worker_calendar", "A worker's month calendar in Shramlekha"),
        "related": [R_CON, R_ATT, G_SAL, G_SLIP],
    },
    {
        "slug": "overtime-calculation-factory-workers-india", "nav": "Overtime calculation in India", "icon": "clock", "ic": "g",
        "title": "Overtime Calculation for Factory Workers in India",
        "desc": "How overtime is calculated for factory workers in India: when it starts, the 2× rule, the formula for daily and monthly wages, and an example.",
        "kicker": "Guide · Overtime", "h1": "Overtime Calculation for Factory Workers in India",
        "lead": "When overtime starts, what rate to pay, and the exact formula, with an example.",
        "answer": """<p><strong>A factory worker who works more than 9 hours in a day or 48 hours in a week is paid overtime at twice the ordinary rate of wages.</strong> Overtime pay = (ordinary daily wage ÷ normal daily hours) × 2 × overtime hours. The ordinary rate includes basic wage and allowances, but not bonus or overtime.</p>""",
        "body": """<h2>When does overtime start?</h2>
<p>India's Factories Act set the limits at 9 hours a day and 48 hours a week, with overtime at twice the ordinary rate for work beyond them. The new Occupational Safety, Health and Working Conditions Code keeps overtime at twice the normal rate. Your state may set its own details, so check the current rules.</p>
<h2>The formula</h2>
<ol>
<li><strong>Daily wage:</strong> for monthly staff, monthly wage ÷ working days in the month (often 26).</li>
<li><strong>Hourly rate:</strong> daily wage ÷ normal hours per day.</li>
<li><strong>Overtime rate:</strong> hourly rate × 2.</li>
<li><strong>Overtime pay:</strong> overtime rate × overtime hours.</li>
</ol>
<h2>Example: monthly salary</h2>
<table><tbody>
<tr><td>Monthly wage</td><td class="num">₹15,600</td></tr>
<tr><td>Daily wage (÷ 26)</td><td class="num">₹600</td></tr>
<tr><td>Hourly rate (÷ 8)</td><td class="num">₹75</td></tr>
<tr><td>Overtime rate (× 2)</td><td class="num">₹150</td></tr>
<tr class="total"><td>Overtime pay for 20 hours</td><td class="num">₹3,000</td></tr>
</tbody></table>
<h2>12-hour shifts</h2>
<p>Many units run 12-hour shifts. If the normal day is 8 hours, the last 4 hours of each 12-hour shift are overtime. Record the shift length and the hours beyond it, so the worker's slip shows them clearly.</p>
<p>Try the <a href="/ShramlekhaApp/overtime-calculator/">free overtime calculator</a>, or let Shramlekha add overtime automatically every day.</p>""" + LAW_NOTE,
        "faq": [
            ("Is overtime paid at double rate in India?", "For workers covered by factory law, yes: overtime is paid at twice the ordinary rate of wages."),
            ("How many overtime hours are allowed?", "Overtime hours are limited by law and differ by state and industry; check the current limits for your state."),
        ],
        "shot": ("05_worker_calendar", "Overtime on a worker's calendar in Shramlekha"),
        "related": [R_OT, R_SURAT, G_SAL, G_SURAT],
    },
    {
        "slug": "labour-payslip-format", "nav": "Payslip format for labour", "icon": "whatsapp", "ic": "g",
        "title": "Payslip Format for Labour & Daily-Wage Workers (Sample)",
        "desc": "Simple salary slip format for labour and daily-wage workers: what to include, a sample, Hindi and Gujarati terms, and sending it on WhatsApp.",
        "kicker": "Guide · Payslip", "h1": "Payslip Format for Labour and Daily-Wage Workers",
        "lead": "A one-page slip the worker can read and check, and you can send on WhatsApp.",
        "answer": """<p><strong>A labour payslip should show:</strong> employer and worker name, the period, days present and half days, overtime hours, rate, gross pay, every deduction (upad, payments already made), and the net amount paid, with the date and mode of payment.</p>""",
        "body": """<h2>Sample payslip</h2>
<table><tbody>
<tr><th colspan="2">Sharma Constructions · Salary slip · December 2026</th></tr>
<tr><td>Worker</td><td>Ramesh Kumar (Mason)</td></tr>
<tr><td>Days present / half days</td><td>24 / 2</td></tr>
<tr><td>Daily rate</td><td class="num">₹650</td></tr>
<tr><td>Wages for days</td><td class="num">₹16,250</td></tr>
<tr><td>Overtime (12 h)</td><td class="num">₹1,950</td></tr>
<tr><td><strong>Gross</strong></td><td class="num"><strong>₹18,200</strong></td></tr>
<tr><td>Upad (5 Dec, 18 Dec)</td><td class="num">−₹4,000</td></tr>
<tr class="total"><td>Net paid (31 Dec, UPI)</td><td class="num">₹14,200</td></tr>
</tbody></table>
<h2>The same words in Hindi and Gujarati</h2>
<table><thead><tr><th>English</th><th>हिन्दी</th><th>ગુજરાતી</th></tr></thead><tbody>
<tr><td>Salary slip</td><td>सैलरी स्लिप / पगार पर्ची</td><td>પગાર સ્લિપ</td></tr>
<tr><td>Days present</td><td>हाज़िर दिन</td><td>હાજર દિવસ</td></tr>
<tr><td>Half day</td><td>आधा दिन</td><td>અડધો દિવસ</td></tr>
<tr><td>Overtime</td><td>ओवरटाइम</td><td>ઓવરટાઈમ</td></tr>
<tr><td>Advance</td><td>उपाड़ / एडवांस</td><td>ઉપાડ</td></tr>
<tr><td>Net paid</td><td>कुल भुगतान</td><td>ચૂકવેલ રકમ</td></tr>
</tbody></table>
<h2>Why send slips at all?</h2>
<p>A slip settles questions before they become fights, builds trust with good workers, and is the record you need if there is ever a dispute. Labour laws generally expect employers to give wage slips.</p>
<h2>Send it on WhatsApp in one tap</h2>
<p>Shramlekha makes this slip as a PDF from the attendance and upad you already entered, in English, Hindi or Gujarati, and shares it on WhatsApp.</p>""" + LAW_NOTE,
        "faq": [
            ("Can a payslip be sent on WhatsApp?", "Yes. A PDF slip shared on WhatsApp is easy for workers to keep and show. Keep your own copy too."),
            ("Do daily-wage workers need a payslip?", "It is good practice for every worker and is generally expected by labour law. A short slip per payment or per month is enough."),
        ],
        "shot": ("04_worker", "A worker's khata and balance in Shramlekha"),
        "related": [R_PAY, G_SAL, G_UPAD, R_HAJRI],
    },
    {
        "slug": "surat-textile-diamond-payroll", "nav": "Payroll for Surat textile & diamond units", "icon": "factory", "ic": "",
        "title": "Payroll for Surat Textile & Diamond Units: Shifts & Piece Rate",
        "desc": "How to run payroll for Surat textile, powerloom, embroidery and diamond units: 12-hour shifts, overtime, extra machines, piece rate and upad.",
        "kicker": "Guide · Surat", "h1": "Payroll for Surat Textile and Diamond Units",
        "lead": "Shifts, looms, heads, pieces and upad, a practical way to keep it all right.",
        "answer": """<p><strong>Surat unit payroll usually combines four things:</strong> shift attendance (often 12-hour day and night shifts), overtime beyond the normal hours, extra pay for running more machines or heads, and piece rate, less weekly upad, settled at month end with a slip the worker can read.</p>""",
        "body": """<h2>Powerloom and embroidery units</h2>
<ul>
<li>Shift attendance, day and night, with double shifts marked separately.</li>
<li>Extra pay when one worker runs more machines than the standard.</li>
<li>Overtime counted beyond the normal hours in the shift.</li>
</ul>
<h2>Diamond units</h2>
<ul>
<li>Piece rate per stone or per lot for cutting and polishing.</li>
<li>Monthly staff for checking, assorting and office work.</li>
<li>Advances before festivals, recovered over the following months.</li>
</ul>
<h2>Example: one loom worker, one month</h2>
<table><tbody>
<tr><td>26 shifts × ₹600</td><td class="num">₹15,600</td></tr>
<tr><td>Extra machines: 26 shifts × 2 × ₹40</td><td class="num">₹2,080</td></tr>
<tr><td>Overtime 14 h × ₹150</td><td class="num">₹2,100</td></tr>
<tr><td><strong>Gross</strong></td><td class="num"><strong>₹19,780</strong></td></tr>
<tr><td>Weekly upad (4 × ₹1,500)</td><td class="num">−₹6,000</td></tr>
<tr class="total"><td>Net pay</td><td class="num">₹13,780</td></tr>
</tbody></table>
<h2>Attendance cards for the whole unit</h2>
<p>Many units still use printed attendance cards. On the Business plan, Shramlekha's AI reads them, present, half day, double shifts, extra machines and advances, and shows each card to check before saving. Factory projects (Pro) give you a monthly pay sheet with Excel export and Excel register import.</p>""" + LAW_NOTE,
        "faq": [
            ("Can Shramlekha read attendance cards?", "Yes, on the Business plan. In a real test it read 20 workers' cards for a full month in 50 seconds; every card is shown for you to check."),
            ("Can slips be in Gujarati and Hindi?", "Yes. Each worker's slip can be in English, Hindi or Gujarati."),
        ],
        "shot": ("09_payroll", "Factory pay sheet in Shramlekha"),
        "related": [R_SURAT, G_OT, R_OT, G_SAL],
    },
]

SUPPORT = {
    "slug": "support", "nav": "Support",
    "title": "Shramlekha Support – Help, Contact and Common Questions",
    "desc": "Get help with Shramlekha (Majdoor Khata): contact support by email, back up and restore, team invites, subscriptions and common questions.",
    "kicker": "Support", "h1": "How can we help?",
    "lead": "Write to us any time, in English, Hindi or Gujarati.",
    "answer": """<p><strong>Email:</strong> <a href="mailto:sahastrastack@gmail.com?subject=Shramlekha%20support">sahastrastack@gmail.com</a><br>
Tell us your phone model, the app version (shown in Settings) and what happened. Please do not send passwords or backup files.</p>""",
    "body": """<h2>Backups and moving to a new phone</h2>
<p>Shramlekha keeps your records on your phone, encrypted. Make a backup from Settings › Backup and keep it on your phone or wherever you choose (for example iCloud Drive, Google Drive or your computer). On the new phone, install Shramlekha and restore that backup. We never store your backups on our servers, so we cannot recover data you have not backed up.</p>
<h2>Team invites</h2>
<p>Got an invite link? Open it on your phone. If the app is not installed, install it first and tap the link again, or open Settings › Team › Join a team and enter the code.</p>
<h2>Subscriptions</h2>
<p>Pro and Business are in-app subscriptions. To cancel or change, use your App Store account settings (iPhone) or Google Play › Subscriptions (Android). Cancel at least 24 hours before the period ends to avoid the next charge.</p>
<h2>Common questions</h2>""",
    "faq": [
        ("A worker's balance looks wrong.", "Open the worker and check the month calendar and entries. Every change is kept in the change history, so you can see what changed and when."),
        ("How do I change the language?", "Open Settings and choose Language. The app, slips and reports switch to English, Hindi or Gujarati."),
        ("How do I delete my data?", "Delete the projects in the app, or delete the app to remove everything on the phone. If you created an account, delete it in the app under Settings › Team › Delete account, or write to us and we will delete it."),
    ],
    "related": [R_HOME, ("Privacy Policy", f"{B}/privacy/"), ("Terms of Use", f"{B}/terms/"), ("Guides", f"{B}/guides/")],
}

TEMPLATES = {
    "labour-salary-sheet.csv": (
        "Worker,Rate (daily),Full days,Half days,Normal hours per day,Overtime hours,Gross pay,Upad,Payments already made,Net pay\n"
        "Ramesh Kumar,650,24,2,8,12,=B2*C2+B2/2*D2+B2/E2*2*F2,4000,0,=G2-H2-I2\n"
        "Suresh Patel,600,26,0,8,0,=B3*C3+B3/2*D3+B3/E3*2*F3,2000,5000,=G3-H3-I3\n"
    ),
    "labour-muster-roll.csv": (
        "S.No,Worker name,Father's/Husband's name,Gender,Work,Rate," + ",".join(str(d) for d in range(1, 32)) +
        ",Days present,Half days,OT hours\n"
        "1,Ramesh Kumar,Mahesh Kumar,M,Mason,650," + ",".join(["P"] * 5 + ["H"] + ["W"] + ["P+2"] + ["P"] * 23) + ",,,\n"
        "2,Sunita Devi,Raju,F,Helper,450," + ",".join((["P"] * 6 + ["W"]) * 4 + ["P", "A", "P"]) + ",,,\n"
    ),
}
