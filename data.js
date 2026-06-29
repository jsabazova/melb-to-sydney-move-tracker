/* ============================================================
   tracker data — edit this file to add / change tickets.
   A ticket row is: [id, epic, title, month, prio, crit, time, note, who]
     epic : one of the EPICS keys below
     month: 'Jul' | 'Aug' | 'Sep' | 'Oct'
     prio : 'High' | 'Med' | 'Low' | 'Opt' | 'Date'
     crit : true = on the critical path (gates the move)
     time : true = time-sensitive (deadline / books out)
     who  : contact/party, or '—' for none
   To add a ticket: append a row to the T array. ids are just labels.
   ============================================================ */

const EPICS = [
  {key:'AC',  label:'Aircon & Electrical',        color:'var(--ac)'},
  {key:'PR',  label:'Apartment Prep & Repairs',   color:'var(--pr)'},
  {key:'PM',  label:'Property Mgmt & Letting',    color:'var(--pm)'},
  {key:'FIN', label:'Finance & Mortgage (Grace)', color:'var(--fin)'},
  {key:'TAX', label:'Tax & Legal',                color:'var(--tax)'},
  {key:'INS', label:'Insurance & Compliance',     color:'var(--ins)'},
  {key:'SYD', label:'Sydney Relocation',          color:'var(--syd)'},
  {key:'MOV', label:'Move Logistics',             color:'var(--mov)'},
  {key:'TRIP',label:'Trips & Key Dates',          color:'var(--trip)'},
];

const MONTHS = ['Jul','Aug','Sep','Oct'];

