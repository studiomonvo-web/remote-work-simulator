(function () {
  const CASES = [
    ["Late delivery with a missed event", "US", "Jordan Lee", "Email", "Delivery", "Harbor & Pine homeware", "A parcel marked delivered is not at the customer's address. The order was a gift needed tomorrow.", "Locate the parcel or offer the next step without promising an unverified delivery.", "Carrier scan says 'front desk'; the building has a staffed reception. No signature or delivery photo is recorded.", "Check the carrier proof and delivery address first. If proof is incomplete, open a trace and give the customer a dated update.", "Avoid stating that the parcel was safely received or issuing a replacement before checking the carrier trace.", "P2"],
    ["Return label not received", "UK", "Amelia Price", "Web form", "Returns", "Northstar Clothing", "The customer started a return six days ago but cannot find the label email.", "Resend a usable label and confirm the return window.", "The return was authorised; the email address has a typo in its second character. The return window closes in four days.", "Verify the account using approved checks, correct the email only with confirmation, and preserve the original return-authorisation date.", "Do not shorten the customer's return window because the original label email failed.", "P2"],
    ["Refund shown as pending", "US", "Taylor Brooks", "Live chat", "Refund", "Cedar Market", "The customer returned an item and sees a refund marked pending on their bank statement.", "Explain the refund status and expected timing using verified records.", "Warehouse receipt is logged yesterday; the refund batch is approved but has not settled. Original payment was a Visa card.", "Quote the processor's published settlement window from the policy. Never promise a bank posting date.", "Do not create a second refund while the first is processing.", "P2"],
    ["Subscription renewal after cancellation", "UK", "Noah Williams", "Email", "Billing", "BrightPath Learning", "A learner says they cancelled before renewal but were charged again.", "Verify the cancellation timestamp and request an eligible refund if policy allows.", "Cancellation confirmation is timestamped 18:42 on the final trial day; renewal posted at 00:03 the next day.", "Use the account event log and local billing terms. A confirmed pre-renewal cancellation qualifies for reversal.", "Do not ask the learner to cancel again or imply the charge is valid without checking timestamps.", "P1"],
    ["Password reset link expired", "US", "Avery Morgan", "Web form", "Account access", "Fieldnote CRM", "A small business owner cannot sign in because each reset link expires before it is opened.", "Restore account access safely and identify why reset emails arrive late.", "Three reset emails were delayed 22–31 minutes by a mail gateway. MFA remains enabled; no suspicious logins appear.", "Verify identity with the approved recovery flow, then investigate mail delivery with message IDs.", "Never disable MFA or send a password in email to work around delayed delivery.", "P2"],
    ["Duplicate charge on a card", "UK", "Isla Turner", "Phone", "Payments", "Moorland Fitness", "The customer reports two charges for one monthly membership payment.", "Determine whether the entries are settled or pending before taking action.", "One £34.00 entry is settled; the second is an authorisation pending for two days. Both share the same merchant reference.", "If one entry is pending, explain the release window and do not refund twice. Escalate only if it settles.", "Do not treat a pending authorisation as a second completed payment.", "P2"],
    ["Warranty repair status request", "US", "Riley Carter", "Email", "Warranty", "Summit Audio", "A customer has heard nothing about headphones sent for warranty inspection.", "Give a verified status and a clear next update time.", "Carrier confirms receipt on Monday. Inspection queue is 3 business days; the case has been waiting 2 business days.", "Use business-day estimates and the repair case record; contact the service centre if the queue target is exceeded.", "Do not promise a replacement before the inspection decision.", "P3"],
    ["Appointment time changed without notice", "UK", "Freya Collins", "Live chat", "Scheduling", "Willow Home Services", "A technician appointment moved from morning to afternoon without the customer's agreement.", "Offer an available appointment that works for the customer and record their preference.", "Dispatch changed the slot after a route update. The customer selected 'morning only' when booking.", "Respect recorded accessibility and availability needs; confirm a new slot in writing.", "Do not mark the customer as a no-show or accept a slot on their behalf.", "P2"],
    ["Damaged item replacement", "US", "Casey Reed", "Web form", "Damaged order", "Juniper Kitchen", "A glass storage set arrived with two broken pieces.", "Arrange the correct remedy with minimum effort for the customer.", "Photos show transit damage. The order is within the 30-day claim period; replacement stock is available.", "Use the damaged-goods workflow; confirm whether the customer prefers replacement or refund if both are eligible.", "Do not require the customer to ship broken glass back unless the safety process requests it.", "P2"],
    ["Missing invoice for business purchase", "UK", "Elliot Hughes", "Email", "Invoice", "CloudHarbor Hosting", "A business customer needs a VAT invoice for last month's hosting payment.", "Provide the correct invoice or explain what account detail needs updating.", "Payment is settled. Billing profile is missing the company address and VAT number; invoice draft is available.", "Only issue a tax invoice with verified billing details. Explain how to update the profile securely.", "Do not invent or backdate tax details.", "P3"],
    ["Mobile app keeps signing out", "US", "Morgan Bell", "Live chat", "Technical issue", "Trailmarker Mobile", "The customer is signed out several times a day while using the app.", "Collect reproducible details and provide a safe troubleshooting step.", "Issue began after app version 8.4.2; device has current OS. Other apps remain signed in.", "Record app/device version and timestamps; do not ask for a password or full payment details.", "Avoid recommending a factory reset before basic troubleshooting and backup checks.", "P2"],
    ["Delivery address change request", "UK", "Ruby Bennett", "Phone", "Delivery", "Oak & Alder Books", "The customer entered an old address and wants to redirect an order already with the carrier.", "Check whether a safe carrier redirect is still available.", "Parcel is at the regional depot, not out for delivery. Name and postcode match the original order.", "Use carrier redirect options and verify the customer through the approved account process.", "Do not disclose the destination address to an unverified caller.", "P1"],
    ["Loyalty points missing after purchase", "US", "Jamie Foster", "Email", "Loyalty", "Cedar Market", "Points from a recent grocery order have not appeared in the rewards account.", "Reconcile eligible spend and explain when the points will post.", "Order was completed 36 hours ago. The loyalty ID was linked at checkout; excluded items total $12.50.", "Calculate points on eligible net spend and apply the standard posting window.", "Do not award points on excluded items or create a duplicate earn entry.", "P3"],
    ["Trial ended before reminder arrived", "UK", "Alex Murphy", "Web form", "Billing", "BrightPath Learning", "The customer says the trial reminder arrived after their first paid subscription charge.", "Check notification logs and determine whether the billing remedy applies.", "Reminder was queued at 08:10 but delivered at 11:47; charge posted at 09:00. Account email is correct.", "Compare send, delivery, and charge timestamps with the trial terms and approved goodwill policy.", "Do not blame spam filters when delivery logs show a service delay.", "P2"],
    ["Accessibility preference not applied", "US", "Sam Rivera", "Phone", "Accessibility", "Willow Home Services", "The customer requested text updates instead of calls, but dispatch called twice.", "Correct the contact preference and confirm it is visible to the service team.", "SMS consent is active; a legacy account field still says voice preferred. No appointment change is needed.", "Update the authoritative preference record and notify dispatch through the approved channel.", "Do not ask the customer to repeat sensitive accessibility information to multiple teams.", "P2"],
    ["Account verification loop", "UK", "Parker Ellis", "Email", "Account access", "Fieldnote CRM", "The customer is asked for verification on every page even after signing in.", "Identify whether the issue is session configuration or account risk.", "Successful MFA is logged, but a browser privacy setting clears the session cookie on navigation. No risk alert is present.", "Explain a supported browser setting and escalate with timestamps if the loop persists.", "Never request a one-time passcode or recommend turning off account protections.", "P2"],
    ["Partial order marked complete", "US", "Drew Campbell", "Live chat", "Order status", "Harbor & Pine homeware", "One of three items arrived, but the order page says the full order is complete.", "Track the remaining parcels and give item-level updates.", "The shipment contains three packages. Two are still at the carrier hub with separate tracking IDs.", "Report status per package and share only tracking details for the verified order.", "Do not open a missing-item claim for parcels still within the carrier's delivery window.", "P2"],
    ["Membership pause not reflected", "UK", "Harper Scott", "Web form", "Subscription", "Moorland Fitness", "A member paused their plan but another monthly payment was taken.", "Check pause effective dates and correct any eligible charge.", "Pause request was submitted before the cut-off but saved with a start date one month later due to a form error.", "Use the submitted timestamp and pause terms; correct the schedule and route the charge for review.", "Do not tell the member to submit a second request as the only remedy.", "P1"],
    ["Service outage affecting one location", "US", "Logan Perry", "Phone", "Service outage", "CloudHarbor Hosting", "A customer cannot access their hosted site from one office location.", "Determine whether the issue is local, account-specific, or a wider incident.", "Status page is green. The customer's office DNS resolver has stale records; the public endpoint works from two regions.", "Gather test time and resolver details; provide the approved flush/retry step and monitor.", "Do not claim a platform-wide outage or ask the customer to change production DNS without approval.", "P2"],
    ["Return received but not scanned", "UK", "Sienna Ward", "Email", "Returns", "Northstar Clothing", "The customer has a carrier receipt for a return but tracking has not updated.", "Verify the parcel journey and protect the return eligibility date.", "Drop-off receipt is dated within the return window. Carrier tracking has been unchanged for 48 hours.", "Open a carrier trace using the receipt reference and record the timely drop-off.", "Do not reject the return solely because the carrier scan is late.", "P2"],
    ["Incorrect plan shown on account", "US", "Quinn Hayes", "Live chat", "Account billing", "Trailmarker Mobile", "The account dashboard shows a higher plan than the one the customer selected.", "Compare the order confirmation with the current plan and correct any mismatch.", "Confirmation email shows Basic; billing system and dashboard show Plus. Change log has no customer approval.", "Use the signed order record as evidence and route an unauthorised change for correction.", "Do not ask the customer to pay the higher amount while the mismatch is under review.", "P1"],
    ["Gift card balance discrepancy", "UK", "Rowan James", "Email", "Gift card", "Oak & Alder Books", "A gift card balance is lower than the amount shown on the receipt.", "Reconcile card activity and explain the current available balance.", "Opening balance £50.00; one £18.00 purchase settled; a second £7.00 authorisation is still pending.", "Separate settled purchases from pending authorisations and use the ledger before adjustment.", "Do not add value until duplicate or pending activity is confirmed.", "P2"],
    ["Cancellation request after dispatch", "US", "Emerson Kelly", "Web form", "Cancellation", "Juniper Kitchen", "The customer asks to cancel a kitchen appliance order that has already shipped.", "Offer the correct post-dispatch option and set expectations.", "Carrier has possession and delivery is expected in two days. Order is eligible for return after delivery.", "Explain that cancellation is no longer available in transit and provide the return path.", "Do not promise a carrier intercept until one is confirmed.", "P3"],
    ["Data export request from account owner", "UK", "Finley Adams", "Email", "Privacy request", "Fieldnote CRM", "An account owner requests a copy of their organisation's customer data.", "Route the request through the verified privacy process and set a timeline.", "Requester is an admin but the account has two legal entities. Request scope is not specified.", "Verify authority and clarify scope before creating a data export; use the privacy response SLA.", "Do not export another entity's data or send a file to an unverified address.", "P1"],
    ["Chargeback notice received", "US", "Skyler Ortiz", "Phone", "Payments", "Cedar Market", "A customer says they disputed a charge after not recognising a purchase.", "Acknowledge the report and follow the chargeback procedure without duplicating a refund.", "Processor shows an open dispute for $86.40. The order was delivered and has not been refunded.", "Record the dispute reference, preserve order evidence, and follow processor instructions.", "Do not refund outside the dispute workflow while the chargeback is open.", "P1"],
    ["Knowledge article gives outdated steps", "UK", "Bailey Cooper", "Email", "Knowledge base", "CloudHarbor Hosting", "A customer followed a help article that refers to a menu removed in the latest release.", "Help the customer complete the task and report the stale article.", "Current interface moved the setting to Account > Security. Article last reviewed 14 months ago.", "Provide verified current steps and file a knowledge-base correction with the article ID.", "Do not send the customer through steps known to be obsolete.", "P3"],
    ["Replacement delivered to wrong unit", "US", "Reese Howard", "Live chat", "Replacement order", "Summit Audio", "A replacement package was delivered to a neighbouring apartment.", "Start a delivery investigation and protect the customer's account details.", "Carrier photo shows a different unit number. The customer's address on file is correct.", "Attach the proof to the trace and follow the lost-replacement policy.", "Do not reveal the neighbour's name or ask the customer to confront them.", "P2"],
    ["Appointment cancellation fee dispute", "UK", "Cameron Brooks", "Phone", "Appointments", "Willow Home Services", "A cancellation fee was applied after the customer says they called before the deadline.", "Verify the contact attempt and request a correction if supported.", "Call log shows a queue entry 40 minutes before the cut-off, but no agent connected. Fee posted automatically.", "Use call and policy timestamps; submit the fee for review under the missed-contact exception.", "Do not dismiss the customer's report because no completed call is recorded.", "P2"],
    ["Annual plan charged instead of monthly", "US", "Kendall Price", "Email", "Subscription billing", "BrightPath Learning", "The customer expected monthly billing but received an annual charge.", "Compare checkout consent and receipt before changing the plan.", "Checkout event records Monthly selected; invoice is Annual for $144.00. No confirmation of an annual switch.", "Preserve checkout evidence and route the billing correction under the plan-mismatch policy.", "Do not assert that the customer selected annual without evidence.", "P1"],
    ["Accessibility captioning missing", "UK", "Dakota Evans", "Web form", "Accessibility", "Trailmarker Mobile", "Live training videos do not display captions on the customer's device.", "Offer an accessible alternative and report the product issue.", "Captions are present on recorded sessions but absent on live sessions in version 8.4.2.", "Provide the transcript or accessible session option and log the affected version and session.", "Do not ask the customer to wait indefinitely for an accessibility fix.", "P2"],
    ["Order split caused two delivery fees", "US", "Robin Mitchell", "Email", "Shipping charge", "Harbor & Pine homeware", "A single basket was split into two parcels and two shipping charges appear.", "Check checkout terms and determine whether the second fee is valid.", "Checkout receipt shows one $6.95 shipping fee. Ledger shows a second $6.95 fee added during split fulfilment.", "Compare the receipt and ledger; correct an internal duplicate fee through the approved adjustment.", "Do not make the customer pay a fee that was not shown at checkout.", "P2"],
    ["Store credit missing after exchange", "UK", "Payton Hughes", "Live chat", "Store credit", "Northstar Clothing", "An exchange cost less than the returned item, but the difference is not on the account.", "Trace the exchange and apply the correct credit if the ledger confirms it.", "Returned item £72.00; replacement £54.00. Exchange closed yesterday with no £18.00 credit entry.", "Use net value after eligible discounts and issue credit to the original eligible method.", "Do not issue both store credit and a cash refund for the same difference.", "P2"],
    ["Two-factor code arrives late", "US", "Charlie Nguyen", "Phone", "Account security", "CloudHarbor Hosting", "A user cannot complete sign-in because SMS security codes arrive after expiry.", "Offer an approved alternative factor and record delivery timing.", "Carrier delivery reports show delays of 4–6 minutes. Authenticator app is enrolled but unused.", "Guide the user through the approved authenticator option after identity verification.", "Never ask the user to read a live security code aloud or disable MFA.", "P2"],
    ["Customer asks for a call recording", "UK", "Kris Patel", "Email", "Privacy request", "Moorland Fitness", "A member requests a copy of yesterday's support call recording.", "Verify identity, locate the recording, and route it under the data access process.", "Call reference is available; recording retention is 30 days. Account email is verified but the requester's authority is unclear.", "Follow identity and data-access checks, confirm scope, and record the request date.", "Do not attach a recording to an email before approval and secure delivery checks.", "P2"],
    ["Price adjustment after promotion", "US", "Alexis Green", "Web form", "Pricing", "Juniper Kitchen", "A customer bought an item shortly before a public promotion began.", "Check the published adjustment window and calculate any eligible difference.", "Purchase was 5 days ago; item price was $120.00 and current promotion price is $99.00.", "Apply the 7-day price-adjustment policy when product and channel eligibility match.", "Do not promise a $21.00 credit before confirming the item qualifies.", "P3"],
    ["Service credit not applied after outage", "UK", "Micah Turner", "Email", "Service credit", "CloudHarbor Hosting", "A business customer says a previously approved service credit is missing.", "Verify approval and billing-cycle timing, then set the next action.", "Incident INC-2041 qualifies for £25.00 credit; approval is recorded, invoice was issued before approval.", "Apply the credit to the next eligible invoice and state the expected billing date.", "Do not edit a closed invoice or promise a cash payment for account credit.", "P2"],
    ["Product review contains safety concern", "US", "Jules Carter", "Web form", "Product safety", "Summit Audio", "A customer reports a device became unusually hot while charging.", "Prioritise safety, advise the approved immediate precaution, and escalate the report.", "Customer stopped using the device. Serial number and charger model are available; no injury reported.", "Use the safety intake process, capture model/serial and incident details, and route to product safety.", "Do not ask the customer to reproduce the overheating or continue charging the device.", "P1"],
    ["Wrong item in click-and-collect order", "UK", "Remy Parker", "Phone", "Collection order", "Oak & Alder Books", "The customer collected a different book from the one on the order.", "Arrange a correct-item exchange and preserve stock accuracy.", "Receipt and pick record show different ISBNs. Correct title is in stock at the same branch.", "Verify the order, reserve the correct item, and record the incorrect pick for store review.", "Do not tell the customer to purchase the correct book again before resolving the fulfilment error.", "P2"],
    ["Customer cannot unsubscribe from emails", "US", "Shiloh Adams", "Email", "Email preferences", "BrightPath Learning", "The customer clicked unsubscribe twice but still receives marketing emails.", "Stop non-essential marketing and check suppression processing.", "Unsubscribe event exists from 72 hours ago; campaign list sync failed. Account service notices are separate.", "Add the correct marketing suppression and distinguish service notices from marketing.", "Do not remove legally required account or security notices without consent and policy review.", "P2"],
    ["Return rejected for missing packaging", "UK", "Marley Foster", "Web form", "Returns policy", "Northstar Clothing", "A return was rejected because the original packaging is missing.", "Check whether packaging is required for this product and review the rejection.", "Item is standard clothing, unworn with tags; policy requires original packaging only for electronics.", "Correct the rejection using the product-specific policy and record the warehouse reason.", "Do not apply an electronics packaging rule to clothing.", "P2"],
    ["Incorrect tax on digital service", "US", "Toby Ward", "Email", "Tax and billing", "Fieldnote CRM", "A customer questions sales tax on a digital subscription invoice.", "Verify the tax jurisdiction and billing address used at invoice time.", "Invoice address is in a state with tax rules for this service. Account address changed after the invoice date.", "Explain the calculation basis and request a tax review if the original address was incorrect.", "Do not change a tax invoice or promise tax removal without a tax-team decision.", "P2"],
    ["Bank transfer not matched to invoice", "UK", "Shawn Bell", "Phone", "Payment reconciliation", "CloudHarbor Hosting", "A bank transfer was sent, but the account still shows an overdue invoice.", "Match the payment using the remittance reference and protect service status while reviewed.", "Transfer of £240.00 arrived today; remittance reference omits the final digit of the invoice number.", "Search by exact amount, payer, and date; route unmatched funds to finance for reconciliation.", "Do not suspend service or mark the invoice paid until finance confirms allocation.", "P1"],
    ["Customer asks to merge two accounts", "US", "Eden Morris", "Email", "Account management", "Trailmarker Mobile", "A customer has two profiles and wants their history combined.", "Verify ownership of both profiles and explain what can be merged.", "Both profiles use different email addresses. Purchase history differs; one profile has active family sharing.", "Follow the account merge checklist and confirm which profile remains primary before action.", "Do not merge accounts based only on matching names.", "P2"],
    ["Service visit completed but issue remains", "UK", "Lennon Cox", "Live chat", "Field service", "Willow Home Services", "A technician visit was marked complete, but the reported heating issue continues.", "Reopen the service case and arrange a follow-up based on the warranty terms.", "Technician notes say 'tested only'; customer video shows the fault returned within an hour.", "Record the unresolved symptom, link the prior visit, and offer the next available follow-up.", "Do not close the case based only on the technician's completion status.", "P1"],
    ["Gift membership sent to wrong email", "US", "Frankie Howard", "Web form", "Gift subscription", "BrightPath Learning", "A gift subscription was sent to the purchaser instead of the recipient.", "Correct delivery while protecting the recipient's personal details.", "Gift order shows recipient email with one transposed letter. It has not been activated.", "Verify the purchaser and correct the recipient address through the gift workflow.", "Do not disclose an existing account's details to the purchaser.", "P2"],
    ["Customer requests service cancellation", "UK", "River James", "Email", "Cancellation", "Moorland Fitness", "A member wants to end their plan and asks whether a final payment is due.", "Explain the notice period and confirm the effective cancellation date.", "Notice received on the 12th; terms require 14 days. Next billing date is the 20th.", "Calculate the notice end date from the terms and state any amount due with a clear breakdown.", "Do not claim cancellation is complete until the account schedule confirms it.", "P2"],
    ["Customer feedback themes for monthly report", "US", "Andy Ellis", "Email", "Customer feedback", "Cedar Market", "The support lead needs a spreadsheet summary of this month's complaint tags.", "Clean the sample data, count themes, and recommend one measurable follow-up.", "Export contains inconsistent labels ('late ship', 'late delivery'), three blank tags, and repeated ticket IDs.", "Deduplicate by ticket ID, standardise tags using the data dictionary, and report counts with a sample size.", "Do not treat blank tags as zero complaints or claim causation from a small sample.", "P3"],
    ["First-response SLA report has mixed time zones", "UK", "Salem Wright", "Email", "SLA reporting", "Fieldnote CRM", "A team lead's weekly report shows impossible negative response times.", "Normalize timestamps and calculate first-response compliance consistently.", "Export mixes UTC and local timestamps; daylight-saving transition occurred during the reporting week.", "Convert from recorded time zones before calculating elapsed minutes; document the reporting window.", "Do not compare raw clock strings or silently discard negative values.", "P2"],
    ["Customer satisfaction score falls after handoff", "US", "Kai Bennett", "Live chat", "Customer experience", "Northstar Clothing", "A manager wants to know why post-handoff CSAT fell last month.", "Summarise the survey data by handoff status and check the response count.", "Rows include 1–5 ratings, duplicate survey IDs, and blank handoff fields.", "Remove duplicate survey IDs, separate missing values, and compare averages with response counts.", "Do not claim handoff caused the change without further evidence.", "P3"],
    ["Repeat contact rate by issue type", "US", "Sage Cooper", "Web form", "Quality reporting", "Summit Audio", "The quality team wants to find issue types that generate repeat customer contacts.", "Link contact records to ticket IDs and calculate repeat-contact rate by category.", "Export has one row per message, inconsistent category names, and a reopened-ticket flag.", "Count distinct tickets and define repeat contact before comparing categories.", "Do not count every message as a separate customer or ticket.", "P3"],
  ];

  const PRIORITY_SLA = { P1: 60, P2: 240, P3: 480 };
  const CATEGORIES = ["Billing", "Delivery", "Account access", "Returns", "Product support"];
  const SHEET_NAMES = [
    "01 Start Here", "02 Ticket Register", "03 Customer Profile", "04 Contact History",
    "05 Order and Billing", "06 SLA and KPIs", "07 Policy Check", "08 Reply Draft",
    "09 Escalation Handoff", "10 QA and Outcome"
  ];

  function makeSheets(item, index) {
    const currency = item.market === "UK" ? "GBP" : "USD";
    const elapsed = 18 + (index * 17) % 205;
    const ticketId = "CS-" + String(4100 + index);
    const orderId = "ORD-" + String(7600 + index);
    const profileTier = ["Standard", "Plus", "Business"][index % 3];
    const target = item.priority === "P1" ? "60 minutes" : item.priority === "P2" ? "4 business hours" : "1 business day";
    const amount = (18 + (index * 13.75) % 260).toFixed(2);
    const related = Array.from({ length: 5 }, (_, row) => {
      const age = row === 0 ? elapsed : 12 + ((index * 11 + row * 37) % 260);
      const priority = row === 0 ? item.priority : ["P1", "P2", "P3"][(index + row) % 3];
      return [
        row === 0 ? ticketId : "CS-" + String(5100 + index * 5 + row),
        row === 0 ? item.category : CATEGORIES[(index + row) % CATEGORIES.length],
        row === 0 ? item.priority : priority,
        age,
        PRIORITY_SLA[priority],
        "",
        row === 0 ? item.issue : "Practice record: review the ticket notes and assign the correct next action.",
        ""
      ];
    });

    const sheets = [
      {
        name: SHEET_NAMES[0],
        headers: ["Step", "What to do", "Your completion note"],
        rows: [
          [1, "Read this brief, then review each worksheet in order.", ""],
          [2, "Use the source data; do not invent facts, dates, fees, or promises.", ""],
          [3, "Complete the blank work cells. Use formulas where the task asks for a calculation.", ""],
          [4, "Write a customer-ready reply in clear English. Use neutral language suitable for US or UK customers.", ""],
          [5, "Finish the quality checks and save or download your workbook.", ""],
          ["Exercise", item.title, ""],
          ["Market and currency", item.market + " · " + currency + " · dates/times as supplied", ""],
          ["Privacy reminder", "Use only the fictional information in this exercise. Never request passwords or one-time codes.", ""]
        ]
      },
      {
        name: SHEET_NAMES[1],
        headers: ["Ticket ID", "Category", "Priority", "Elapsed (min)", "SLA target (min)", "SLA remaining (min)", "Issue summary", "Triage / next action"],
        rows: related
      },
      {
        name: SHEET_NAMES[2],
        headers: ["Profile field", "Source information", "Your analysis / action"],
        rows: [
          ["Customer", item.customer, ""],
          ["Market", item.market, ""],
          ["Account tier", profileTier, ""],
          ["Preferred channel", item.channel, ""],
          ["Account age", (6 + (index * 7) % 58) + " months", ""],
          ["Verified contact", item.market === "UK" ? "Account email verified" : "Account phone verified", ""],
          ["Accessibility / contact note", index % 4 === 0 ? "Customer requested written updates" : "No additional preference recorded", ""],
          ["Previous contact", index % 3 === 0 ? "One related contact in the last 30 days" : "No related contact in the last 30 days", ""],
          ["Task", "Identify which profile facts affect the reply or next step.", ""]
        ]
      },
      {
        name: SHEET_NAMES[3],
        headers: ["Sequence", "Contact", "Channel", "Customer or agent message", "Outcome / next action"],
        rows: [
          [1, item.customer, item.channel, item.issue, ""],
          [2, "Support agent", "Internal note", item.evidence, ""],
          [3, item.customer, item.channel, item.request, ""],
          [4, "Support system", "Account event", "Case " + ticketId + " is open. Last update: " + (index % 2 ? "customer is waiting for a confirmed timeline." : "the next action has not yet been recorded."), ""],
          [5, "Task", "", "Separate confirmed facts from assumptions; enter the next action and owner.", ""]
        ]
      },
      {
        name: SHEET_NAMES[4],
        headers: ["Record", "Reference", "Status", "Currency", "Amount", "Date / timing", "Source note", "Reconciliation result"],
        rows: [
          ["Primary order or service", orderId, "Confirmed", currency, Number(amount), "Current billing / service period", item.product + " · " + item.issue, ""],
          ["Related transaction", "TX-" + String(8800 + index), index % 2 ? "Pending" : "Not applicable", currency, Number((Number(amount) * 0.1).toFixed(2)), "Check ledger before action", "Synthetic practice entry; confirm whether it is relevant to this case.", ""],
          ["Customer request", ticketId, "Open", currency, Number(amount), "Use the source record", item.request, ""],
          ["Task", "", "", "", "", "", "Reconcile the records and state what must be verified before an adjustment.", ""]
        ]
      },
      {
        name: SHEET_NAMES[5],
        headers: ["Ticket ID", "Category", "Priority", "Elapsed (min)", "Target (min)", "Remaining (min)", "Within SLA?", "Analysis / formula"],
        rows: related
      },
      {
        name: SHEET_NAMES[6],
        headers: ["Policy / source", "Verified rule or evidence", "Question", "Your decision", "Reason / source"],
        rows: [
          ["Case policy", item.policy, "Which policy condition applies to this request?", "", ""],
          ["Ticket evidence", item.evidence, "Which facts are confirmed, and what remains unknown?", "", ""],
          ["Customer request", item.request, "Can the request be completed now, or is more information / approval needed?", "", ""],
          ["Priority and SLA", item.priority + " · target " + target, "What must happen before the SLA deadline?", "", ""],
          ["Task", "Record the exact evidence and source used for your decision.", "What is the safest next action?", "", ""]
        ]
      },
      {
        name: SHEET_NAMES[7],
        headers: ["Reply section", "Requirement", "Your draft"],
        rows: [
          ["Greeting", "Use the customer's name and a professional greeting.", ""],
          ["Acknowledge", "Recognise the specific issue without blaming the customer.", ""],
          ["Verified facts", "State only the relevant facts from the workbook.", ""],
          ["Action", "Explain what you have done or what you need to do next.", ""],
          ["Timeline", "Give a realistic next-update time; do not guarantee an unverified outcome.", ""],
          ["Close", "Invite a reply if needed and sign off naturally.", ""],
          ["Full reply", "Combine the sections into one concise, customer-ready response.", ""]
        ]
      },
      {
        name: SHEET_NAMES[8],
        headers: ["Handoff field", "Case information", "Your handoff note"],
        rows: [
          ["Ticket and priority", ticketId + " · " + item.priority, ""],
          ["Customer need", item.request, ""],
          ["Evidence checked", item.evidence, ""],
          ["Actions completed", "Record only actions evidenced in the workbook.", ""],
          ["Waiting on", "Name the person, team, or evidence needed; use 'None' if clear.", ""],
          ["Next action and deadline", "Use the SLA target and a specific owner.", ""],
          ["Risk / do not", item.risk, ""]
        ]
      },
      {
        name: SHEET_NAMES[9],
        headers: ["Quality check", "Pass criteria", "Evidence / status", "Score (0 or 1)"],
        rows: [
          ["Accuracy", "Reply and decision match the verified evidence and policy.", "", ""],
          ["Ownership", "A named next action and owner are clear.", "", ""],
          ["Timeline", "A realistic deadline or next update is included.", "", ""],
          ["Customer care", "Language is respectful, clear, and avoids blame or jargon.", "", ""],
          ["Privacy and safety", "Only approved details are used; risky actions are avoided.", "", ""],
          ["Record keeping", "Ticket, transaction, or article references are captured.", "", ""],
          ["Excel work", "Required calculations, categories, or reconciliation are complete.", "", ""],
          ["Resolution target", item.outcome, "", ""],
          ["Total", "Add the scores above using a spreadsheet formula.", "", ""],
          ["Reflection", "What would you improve if the customer contacts us again?", "", ""]
        ]
      }
    ];
    const editableColumns = [[2], [5, 7], [2], [4], [7], [5, 6, 7], [3, 4], [2], [2], [2, 3]];
    sheets.forEach((sheet, sheetIndex) => { sheet.editableColumns = editableColumns[sheetIndex]; });
    return sheets;
  }

  function xmlEscape(value) {
    return String(value == null ? "" : value)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  }

  function colName(number) {
    let name = "";
    while (number > 0) {
      const remainder = (number - 1) % 26;
      name = String.fromCharCode(65 + remainder) + name;
      number = Math.floor((number - 1) / 26);
    }
    return name;
  }

  function worksheetXml(sheet, edits, sheetIndex) {
    const allRows = [sheet.headers].concat(sheet.rows);
    const rowsXml = allRows.map((row, rowIndex) => {
      const cells = row.map((value, colIndex) => {
        const address = colName(colIndex + 1) + (rowIndex + 1);
        const editKey = sheetIndex + ":" + (rowIndex - 1) + ":" + colIndex;
        const edited = rowIndex > 0 && edits && Object.prototype.hasOwnProperty.call(edits, editKey);
        const cellValue = edited ? edits[editKey] : value;
        if (typeof cellValue === "number" && Number.isFinite(cellValue)) {
          return `<c r="${address}" t="n"><v>${cellValue}</v></c>`;
        }
        const text = xmlEscape(cellValue);
        return text ? `<c r="${address}" t="inlineStr"><is><t xml:space="preserve">${text}</t></is></c>` : "";
      }).join("");
      return `<row r="${rowIndex + 1}">${cells}</row>`;
    }).join("");
    const widths = sheet.headers.map((_, index) =>
      `<col min="${index + 1}" max="${index + 1}" width="${index === 0 ? 20 : 42}" customWidth="1"/>`
    ).join("");
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols>${widths}</cols><sheetData>${rowsXml}</sheetData><autoFilter ref="A1:${colName(sheet.headers.length)}${allRows.length}"/></worksheet>`;
  }

  function crc32(bytes) {
    let crc = -1;
    for (let i = 0; i < bytes.length; i++) {
      crc ^= bytes[i];
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (crc & 1 ? 0xEDB88320 : 0);
    }
    return (crc ^ -1) >>> 0;
  }

  function createZip(files) {
    const encoder = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;
    files.forEach(file => {
      const name = encoder.encode(file.name);
      const data = encoder.encode(file.data);
      const crc = crc32(data);
      const local = new Uint8Array(30 + name.length + data.length);
      const localView = new DataView(local.buffer);
      localView.setUint32(0, 0x04034b50, true);
      localView.setUint16(4, 20, true);
      localView.setUint16(6, 0x0800, true);
      localView.setUint16(8, 0, true);
      localView.setUint32(14, crc, true);
      localView.setUint32(18, data.length, true);
      localView.setUint32(22, data.length, true);
      localView.setUint16(26, name.length, true);
      local.set(name, 30);
      local.set(data, 30 + name.length);
      localParts.push(local);

      const central = new Uint8Array(46 + name.length);
      const centralView = new DataView(central.buffer);
      centralView.setUint32(0, 0x02014b50, true);
      centralView.setUint16(4, 20, true);
      centralView.setUint16(6, 20, true);
      centralView.setUint16(8, 0x0800, true);
      centralView.setUint16(10, 0, true);
      centralView.setUint32(16, crc, true);
      centralView.setUint32(20, data.length, true);
      centralView.setUint32(24, data.length, true);
      centralView.setUint16(28, name.length, true);
      centralView.setUint32(42, offset, true);
      central.set(name, 46);
      centralParts.push(central);
      offset += local.length;
    });

    const centralSize = centralParts.reduce((total, part) => total + part.length, 0);
    const end = new Uint8Array(22);
    const endView = new DataView(end.buffer);
    endView.setUint32(0, 0x06054b50, true);
    endView.setUint16(8, files.length, true);
    endView.setUint16(10, files.length, true);
    endView.setUint32(12, centralSize, true);
    endView.setUint32(16, offset, true);
    return new Blob(localParts.concat(centralParts, [end]), {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
  }

  function makeWorkbook(item, edits, index) {
    const sheets = makeSheets(item, index);
    const files = [];
    const sheetOverrides = sheets.map((_, index) =>
      `<Override PartName="/xl/worksheets/sheet${index + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`
    ).join("");
    files.push({
      name: "[Content_Types].xml",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheetOverrides}</Types>`
    });
    files.push({
      name: "_rels/.rels",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`
    });
    files.push({
      name: "xl/workbook.xml",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((sheet, index) => `<sheet name="${xmlEscape(sheet.name)}" sheetId="${index + 1}" r:id="rId${index + 1}"/>`).join("")}</sheets><calcPr calcMode="auto"/></workbook>`
    });
    files.push({
      name: "xl/_rels/workbook.xml.rels",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_, index) => `<Relationship Id="rId${index + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${index + 1}.xml"/>`).join("")}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`
    });
    files.push({
      name: "xl/styles.xml",
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="1"><font><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`
    });
    sheets.forEach((sheet, index) => {
      files.push({ name: "xl/worksheets/sheet" + (index + 1) + ".xml", data: worksheetXml(sheet, edits, index) });
    });
    return createZip(files);
  }

  window.SUPPORT_EXERCISES = CASES.map((row, index) => ({
    id: "cs-exercise-" + String(index + 1).padStart(2, "0"),
    number: index + 1,
    title: row[0],
    market: row[1],
    customer: row[2],
    channel: row[3],
    category: row[4],
    product: row[5],
    issue: row[6],
    request: row[7],
    evidence: row[8],
    policy: row[9],
    outcome: row[10],
    priority: row[11],
    makeSheets: function () { return makeSheets(this, index); },
    download: function (edits) { return makeWorkbook(this, edits, index); }
  }));
})();
