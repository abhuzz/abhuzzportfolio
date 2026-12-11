# United States, United Kingdom and international pages. American and British wording are written separately.
# Keep true to the app: screens are in English, Hindi and Gujarati; amounts can be shown in USD or GBP;
# there is no hourly wage type (hours are paid from a day rate); overtime is counted day by day; it is not
# a clock-in system, and it does no payroll tax or legal compliance. No prices: show what the App Store shows.

B = "/ShramlekhaApp"


def calc(kind, cur, labels):
    """A small calculator. assets/site.js does the arithmetic; the page also gives a worked example in text."""
    rows = "".join(
        f'<label for="c-{i}">{lab}</label><input id="c-{i}" data-k="{key}" type="number" inputmode="decimal" min="0" step="any" value="{val}">'
        for i, (key, lab, val) in enumerate(labels["fields"]))
    outs = "".join(f'<div><span>{lab}</span><b data-o="{key}">-</b></div>' for key, lab in labels["outs"])
    return (f'<form class="calc" data-calc="{kind}" data-cur="{cur}" onsubmit="return false">'
            f'<h2>{labels["h"]}</h2><div class="calc-in">{rows}</div><div class="calc-out" aria-live="polite">{outs}</div>'
            f'<p class="calc-note">{labels["note"]}</p></form>')


def day_calc(cur, spell):
    return calc("day", cur, {"h": f"{spell['day_h']}", "fields": [
        ("rate", "Day rate", spell["day_rate"]), ("shift", "Hours in a standard day", 8),
        ("hours", "Hours actually worked", 10), ("mult", "Overtime rate (times)", 1.5)],
        "outs": [("regular", "Regular pay"), ("ot", "Overtime pay"), ("total", "Pay for the day")],
        "note": "Hours up to the standard day are paid in proportion; hours beyond it are overtime."})


def hourly_calc(cur, rate):
    return calc("hourly", cur, {"h": "Hourly pay and overtime calculator", "fields": [
        ("rate", "Hourly rate", rate), ("reg", "Regular hours", 40), ("oth", "Overtime hours", 5), ("mult", "Overtime rate (times)", 1.5)],
        "outs": [("regular", "Regular pay"), ("ot", "Overtime pay"), ("total", "Total before deductions")],
        "note": "Gross pay only. Taxes and other deductions are not worked out."})


def labor_calc(cur, spell, rate):
    return calc("labor", cur, {"h": spell, "fields": [
        ("workers", "Workers", 6), ("rate", "Average day rate", rate), ("days", "Days", 10),
        ("oth", "Overtime hours in total", 20), ("shift", "Hours in a standard day", 8), ("mult", "Overtime rate (times)", 1.5)],
        "outs": [("regular", "Day-rate cost"), ("ot", "Overtime cost"), ("total", "Total wage cost")],
        "note": "Wages only: it does not include taxes, insurance, materials or equipment."})


# ---------------------------------------------------------------- market home pages

# The full US and UK home pages are in content_us_uk.py; these are the few facts the page frame needs.
US = {"code": "en-us", "lang": "en-US", "country": "United States", "cta": "Get started free",
      "desc": "Track worker attendance, daily work hours, day rates, overtime, advances and payments. A simple workforce record app for small businesses and contractors."}

GB = {"code": "en-gb", "lang": "en-GB", "country": "United Kingdom", "cta": "Get started free",
      "desc": "Record staff attendance, working hours, day rates, overtime and payments. Simple workforce records for UK small businesses and contractors."}