const TICKETS = [
  ['AC-1','AC','Re-quote 3.5kW & 2.5kW from EZYAIR','Jul','High',false,true,'5.0kW is oversized for 16.8 m². Get smaller sizing before the 1 Jul price rise.','EzyAir (Leigh)'],
  ['AC-2','AC','OC approval — 2 viable condenser locations','Jul','High',true,true,'Push before 14 Jul. Committees run on meeting cycles; a stall compresses the Aug install window.','OC committee'],
  ['AC-3','AC','Decide installer','Jul','High',true,false,'EzyAir vs Reeves — see Team below.','You'],
  ['AC-4','AC','Confirm gas-heater VEU rebate vs decommission cost','Jul','Med',false,false,'Only do it if the rebate beats the cost (~$80 vs ~$300 last estimate). Otherwise keep the heater as backup.','EzyAir / Reeves'],
  ['AC-5','AC','Install split system','Aug','High',true,false,'','Installer'],
  ['AC-6','AC','Switchboard upgrade + inspector certificate','Aug','High',true,false,'Get the Certificate of Electrical Safety for the rental file.','Installer + electrical inspector'],
  ['AC-7','AC','Insulation / earth testing on existing circuits','Aug','Med',false,false,'Surfaces marginal wiring before a tenant moves in; avoids the $165/hr fault-finding surprise.','Installer / electrician'],

  ['PR-1','PR','Window mechanism repair (handyman, not DIY)','Aug','Med',true,false,'Screws are painted-over and seized — pay the $150–300 rather than risk cracking the frame.','Handyman'],
  ['PR-2','PR','Paint window frame touch-up','Aug','Low',false,false,'','Handyman / You'],
  ['PR-3','PR','Replace roller blind (cosmetic refresh)','Aug','Opt',false,false,'Bedrooms already have blockout, so you are compliant on window coverings — this is just a nicer-looking replacement, not a minimum-standards job.','You'],
  ['PR-4','PR','Declutter & sell items','Jul','Med',false,false,'Already underway.','You'],
  ['PR-5','PR','Final clean before photos','Sep','Med',false,false,'','Cleaner / You'],
  ['PR-6','PR','Check bathroom waterproofing (membrane)','Aug','Opt',false,false,'Not a mandatory minimum standard, but worth a look — sunken grout can mean water is getting under the tiles. Cheap insurance in an apartment.','Waterproofer / tiler'],
  ['PR-7','PR','Regrout & reseal bathroom + shower floor','Aug','Opt',false,false,'Grout has dropped below tile level. Regrout + reseal restores the water barrier; if the membrane underneath is failing, that is a waterproofer job, not just regrout.','Tiler'],

  ['PM-1','PM','Sign management agreement with Tarryn','Sep','High',true,false,'','Tarryn'],
  ['PM-2','PM','Professional property photos','Sep','Med',true,false,'After works + final clean.','Tarryn / photographer'],
  ['PM-3','PM','Ask Tarryn: handyman, compliance providers, insurer, frame paint?','Aug','Low',false,false,'PMs often have reliable rental-standard tradies.','Tarryn'],
  ['PM-4','PM','Hand keys & fobs to Tarryn','Oct','High',true,false,'After removalists collect, before you fly.','Tarryn'],
  ['PM-5','PM','Tarryn advertises → tenant moves in','Oct','High',true,false,'','Tarryn'],

  ['FIN-1','FIN','Grace: start owner-occ → investment switch + revaluation','Jul','High',false,false,'Get the reval to find your LVR (likely well under 80% now). Scope now, execute later.','Grace'],
  ['FIN-2','FIN','Grace: confirm new investment rate + sanity-check vs refinance','Aug','Med',false,false,'The easy switch is not always the sharpest rate.','Grace'],
  ['FIN-3','FIN','Grace: confirm LMI not triggered','Aug','Med',false,false,'Only re-enters if LVR > 80% or you increase the loan.','Grace'],
  ['FIN-4','FIN','Execute the investment switch once available for rent','Oct','High',false,true,'Do not flip while you still live there — interest becomes deductible once it is genuinely available to rent.','Grace'],

  ['TAX-1','TAX','Order tax depreciation schedule (quantity surveyor)','Sep','Med',false,false,'~$600–700, deductible. Do after works so aircon + switchboard are captured.','Quantity surveyor (e.g. BMT)'],
  ['TAX-2','TAX','CGT cost-base market valuation at conversion date','Oct','High',true,false,'Document a market value when it first produces income. Resets cost base; supports the 6-year absence exemption.','Accountant / valuer'],
  ['TAX-3','TAX','Check Victorian land tax once tenanted','Sep','Med',false,false,'PPOR is exempt; an investment may cross the SRO threshold.','Accountant'],
  ['TAX-4','TAX','Kazakhstan inheritance tax filing','Sep','High',true,true,'Hard deadline, September 2026.','You + Mum (PoA)'],

  ['INS-1','INS','Landlord insurance','Aug','High',false,false,'Pull into August — do not leave it to the September crunch.','You / insurer'],
  ['INS-2','INS','Gas safety check','Sep','High',true,false,'Time it so it does not expire early (Tarryn instinct is right).','Tarryn / gas provider'],
  ['INS-3','INS','Electrical safety check (2-yearly)','Sep','High',true,false,'','Electrician / compliance provider'],
  ['INS-4','INS','Smoke alarm compliance','Sep','High',true,false,'','Smoke alarm provider'],

  ['SYD-1','SYD','Decide suburb (Wolli Creek vs Arncliffe vs other)','Jul','High',false,false,'Near 1 Elizabeth St. The biggest open decision — most of your weekend effort goes here.','You'],
  ['SYD-2','SYD','Set budget + studio vs 1-bed','Aug','Med',false,false,'','You'],
  ['SYD-3','SYD','Lease start date decision','Sep','High',false,false,'Aim a start date AFTER you are back from Kazakhstan (post 6 Oct) so packing and the move do not collide with the trip.','You / Sydney agent'],
  ['SYD-4','SYD','Inspect in person & secure the apartment','Sep','High',true,false,'Photos can flatter — view the shortlist yourself before signing. This is the Sydney trip (see TRIP-2).','You / Sydney agents'],

  ['MOV-1','MOV','Lock Muval early-bird removalist date','Jul','High',false,true,'~$1,400; October peak adds 20–30%. Book early, adjust inventory closer to the date.','Muval'],
  ['MOV-2','MOV','Pack belongings','Oct','Med',false,false,'Realistically the week after you are back from Kazakhstan.','You'],
  ['MOV-3','MOV','Mail redirection (Australia Post)','Oct','Low',false,false,'','You'],
  ['MOV-4','MOV','Update address (banks, super, ATO, licence)','Oct','Low',false,false,'','You'],
  ['MOV-5','MOV','Final utility readings at Balaclava','Oct','Med',false,false,'','You / utilities'],
  ['MOV-6','MOV','Enough building fobs/keys for the tenant','Sep','Med',false,false,'Apartments are a pain for this — sort spares early.','You / building manager'],
  ['MOV-7','MOV','Confirm Muval delivery window','Oct','High',false,true,'Interstate delivery is a scheduled window, not a same-day race. Lock the delivery date so you fly in the day before — no chasing the truck.','Muval'],
  ['MOV-8','MOV','Fly to Sydney ahead of delivery & receive removalists','Oct','High',true,false,'Be at the Sydney apartment to open up for the delivery window.','You'],

  ['TRIP-1','TRIP','Europe holiday','Jul','Date',false,false,'14 Jul → 2 Aug. Get the aircon re-quote, OC approval & Muval booking moving before you fly.','You'],
  ['TRIP-2','TRIP','Sydney inspection trip','Sep','Date',true,true,'Best early–mid Sept so the lease is locked before Kazakhstan. View shortlist, sign a lease starting after 6 Oct.','You'],
  ['TRIP-3','TRIP','Candice wedding (~18 Sep)','Sep','Date',false,false,'Around 18 Sept — factor it into the month load.','—'],
  ['TRIP-4','TRIP','Kazakhstan — inheritance matters','Sep','Date',true,true,'24 Sep night → 6 Oct night. You are away this whole window — keep packing and the move either side of it.','You + Mum (PoA, Astana)'],
  ['TRIP-5','TRIP','Move week — fly to Sydney','Oct','Date',true,false,'After Kazakhstan: pack → Muval collects → clean & keys to Tarryn → fly to Sydney to receive the delivery.','You + Muval'],

  // --- added from notes cross-check (14 Jun list) ---
  ['TAX-5','TAX','Book accountant session + send brief','Jul','High',false,true,'Before Europe. Have them classify pre-tenancy repairs (capital vs deductible).','Accountant'],
  ['TAX-6','TAX','Keep all repair invoices','Aug','Med',false,false,'Pre-tenancy repairs may be capital, not immediately deductible — let the accountant classify.','You'],
  ['SYD-5','SYD','Assemble Sydney rental application pack (PDF)','Jul','High',false,true,'ID, payslips, employment letter, ledger, references, rates/mortgage proof. (Employment letter + ledger already done.)','You'],
  ['SYD-6','SYD','Set up Flatmates / Snug / 2Apply accounts','Jul','Med',false,true,'Pre-fill profiles — set up, do not apply yet.','You'],
];

const PARTIES = [
  ['Tarryn','Property manager · McGrath','confirmed','Confirmed'],
  ['Grace','Mortgage broker','confirmed','Confirmed'],
  ['Mum','Inheritance rep · PoA, Astana','confirmed','Confirmed'],
  ['Muval','Removalist','likely','Likely'],
  ['EzyAir (Leigh) vs Reeves','Aircon installer','open','Deciding'],
  ['OC committee','Condenser approval','open','Approval needed'],
  ['Accountant','CGT, land tax, return','open','To engage'],
  ['Quantity surveyor','Depreciation schedule','open','To engage'],
  ['Handyman','Window repair','open','To find'],
  ['Tiler / waterproofer','Bathroom (optional)','open','To find'],
  ['Sydney agents','Lease & inspection','open','In progress'],
  ['Electrical inspector','Switchboard certificate','bundled','Via installer'],
];

// Move-day target used for the countdown + timeline marker.
const MOVE_TARGET = '2026-10-01';