GLOBAL = {
    "code": "en", "lang": "en", "og_locale": "en_US", "country": "International",
    "title": "Worker Attendance, Daily Wage & Workforce App | Shramlekha",
    "desc": "Track attendance, daily wages, hours worked and worker payments in one simple app for small businesses and contractors. Choose your country.",
    "pill": "For small businesses everywhere",
    "h1": "Worker attendance, daily wage and workforce records",
    "lead": "Track attendance, calculate daily wages, manage worker payments and organize workforce records in one simple application. Choose your country for local wording and examples.",
    "cta": "Get started free", "cta2": "Choose your country",
    "chips": ["Free to start", "Works offline", "No ads"],
    "def_h": "From daily attendance to monthly wage calculations",
    "def_p": "Shramlekha is designed for small businesses, contractors, factories, workshops, shops, stores and warehouses. It keeps records; it is not a statutory payroll, tax or HR compliance system.",
    "feat_h": "What you can record",
    "features": [
        ("calendar", "", "Attendance", "Present, half day, absent and a month calendar for each worker."),
        ("clock", "c", "Hours and overtime", "Hours worked in a day, paid pro rata, with overtime."),
        ("wallet", "s", "Payments", "Advances, payments and the balance still owed."),
        ("chart", "", "Money in and out", "Costs, client payments and wages for each project."),
    ],
    "countries": [(f"{B}/", "India", "English, with हिन्दी and ગુજરાતી pages"), (f"{B}/en-us/", "United States", "Attendance, work hours and labor cost"), (f"{B}/en-gb/", "United Kingdom", "Staff attendance, timesheets and day rates")],
    "soon": "Coming soon to the App Store.",
}

# ---------------------------------------------------------------- topic pages

US_SPELL = {"day_h": "Daily pay calculator", "day_rate": 160}
GB_SPELL = {"day_h": "Day rate and overtime calculator", "day_rate": 130}

TOPICS = {
    "us": [
        {"slug": "daily-wage-calculator", "pair": "daily-wage", "nav": "Daily wage calculator",
         "title": "Daily Wage Calculator with Overtime | Shramlekha",
         "desc": "Work out a day's pay from a day rate, hours worked and overtime. Free calculator for small businesses and contractors.",
         "h1": "Daily Wage Calculator", "lead": "Enter the day rate and the hours. See the regular pay, the overtime and the total.",
         "calc": day_calc("USD", US_SPELL),
         "body": """<h2>How the figure is worked out</h2><p>With a $160 day rate and an 8 hour day, one hour is worth $20. A 10 hour day at 1.5 times overtime is $160 plus 2 hours at $30, which is $220. A 6 hour day is $120.</p>
<h2>When a day rate hides a problem</h2><p>Paying by the day does not by itself remove overtime duties. Federal rules for many employees are based on the 40-hour week, and some states add daily rules. Use this figure for your records and check what applies to you.</p>
<h2>Doing it for a whole crew</h2><p>In Shramlekha you set each worker's rate once, enter hours only on the days that differ from a normal day, and the month's total builds up with advances and payments taken off.</p>""",
         "faq": [("How do I calculate daily pay with overtime?", "Divide the day rate by the standard hours to get an hourly figure, multiply the extra hours by that figure times the overtime rate, and add the day rate.")]},
        {"slug": "hourly-pay-calculator", "pair": "hourly-pay", "nav": "Hourly pay calculator",
         "title": "Hourly Pay and Overtime Calculator | Shramlekha",
         "desc": "Calculate gross pay from an hourly rate, regular hours and overtime hours. Simple and free.",
         "h1": "Hourly Pay and Overtime Calculator", "lead": "For a worker paid by the hour: regular pay, overtime pay and the total before deductions.",
         "calc": hourly_calc("USD", 18),
         "body": """<h2>Example week</h2><p>At $18 an hour, 40 regular hours is $720. Five overtime hours at 1.5 times is $135. Gross pay is $855.</p>
<h2>Keeping hourly workers in Shramlekha</h2><p>The app stores a day rate, not an hourly rate. For an 8 hour day, enter 8 times the hourly rate ($144 for $18), then record the hours worked each day. Overtime is counted day by day, so weekly overtime needs your own check.</p>""",
         "faq": [("Does this calculate take-home pay?", "No. It gives gross pay. Taxes and deductions are not included.")]},
        {"slug": "employee-attendance-tracker", "pair": "attendance", "nav": "Employee attendance tracker",
         "title": "Employee Attendance Tracker for Small Business | Shramlekha",
         "desc": "A phone-based employee attendance tracker: present, half day, absent, month calendar and edit history. Works offline.",
         "h1": "Employee Attendance Tracker", "lead": "One screen for today, one calendar per person for the month.",
         "body": """<h2>The daily routine</h2><ol><li>Open the job or store.</li><li>Tap <b>All present</b>, then change the people who were out or left early.</li><li>Add hours or overtime only where the day was unusual.</li></ol>
<h2>Settling questions later</h2><p>Open a worker's calendar to see each day, and the history shows who changed an entry and when. On Business, a supervisor can mark attendance for their own site.</p>
<h2>Paper sheet or phone</h2><p>A wall sheet is easy to start and hard to total. A phone record totals itself and can be backed up. If you must keep paper too, Business can scan attendance cards with AI, and you check every card before it is saved.</p>""",
         "faq": [("Can employees clock in from their own phones?", "No. The owner or an invited supervisor records attendance.")]},
        {"slug": "timesheet-management", "pair": "timesheet", "nav": "Timesheet management",
         "title": "Simple Timesheet Records for Small Crews | Shramlekha",
         "desc": "Record daily hours per worker and review monthly timesheet totals with pay. Not a time clock: a supervisor enters the hours.",
         "h1": "Timesheet Management for Small Crews", "lead": "Hours by person and by day, with pay worked out beside them.",
         "body": """<h2>What goes on a record</h2><p>Date, worker, mark (present, half day, absent), hours, overtime hours and an optional second shift.</p>
<h2>A weekly habit that prevents disputes</h2><p>Every Friday, open each worker's calendar with them for one minute and fix mistakes while both of you still remember the week.</p>
<h2>When you need a time clock instead</h2><p>If you need GPS or automatic clock-in, or timesheets that workers submit themselves, choose a dedicated time clock system. Shramlekha is for owner-recorded hours and payments.</p>""",
         "faq": [("Can I export hours?", "Yes. A CSV export of a project's entries is available, and Pro adds Excel reports and a full data export.")]},
        {"slug": "contractor-workforce-management", "pair": "contractor", "nav": "Contractor workforce records",
         "title": "Contractor Workforce Records: Crews, Jobs, Pay | Shramlekha",
         "desc": "Keep each job's crew, attendance, advances, payments and client money together. For small construction and trade contractors.",
         "h1": "Workforce Records for Contractors", "lead": "A project per job, so one crew's cash never gets mixed with another's.",
         "body": """<h2>Set up a job in four steps</h2><ol><li>Create a project for the job.</li><li>Add the crew with their day rates.</li><li>Record attendance daily and advances when you hand over cash.</li><li>Record client payments and material costs on the Money tab.</li></ol>
<h2>What you can answer on Friday</h2><p>What each person is owed, how much cash went out this week, and whether the job is ahead of its costs.</p>
<h2>Independent contractors</h2><p>You can track what you paid them. Shramlekha does not decide how a worker should be classified and does not prepare tax forms.</p>""",
         "faq": [("Can I manage several job sites?", "Yes. The Free plan has 2 projects; Pro and Business have no limit.")]},
        {"slug": "labor-cost-tracking", "pair": "labor-cost", "nav": "Labor cost tracking",
         "title": "Labor Cost Calculator and Tracking | Shramlekha",
         "desc": "Estimate crew labor cost from workers, day rate, days and overtime, then track what you really spent on each job.",
         "h1": "Labor Cost Calculator and Tracking", "lead": "Estimate before you quote, then compare with what happened.",
         "calc": labor_calc("USD", "Crew labor cost calculator", 160),
         "body": """<h2>Example estimate</h2><p>Six workers at $160 for 10 days is $9,600. Twenty overtime hours at $20 times 1.5 adds $600, for $10,200 in wages.</p>
<h2>Add what a quote often misses</h2><p>Employer taxes, insurance, travel and unpaid waiting time are not in this figure. Add them before you price a job.</p>
<h2>Estimate against actual</h2><p>Record the job in Shramlekha and the real wage total builds from attendance, beside material costs and client payments.</p>""",
         "faq": [("What is labor cost?", "In this calculator it means wages and overtime only. Your full cost also includes taxes, insurance and other employment expenses.")]},
        {"slug": "small-business-worker-management", "pair": "small-business", "nav": "Small business worker records",
         "title": "Worker Records for Small Businesses | Shramlekha",
         "desc": "From the first hire: attendance, pay, advances and daily expenses in one app for shops, workshops and home businesses.",
         "h1": "Worker Records for a New Small Business", "lead": "Start the record on the day you hire your first helper, not at tax time.",
         "body": """<h2>Five records worth keeping from day one</h2><ul><li>Who worked and when.</li><li>The agreed rate and the date it started.</li><li>Every advance and payment.</li><li>Daily business spending.</li><li>Money received from customers.</li></ul>
<h2>Why it matters when you grow</h2><p>Clean records make it much easier to move to a payroll provider or accountant: export your data and hand it over.</p>
<h2>What to add alongside</h2><p>Registration, payroll taxes, insurance and employment agreements are outside this app. Talk to an accountant.</p>""",
         "faq": [("Is it suitable for a one-person business with one helper?", "Yes. The Free plan covers it.")]},
    ],
    "uk": [
        {"slug": "daily-wage-calculator", "pair": "daily-wage", "nav": "Day rate calculator",
         "title": "Day Rate Calculator with Overtime (UK) | Shramlekha",
         "desc": "Work out a day's pay from a day rate, hours worked and an agreed overtime rate. Free for small firms and trades.",
         "h1": "Day Rate Calculator", "lead": "For labourers and trades paid by the day: what a short or long day comes to.",
         "calc": day_calc("GBP", GB_SPELL),
         "body": """<h2>Worked example</h2><p>A £130 day rate over 8 hours is £16.25 an hour. A 10 hour day with overtime at 1.5 times comes to £130 plus 2 hours at £24.38, about £178.75. A 6 hour day is £97.50.</p>
<h2>Agree overtime in writing</h2><p>There is no general UK right to a higher overtime rate; it depends on the contract. Average pay must still meet the minimum wage that applies to the worker.</p>
<h2>Across a month</h2><p>Shramlekha keeps each person's rate, applies changes from the date you choose and takes advances off what is owed.</p>""",
         "faq": [("How is a day rate turned into an hourly rate?", "Divide it by the agreed hours in a normal day. £130 over 8 hours is £16.25.")]},
        {"slug": "hourly-pay-calculator", "pair": "hourly-pay", "nav": "Hourly pay calculator",
         "title": "Hourly Pay Calculator for Staff (UK) | Shramlekha",
         "desc": "Calculate gross pay from an hourly rate, basic hours and overtime hours in pounds.",
         "h1": "Hourly Pay Calculator", "lead": "Basic pay, overtime and the gross total for an hourly-paid member of staff.",
         "calc": hourly_calc("GBP", 14),
         "body": """<h2>Worked example</h2><p>At £14 an hour, 40 basic hours is £560. Five overtime hours at 1.5 times is £105, so gross pay is £665.</p>
<h2>Gross, not take-home</h2><p>Tax, National Insurance and pension contributions are not calculated here. Use your payroll software or accountant for payslips.</p>
<h2>Recording hourly staff in Shramlekha</h2><p>Enter the pay for a normal day (hourly rate times hours) as the day rate, then record actual hours.</p>""",
         "faq": [("Does Shramlekha produce statutory payslips?", "No. It produces a PDF statement of days, advances and balance for your records.")]},
        {"slug": "staff-attendance-app", "pair": "attendance", "nav": "Staff attendance app",
         "title": "Staff Attendance App for Small Firms | Shramlekha",
         "desc": "Mark staff attendance on your phone, keep a monthly calendar per person and a history of changes. Works with no signal.",
         "h1": "Staff Attendance App", "lead": "Replace the sheet on the clipboard with a record that totals itself.",
         "body": """<h2>Start of the day</h2><p>Mark everyone present, then adjust half days and absences. It takes seconds for a small team.</p>
<h2>Holiday and sickness</h2><p>You can record days off, but Shramlekha does not work out statutory holiday, sick pay or entitlement.</p>
<h2>More than one location</h2><p>Make a project for each shop, yard or site. On Business, invite a supervisor to mark attendance for their own location.</p>""",
         "faq": [("Does it work offline?", "Yes. Daily records work without any connection.")]},
        {"slug": "timesheet-management", "pair": "timesheet", "nav": "Timesheet management",
         "title": "Timesheet Records for Small Teams (UK) | Shramlekha",
         "desc": "Record working hours per person per day and total them by month, with day-rate pay alongside.",
         "h1": "Timesheet Management", "lead": "Working hours recorded by the person in charge, ready when you invoice or pay.",
         "body": """<h2>One line per person per day</h2><p>Attendance mark, hours worked, overtime and shift. Edits are kept in a history.</p>
<h2>Invoicing a client</h2><p>Group work by project, so the days spent on one client's job are together. Business receipts can carry your business name and VAT number.</p>
<h2>Working time rules</h2><p>Employers have record keeping duties for working hours. This app helps you keep a record; it does not check compliance.</p>""",
         "faq": [("Can workers submit their own timesheets?", "No. The owner or an invited supervisor records the hours.")]},
        {"slug": "contractor-timesheets", "pair": "contractor", "nav": "Contractor timesheets",
         "title": "Contractor Timesheets and Day Records | Shramlekha",
         "desc": "Record days and hours for site workers by job, note subs paid early and see what is owed.",
         "h1": "Contractor Timesheets and Day Records", "lead": "Know who was on which job, and what you owe, before the week ends.",
         "body": """<h2>The weekly cycle</h2><ol><li>Record attendance on site each day.</li><li>Note any money paid early (a sub) when you hand it over.</li><li>On pay day, open each person: days, advances, balance.</li><li>Share the PDF statement.</li></ol>
<h2>Tax status</h2><p>The app does not operate the Construction Industry Scheme or decide employment status. Keep those with your accountant.</p>""",
         "faq": [("Can I keep jobs separate?", "Yes. Each job is its own project with its own workers and money.")]},
        {"slug": "construction-labour-management", "pair": "construction", "nav": "Construction labour records",
         "title": "Construction Labour Records for Site Teams | Shramlekha",
         "desc": "Site labour attendance, day rates, material spending and client payments for small builders.",
         "h1": "Construction Labour and Site Records", "lead": "Labour and materials side by side, so you can see how a job is really going.",
         "body": """<h2>On the Money tab</h2><p>Record materials by item with quantity and rate, plant hire and other spending, and payments received from the client.</p>
<h2>Piece work</h2><p>Pay by quantity, for example per square metre, by entering the amount done on the day.</p>
<h2>Weak signal</h2><p>Everything for daily records works offline on the phone.</p>""",
         "faq": [("Is it suitable for a small builder?", "Yes. It is meant for small teams that want records without a large management system.")]},
        {"slug": "labour-cost-calculator", "pair": "labor-cost", "nav": "Labour cost calculator",
         "title": "Labour Cost Calculator for Small Jobs (UK) | Shramlekha",
         "desc": "Estimate labour cost from workers, day rate, days and overtime, in pounds.",
         "h1": "Labour Cost Calculator", "lead": "A quick wage estimate before you quote a job.",
         "calc": labor_calc("GBP", "Gang labour cost calculator", 130),
         "body": """<h2>Worked example</h2><p>Six workers at £130 for 10 days is £7,800. Twenty overtime hours at £16.25 times 1.5 adds £487.50, a wage cost of £8,287.50.</p>
<h2>Before you quote</h2><p>Add employer National Insurance, pension, holiday pay, travel and a margin. None of these are in the figure above.</p>
<h2>Check the estimate later</h2><p>Record the job and compare the real wage total with what you quoted.</p>""",
         "faq": [("Does the figure include on-costs?", "No. It covers day rates and overtime only.")]},
    ],
}
