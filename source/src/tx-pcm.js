/* ============================================================
   PcM textbook (standalone curriculum program, batches PcM-1 to PcM-6, 2026-12-14)
   One chapter per NCARB objective. Existing lesson sections are included by reference (lesson id + heading),
   so lesson progress, notes and bookmarks are untouched. New sections are original writing; every material
   claim is listed with the source and page it was checked against. Claim classes:
     source    checked against the text of the named document (page given)
     issuer    the publisher's own description of its own documents (web page and date given); not independent
     internal  Claude's judgment, not checked against a source; never used for code, contract or law claims
   Sources: AHPP = The Architect's Handbook of Professional Practice, 15th ed. (AIA/Wiley, 2014), cited by page; AIA B101–2017 and A133–2019, cited by section;
   NCARB AXP Guidelines (effective Nov. 18, 2025), cited by page; regulators' and issuers' web pages (NCARB AXP Guidelines and Model Rules of Conduct July 2023, AIA Code of Ethics 2026,
   DOL, EEOC, IRS Publication 15 for 2026), cited with the date read.
   ============================================================ */
(function () {
const AH = "AHPP 15th ed.";
const S = (t, loc, sec) => ({ t, src: AH + (sec ? " §" + sec : ""), loc, cls: "source" });
const I = (t, why) => ({ t, src: "Claude", loc: why || "", cls: "internal" });
const B = (t, loc) => ({ t, src: "AIA B101–2017", loc, cls: "source" });
const P = (t, src, loc) => ({ t, src, loc, cls: "issuer" });
const D = (t, src, loc) => ({ t, src, loc, cls: "source" });

/* ---------- new sections ---------- */
const NEW = {
"tx-pcm-14-dispute": { obj: "pcm-1.4", h: "When a claim is made: how the standard of care is applied", html: `
<p>The standard of care matters most after something has gone wrong. An owner, a contractor or an injured person says the architect caused a loss, and a judge, jury or arbitrator has to decide whether the architect is responsible. Knowing how that decision is made explains why the standard is worded the way it is, and why architects document their work.</p>
<h4>Two ways a claim is framed</h4>
<p>Claims against architects are usually framed in one or both of two legal theories: <b>negligence</b> and <b>breach of contract</b>.</p>
<p><b>Negligence</b> needs four things, and the claimant must prove all of them:</p>
<ol>
<li><b>Duty.</b> The architect owed the claimant a legal duty.</li>
<li><b>Breach.</b> The architect failed to perform that duty, or did something that should not have been done.</li>
<li><b>Cause.</b> The breach was the proximate cause of the harm, without some other intervening cause.</li>
<li><b>Damage.</b> Actual harm resulted.</li>
</ol>
<p>For a professional, the duty is the <b>standard of care</b>: what a reasonably prudent architect would have done in the same general locale, at the same time, given the same or similar facts and circumstances.</p>
<p><b>Breach of contract</b> rests on what the parties agreed. The elements are an agreement, performance by one party, a breach by the other, and damages. If the agreement requires record drawings at the end of the project and the architect never provides them, that is a contract claim even if no one was careless.</p>
<h4>Who decides what a reasonable architect would have done</h4>
<p>A judge or jury cannot know on their own what a reasonably prudent architect would have done. So in most states the standard of care is proved by <b>expert witness testimony</b>. Each side retains an architect as an expert, who gives an opinion on what should or should not have been done. The experts do not decide the case. The judge or jury weighs the testimony, applies the standard it finds most credible to the facts, and decides whether the architect acted appropriately.</p>
<p>Three consequences follow:</p>
<ul>
<li><b>Perfection is not the test.</b> Given enough time, a reviewer will find glitches and inconsistencies in almost any set of drawings. Their existence alone does not show the standard was missed.</li>
<li><b>Different is not negligent.</b> Architecture allows more than one reasonable answer. That another architect would have chosen other details or materials does not by itself make a design negligent.</li>
<li><b>Outcomes depend on the facts.</b> The same alleged flaw can be judged differently on different projects.</li>
</ul>
<h4>Each part of the definition is tested</h4>
<table class="tbl"><thead><tr><th>Part of the standard</th><th>What courts look at</th></tr></thead><tbody>
<tr><td>Same general locale</td><td>Local conditions count: an architect in the South is not expected to design for heavy snow loads. Some knowledge is expected everywhere, such as the risks of materials known to be hazardous. A firm with a national specialty (stadiums, major hospitals) may be compared with other specialists nationally.</td></tr>
<tr><td>Same time</td><td>The standard is the one in place when the services were performed, not when the dispute is heard years later. An expert who relies on techniques that were unknown or just emerging at the time is not persuasive.</td></tr>
<tr><td>Same or similar circumstances</td><td>The owner's budget and constraints, the project type and the firm's experience all count. A small residential firm is not held to the standard of a national firm that designs complex health care facilities.</td></tr>
</tbody></table>
<h4>Raising the standard without meaning to</h4>
<p>The standard can be raised in two ways:</p>
<ul>
<li><b>By contract.</b> Clauses requiring "best practices" or "the highest prevailing standards" are poorly defined in the industry. They invite argument, and they may not be insurable under typical professional liability policies.</li>
<li><b>By conduct.</b> The architect raises the standard by promising a result ("the roof will not leak"), by taking on the contractor's responsibilities (dictating means and methods, or designing what a performance specification assigned to the contractor), or by promising a supplier's performance (a delivery date). Any of these makes the architect answerable for more than the professional standard requires, often without intending it.</li>
</ul>
<h4>What the claimant can recover</h4>
<p>Damages for negligence aim to compensate the claimant for the effect of the negligence. If stairs were designed against the code and built that way, the owner may recover the cost of removing them and building compliant stairs.</p>
<p>Many courts distinguish an <b>error</b> from an <b>omission</b>. This is the idea of <b>betterment</b>. Suppose the drawings leave out something the project needed, such as carpet in a hallway. The owner would have paid for it anyway had it been shown, so the architect is generally liable only for the extra cost of adding it late (for example, a contractor's premium on the change order), not its full cost. The rules vary by state.</p>
<h4>Claims from people without a contract</h4>
<p>Architects can be liable for negligence that physically injures third parties with whom they have no contract: construction workers, passersby, occupants. The old rule of <b>privity</b>, which required a direct contract between the parties, used to bar such claims. Since the mid-twentieth century many states have extended the architect's duty to third parties who can foreseeably be harmed, mainly for physical injury and sometimes for property damage. The law differs by state.</p>
<h4>Time limits</h4>
<p>Claims must be brought within time limits set by state law. A <b>statute of limitations</b> sets how long a claimant has after a claim arises. A <b>statute of repose</b> adds an outer cutoff measured from a fixed event, typically substantial completion. A contract claim may have a different period from a negligence claim in the same state. (The B101–2017 limit is covered in the PcM 2.2 chapter.)</p>`,
  example: { title: "Worked example: error or omission?", html: `
<p><b>Situation.</b> After a small library opens, two problems surface. The stair risers, built exactly as drawn, exceed the code maximum, and the stair must be rebuilt for $48,000. The drawings also left out the vinyl base in the staff corridor; the contractor charged $9,500 to add it by change order. The owner's estimator puts the cost of the same base, had it been in the bid, at $7,200. <i>All figures are invented for the example.</i></p>
<p><b>1. Theory.</b> Negligence for both problems: the owner must show duty, breach, cause and damage.</p>
<p><b>2. Breach.</b> Each side's expert says what a reasonably prudent architect in that place and time would have done. Drawing a stair that does not meet the code the project had to meet is hard to defend. An expert must still say so, and the judge or jury decides.</p>
<p><b>3. Damages for the error.</b> The cost to remedy it, about $48,000.</p>
<p><b>4. Damages for the omission.</b> The owner would always have paid for the base. Betterment limits the claim to the premium for adding it late: $9,500 − $7,200 = $2,300.</p>
<p><b>Result.</b> Exposure of about $50,300, not $57,500. Treating the omission at full cost would overstate it by $7,200.</p>
<p><b>Common errors.</b> Assuming any defect proves negligence; charging the architect the full cost of an omitted item; forgetting that the expert gives an opinion but the court decides.</p>` },
  mistakes: [
    "Thinking the standard of care requires perfect documents. Minor inconsistencies alone do not prove a breach.",
    "Thinking expert witnesses decide the case. They explain what a reasonably prudent architect would have done; the judge, jury or arbitrator decides.",
    "Judging the design by today's knowledge. The standard is the one in place when the services were performed.",
    "Charging the architect the full cost of an omitted item. Under betterment the owner pays what it would have paid anyway.",
    "Assuming no contract means no liability. Many states allow foreseeable third parties to sue for physical injury."],
  exam: "Scenario items describe a defect or a dispute and ask how negligence is decided, who testifies, or what can be recovered. Separate duty, breach, cause and damage; check locale, time and circumstances; and ask whether the problem is an error or an omission.",
  claims: [
    S("The two legal theories most often alleged against architects are negligence and breach of contract.", "p. 169", "5.1"),
    S("Negligence requires duty, breach, cause (proximate cause without an intervening cause) and damage.", "p. 169", "5.1"),
    S("For professionals the duty is a standard of reasonable care: what a reasonably prudent architect would do in the same general locale, in the same time frame, given the same or similar facts and circumstances.", "p. 169–170", "5.1"),
    S("In most states the standard of care is proved by expert witness testimony; the judge or jury applies the standard it finds most credible.", "p. 170", "5.1"),
    S("The law does not require perfection; minor glitches or inconsistencies do not by themselves mean the standard was not met; a different design choice is not necessarily negligent.", "p. 170", "5.1"),
    S("Locale: regional conditions such as snow or hurricane loads; some knowledge (e.g., asbestos, fire-retardant plywood risks) expected nationwide; national specialists compared nationally.", "p. 170", "5.1"),
    S("The applicable standard is the one in place at the time of the project, not at the time of the dispute.", "p. 171", "5.1"),
    S("Same or similar circumstances include the owner's budget and constraints, the project type and the architect's experience.", "p. 171", "5.1"),
    S("Contract language such as 'best practices' or 'highest prevailing standards' elevates the standard, may be poorly defined and may not be insurable.", "p. 170", "5.1"),
    S("The architect can raise the standard by conduct: promising a result, taking on the contractor's means and methods or performance-specified design, or promising supplier performance.", "p. 171", "5.1"),
    S("Negligence damages compensate the claimant; example of replacing non-compliant stairs.", "p. 171", "5.1"),
    S("Elements of breach of contract: formation of an agreement, performance by one party, breach by the other, and damages; record-drawing example.", "p. 171–172", "5.1"),
    S("Betterment: architects are generally responsible for the costs of errors but may be responsible for only a fraction of the cost of omissions, typically the change-order premium; varies by state.", "p. 176", "5.1"),
    S("Privity once barred third-party claims; since 1956 many states extended duties to foreseeable third parties for physical injury and in some cases property damage; varies by state.", "p. 175", "5.1"),
    S("Statutes of limitation and repose set time limits on claims; a contract claim may have a different period; repose includes a cutoff measured from substantial completion.", "p. 176", "5.1"),
    I("Worked example figures are invented; the arithmetic (48,000 + 2,300 = 50,300; 9,500 − 7,200 = 2,300) was recomputed.", "calculation recomputed; inputs fictional")]
},

"tx-pcm-42-quality": { obj: "pcm-4.2", h: "Firm standards and quality management", html: `
<p>Every firm produces documents that other people price, build from and rely on. A quality management program is how a firm makes that work consistently good across projects, teams and building types, rather than depending on which people happen to be assigned. NCARB's objective asks you to compare the processes, policies and resources firms use. This section covers the tools; the previous section covers how they change with the project type.</p>
<h4>Two ways to manage quality</h4>
<table class="tbl"><thead><tr><th></th><th>Inspection-based</th><th>Process-based</th></tr></thead><tbody>
<tr><td>Idea</td><td>Produce the documents, then review them against the firm's standards and correct them</td><td>Build quality reviews into each step, instead of waiting to inspect the result at the end</td></tr>
<tr><td>Who does it</td><td>Traditionally the project architect, reviewing junior staff's work</td><td>Everyone, following defined processes; examples include ISO 9001, Six Sigma and lean methods</td></tr>
<tr><td>Weakness</td><td>Depends on skilled reviewers; digital production made "over-the-shoulder" review harder</td><td>Needs a commitment to writing processes down and improving them</td></tr>
</tbody></table>
<p>A sound program blends both: defined processes with checklists and reviews built in. It must also be flexible and scalable, because a process that suits only one project type or contract type does not serve a firm doing renovations, hospitals and design-build work. Start by defining the architect's role and deliverables under the project's delivery method; the agreement describes them.</p>
<h4>Firm standards</h4>
<p>Standards are the baseline every team works to: how sheets are numbered and organized, the firm's typical specifications and master specifications, standard details, CAD and BIM standards, and templates. In the traditional model, staff learned them by working alongside experienced project architects. Written standards make that knowledge available to everyone, and they are what makes the work of different teams consistent.</p>
<h4>Checklists</h4>
<ul>
<li><b>Explicit knowledge.</b> Checklists carry knowledge that can be written down: program and code requirements, how the firm sets up files, prices and bills.</li>
<li><b>Tacit knowledge.</b> They cannot carry knowledge gained only by experience, such as how to work with a difficult contractor.</li>
<li><b>Keep them short.</b> Short, habit-forming lists get used. A monthly pay-application review might need six items; a design development phase checklist might run to a few pages.</li>
<li><b>Write them with the people who use them.</b> Try them on a few projects, then revise.</li>
<li><b>Start from a baseline.</b> AIA's D200–1995 Project Checklist lists tasks by phase and is a common starting point. It has not been updated in many years.</li>
</ul>
<h4>The cost of quality</h4>
<table class="tbl"><thead><tr><th>Cost</th><th>In a design firm</th></tr></thead><tbody>
<tr><td>Prevention</td><td>Staff training and education</td></tr>
<tr><td>Appraisal</td><td>Reviewing and checking documents before they go out</td></tr>
<tr><td>Internal failure</td><td>Failures found before delivery, such as uncoordinated consultant drawings</td></tr>
<tr><td>External failure</td><td>Problems found after the documents are delivered</td></tr>
</tbody></table>
<p><b>RFIs as a measure.</b> An RFI is raised when the contractor finds an unforeseen condition, an omission, or a conflict or discrepancy in the documents. That makes RFIs a practical gauge of external quality: track the hours spent reworking documents in response to them.</p>
<h4>BIM: write the execution plan first</h4>
<p>When a firm or project moves to BIM, consistency depends on agreeing in writing how the model will be built and used. The <b>BIM execution plan</b> does this, and the Handbook calls it one of the most important project management tools. It sets out:</p>
<ol>
<li><b>Roles and responsibilities.</b> It starts with a project directory.</li>
<li><b>BIM goals and uses.</b> The design team's internal goals and the owner's and contractor's external goals: coordination, scheduling, energy analysis, prefabrication.</li>
<li><b>The modeling protocol.</b></li>
<li><b>The process plan.</b> When information is exchanged, from whom and to whom.</li>
<li><b>Level of development (LOD).</b> How far each element is modeled at each phase. The <b>model element author</b> is the party responsible for developing each element to its LOD.</li>
</ol>
<p>LOD drives fees, schedule and staffing. Settle it before the contract is negotiated, and attach the LOD plan or matrix to the agreement as an exhibit. The Handbook cites AIA E202–2008, the BIM Protocol Exhibit, as a foundation; use whichever current AIA BIM exhibit the agreement references.</p>
<p>A firm-wide move to BIM therefore needs two things together: office modeling standards and an execution-plan template, plus training. Technology alone does not remove the need for review.</p>
<h4>Lessons learned and knowledge management</h4>
<p><b>Knowledge management</b> is the systematic way a firm captures, organizes and shares what its people know. It works at three levels:</p>
<ul>
<li><b>Individual:</b> what each person contributes.</li>
<li><b>Organizational:</b> knowledge that has been proven, documented and standardized for the whole firm.</li>
<li><b>Social:</b> outside ideas, community concerns and regulations.</li>
</ul>
<p>A <b>lessons-learned</b> review at the end of a phase or project is how individual experience becomes organizational knowledge. Its purpose is to improve the firm's standards, details and checklists so the next project starts better. Lessons should be in front of teams at the start of schematic design, and post-construction is the last chance to record what a project taught.</p>
<p><b>Record lessons carefully.</b> In a claim, project files are produced, and a frank note about a "failed detail" can read as an admission. Record lessons objectively, without editorial comment and in generic terms that describe the condition rather than the project. A lessons-learned review is not a tool for assigning blame to individuals.</p>
<h4>What goes in a quality management plan</h4>
<p>A plan does not need to be long. It needs to say who does what and when:</p>
<ul>
<li>the firm standards that apply;</li>
<li>review milestones at each phase and before each issue;</li>
<li>the checklists to use;</li>
<li>who is responsible for each review;</li>
<li>the training that supports all of it;</li>
<li>how results (rework hours, RFIs, lessons learned) feed back into the standards.</li>
</ul>`,
  example: { title: "Worked example: one program, two kinds of project", html: `
<p><b>Situation.</b> A 35-person firm does small school renovations and, recently, outpatient clinics. Clinic RFIs are running far above renovation RFIs, and two clinic consultants' drawings reached the contractor uncoordinated.</p>
<p><b>1. Diagnose the failure.</b> The uncoordinated consultant drawings are an internal failure, caught too late. The RFIs show external failure. Both point to missing reviews and missing standards for the newer building type, not to careless people.</p>
<p><b>2. Keep the firm-wide base.</b> The same sheet standards, master specification, review milestones and pay-application checklist apply to every project.</p>
<p><b>3. Scale by type.</b> Add a short clinic checklist covering medical gas, infection-control phasing and equipment coordination. Add a consultant-coordination review before each clinic issue. Pair clinic teams with the one principal who has health care experience.</p>
<p><b>4. Measure and feed back.</b> Track RFI rework hours by project type. After each clinic, record lessons learned in generic terms and update the clinic checklist.</p>
<p><b>Result.</b> One quality program, scaled to the project type, rather than one long checklist for everything or no checklist at all.</p>
<p><b>Common errors.</b> Applying the hospital checklist to a two-room renovation; relying on the contractor to find errors; dropping peer review because the firm now models in BIM.</p>` },
  mistakes: [
    "Treating quality control as a final check of finished drawings. Process-based quality builds reviews into the work.",
    "Making checklists longer to make them better. Short, habit-forming lists get used; long ones get ignored.",
    "Starting a BIM project without an execution plan. Roles, uses, LOD and exchanges should be agreed first, ideally before the fee is set.",
    "Assuming BIM replaces peer review. Model checking helps, but standards, training and reviews are still needed.",
    "Writing lessons learned as blame. They exist to improve standards, and they should be recorded objectively because project files can be produced in a claim."],
  exam: "Items describe a firm's problem (inconsistent documents, a move to BIM, recurring RFIs, a new project type) and ask which policy, document or resource fits. Look for answers that write standards down, scale them to the project type, train staff and feed results back. Distractors leave quality to individuals or hand it to the contractor.",
  claims: [
    S("Inspection-based quality control is built on drawing review against organizational standards; traditionally the project architect reviewed junior staff's work; standards such as sheet numbering and typical specifications were conveyed.", "p. 811", "12.1"),
    S("Process-based systems incorporate quality reviews into the process; examples ISO 9001, Six Sigma, Lean; a program should blend process-based systems with checklist and inspection-based services.", "p. 811", "12.1"),
    S("A QM program should be flexible and scalable across project and contract types and starts from defining the architect's role and deliverables under the delivery method.", "p. 812", "12.1"),
    S("Checklists transfer explicit knowledge; tacit knowledge cannot be defined in a checklist; keep checklists short and habit-forming.", "p. 813", "12.1"),
    S("The four quality costs: prevention (training), appraisal (reviewing and checking), internal failure, external failure.", "p. 816", "12.1"),
    S("An RFI arises from an unforeseen condition, an omission, or a conflict or discrepancy; RFIs can be used as a cost-of-quality metric based on rework hours.", "p. 816", "12.1"),
    S("AIA D200–1995 Project Checklist lists tasks by phase, is a common baseline, and had not been updated in almost two decades.", "p. 834–835", "12.3"),
    S("Checklists should be developed by their intended users, tailored in length (e.g., a short six-item pay-application checklist; a design development checklist of about six pages), tested and improved.", "p. 834–835", "12.3"),
    S("The BIM execution plan is one of the most important project management tools; its parts are roles and responsibilities (project directory), BIM goals and uses, modeling protocol, process plan and level of development.", "p. 643", "10.4"),
    S("LOD is driven by project goals; a model element author is responsible for each element; best practice is to attach the LOD plan or matrix to the contract as an exhibit; the Handbook cites AIA E202–2008 BIM Protocol Exhibit.", "p. 644", "10.4"),
    S("LOD influences fees, schedule and staffing and should be determined before contract negotiation where possible.", "p. 644", "10.4"),
    S("Knowledge management is a systematic approach to capturing and sharing an organization's intellectual capital, at individual, organizational and social levels.", "p. 308–309", "5.11"),
    S("Lessons learned and best practices should be catalogued and made available at the start of schematic design.", "p. 831", "12.2"),
    S("Post-construction is the last opportunity to document lessons learned; record sensitive issues objectively, non-editorially and generically because project files are produced in a claim.", "p. 853", "12.4"),
    I("The contents listed for a quality management plan (standards, review milestones, checklists, responsibilities, training, feedback) are Claude's synthesis of §12.1–12.4, not a list quoted from one place.", "synthesis"),
    I("Worked example firm and its problems are invented to illustrate the method.", "illustration")]
},

"tx-pcm-11-people": { obj: "pcm-1.1", h: "Developing people: training, mentoring, appraisal and succession", html: `
<p>A firm's main resource is its people. Assessing resources means asking whether the firm has, and will keep having, the skills its work needs. That covers who could replace a senior project architect who retires next year, who is ready to manage a project, and where the gaps will be when the backlog changes. Budgets and equipment matter, but staff development is how most firms close those gaps.</p>
<h4>The professional development cycle</h4>
<p>The Handbook describes professional development as a cycle that repeats as people take on new positions, all set within the firm's strategy and goals:</p>
<ol>
<li><b>Job descriptions</b> that say what each position requires.</li>
<li><b>Individual goal setting.</b></li>
<li><b>Performance reviews</b> that give feedback.</li>
<li><b>Training programs</b> that close knowledge gaps.</li>
<li><b>Mentoring programs</b> that shape future leaders.</li>
<li><b>Succession planning</b> that identifies career paths into the firm's key roles.</li>
</ol>
<p>A degree and the experience program are only the beginning; development continues for a whole career.</p>
<h4>Training</h4>
<p>Most firms provide some training, from a structured firm-wide program to occasional vendor presentations. Common targeted programs include:</p>
<ul>
<li><b>Emerging-leader training</b> for high-potential staff: strategy, business development, negotiation, finance and risk.</li>
<li><b>Supervisor training</b> for people who manage others: goal setting, delegation, conflict resolution and conducting performance appraisals.</li>
</ul>
<p>Training should follow the strategic plan. A firm committing to sustainable design trains for it; a firm whose drawings draw too many RFIs might ask its consultants and contractors to review a set of documents with staff.</p>
<p>Material comes from senior staff, consultants and construction partners, as well as outside courses, conferences and AIA continuing education programs.</p>
<h4>Mentoring</h4>
<p>Mentoring speeds up how quickly new staff become productive. It gives frequent feedback, helps with recruiting and retention, increases the number of licensed staff, and lays the foundation for succession planning.</p>
<p>It is <b>not</b> onboarding (hours, pay dates, logins), job-skills training or software training. It is where a mentor helps someone understand the firm's strategy, why assignments make sense, the importance of becoming licensed and how to prepare for the next role.</p>
<p>Programs are either <b>informal</b>, where pairs find each other, or <b>formal</b>, where the firm identifies people, pairs them and sets commitments, learning opportunities and evaluation. A program fails without real support from the principals: time and money as well as words. At a minimum it needs:</p>
<ul>
<li>defined expectations and time commitments;</li>
<li>communication to the whole firm;</li>
<li>a way to match mentors and mentees;</li>
<li>agreed responsibilities;</li>
<li>training for participants;</li>
<li>a way to evaluate the results.</li>
</ul>
<h4>Supervising licensure candidates and continuing education</h4>
<p>Firms that employ licensure candidates take on a defined role in their experience. Under NCARB's Architectural Experience Program (AXP), a candidate documents 3,740 hours across six experience areas that match the ARE divisions:</p>
<table class="tbl"><thead><tr><th>Experience area</th><th>Hours</th></tr></thead><tbody>
<tr><td>Practice Management</td><td>160</td></tr><tr><td>Project Management</td><td>360</td></tr><tr><td>Programming &amp; Analysis</td><td>260</td></tr><tr><td>Project Planning &amp; Design</td><td>1,080</td></tr><tr><td>Project Development &amp; Documentation</td><td>1,520</td></tr><tr><td>Construction &amp; Evaluation</td><td>360</td></tr>
</tbody></table>
<ul>
<li><b>Settings.</b> At least 1,860 hours must be in setting A: paid work for an architecture firm under an architect licensed in a U.S. or Canadian jurisdiction. Up to 1,860 hours may come from setting O, experience outside an architecture firm.</li>
<li><b>The supervisor.</b> Usually a registered architect, who must have held an active license when the experience occurred, though not necessarily in the candidate's jurisdiction. Supervision may be in person or remote, as long as the supervisor keeps control over the work. A candidate can never be their own supervisor.</li>
<li><b>Reporting.</b> Experience reported within one year earns full credit; later reports count at 75%. (Before November 18, 2025 the limit was eight months.)</li>
</ul>
<p>For the firm, this means assigning candidates work across all six areas, including practice and project management, rather than only production; reviewing their reports promptly; and treating the supervisor role as part of mentoring, not a signature at the end.</p>
<p><b>Continuing education</b> keeps licensed staff current. AIA architect members must complete 18 learning units a year, at least 12 in health, safety and welfare topics. State licensing boards set their own renewal requirements, which vary, so a firm's training plan should track each architect's board as well as AIA membership.</p>
<h4>Performance appraisal</h4>
<p>A <b>performance appraisal</b> looks back: how did the employee perform over the period, against the job description? <b>Professional development</b> looks forward, to goals and growth. The two are often held in the same meeting, so say which one is happening.</p>
<p>Appraisals serve several purposes:</p>
<ul>
<li>communicating the firm's goals;</li>
<li>clarifying roles;</li>
<li>recognizing accomplishments;</li>
<li>identifying training needs;</li>
<li>giving a basis for salary and promotion decisions;</li>
<li>protecting the firm against employment litigation, by recording performance fairly.</li>
</ul>
<p>The best appraisals:</p>
<ul>
<li>rest on facts and specific examples;</li>
<li>cover the whole period, not just the latest project;</li>
<li>contain nothing the employee has not already heard in regular feedback;</li>
<li>treat the reviewer as a coach as well as a judge.</li>
</ul>
<p>Many firms review once a year; some advisers recommend twice a year or quarterly. Whether to discuss salary in the same meeting is debated. Whatever the firm decides, it should explain it in advance.</p>
<h4>Planning for the loss of key people</h4>
<p>Succession is not only about who will own the firm. It is also about who will do the work of the people who leave: the senior project architect, the only specification writer, the principal who manages every health care client.</p>
<p>Start by assessing exposure. List the roles where one person holds knowledge or client relationships the firm depends on, and set them against the backlog and the strategic plan. Then close the gap well before the departure:</p>
<ul>
<li>pair the person with successors on live projects;</li>
<li>move their explicit knowledge into firm standards and checklists;</li>
<li>use mentoring to pass on what cannot be written down.</li>
</ul>
<p>Hiring from outside can help. It does not transfer the departing person's project and client knowledge, and it takes time.</p>`,
  example: { title: "Worked example: when one person is a single point of failure", html: `
<p><b>Situation.</b> A 16-person firm's specifications are written by one associate, who plans to retire in 14 months. Backlog is 6 months and growing. No one else has written a full project manual.</p>
<p><b>1. Assess the exposure.</b> Every project needs specifications, so the role is critical, and the knowledge is held by one person. Some of it is explicit (the firm's master specification and editing habits) and some is tacit (judgment about products, and working with consultants).</p>
<p><b>2. Choose the response.</b></p>
<ul>
<li><b>Now:</b> name two mid-level architects as successors and pair each with the associate on a live project.</li>
<li><b>Over the year:</b> document the master specification's editing rules as a checklist, and fund outside specification training for the successors.</li>
<li><b>Three months before the retirement:</b> the successors lead a project manual with the associate reviewing.</li>
</ul>
<p><b>3. Check against the backlog.</b> Pairing takes some of the associate's billable time. Budget it as prevention cost rather than treating it as lost utilization.</p>
<p><b>Result.</b> A development plan that moves both kinds of knowledge before the person leaves.</p>
<p><b>Common errors.</b> Waiting until the retirement date to hire; treating mentoring as optional while projects are busy; cutting the training budget when the firm most needs it.</p>` },
  mistakes: [
    "Treating mentoring as onboarding or software training. Mentoring is about career, judgment and the firm's direction.",
    "Saving all feedback for the annual review. Nothing in an appraisal should surprise the employee.",
    "Thinking succession planning is only about ownership. Key roles and client relationships need successors too.",
    "Cutting training to fund growth when key people are about to leave. That converts a manageable gap into a crisis."],
  exam: "Resource items describe a staffing change (retirements, growth, a new service) and ask which action best protects the firm. The strongest answers develop people inside the firm, early, and tie development to the backlog and the strategic plan.",
  claims: [
    S("Professional development is a cycle: job descriptions, individual goal setting, performance reviews, training programs, mentoring programs and succession planning, within the firm's strategy (Figure 8.5).", "p. 488", "8.4"),
    S("A degree and IDP are only the beginning of a career of professional development.", "p. 488", "8.4"),
    S("Targeted training includes emerging leader training and supervisor training (including performance appraisals, delegation, conflict resolution).", "p. 489", "8.4"),
    S("Training should be planned in the context of the firm's goals and strategic plan; e.g., consultants or contractors reviewing a set of construction documents with staff.", "p. 489", "8.4"),
    S("Training sources include senior staff, allied firms, consultants, construction partners, conferences, online programs and AIA component continuing education programs.", "p. 491", "8.4"),
    S("Mentoring speeds productivity, provides feedback, improves recruiting, provides a foundation for succession planning; supports retention and increasing licensed staff.", "p. 491", "8.4"),
    S("Mentoring needs leadership commitment and at minimum defined expectations, communication, matching, agreed responsibilities, training and evaluation.", "p. 491–492", "8.4"),
    S("Mentoring is not onboarding, job skills training or computer training; mentors advise on the firm's strategy, licensure and career.", "p. 492", "8.4"),
    S("Mentoring programs are informal or formal.", "p. 492", "8.4"),
    S("Mentoring need grows as many firm owners plan for retirement.", "p. 498", "8.4"),
    S("A performance appraisal looks backward at performance; professional development looks forward; appraisal purposes include salary and promotion decisions and protection against employment litigation.", "p. 499", "8.4"),
    S("Best appraisals rest on facts and specific examples, contain nothing new to the employee, reflect the whole period, and treat the reviewer as a coach.", "p. 499–500", "8.4"),
    S("Many firms review annually; some consultants recommend semiannual or quarterly reviews; linking appraisals to salary is debated and should be explained in advance.", "p. 499–500", "8.4"),
    D("AXP requires 3,740 hours in six experience areas: Practice Management 160, Project Management 360, Programming & Analysis 260, Project Planning & Design 1,080, Project Development & Documentation 1,520, Construction & Evaluation 360.", "NCARB, AXP Guidelines (effective Nov. 18, 2025)", "p. 17"),
    D("Setting A: work for an architecture firm under an architect licensed in a U.S. or Canadian jurisdiction, minimum 1,860 hours; setting O: outside an architecture firm, maximum 1,860 hours; setting A work must be paid.", "NCARB, AXP Guidelines (effective Nov. 18, 2025)", "p. 17–18"),
    D("AXP supervisors are usually registered architects, must hold an active license when the experience occurs, need not be registered in the candidate's jurisdiction; no self-supervision; supervision may be remote if the supervisor maintains control over the work.", "NCARB, AXP Guidelines (effective Nov. 18, 2025)", "p. 19–20"),
    D("Experience submitted within one year earns full credit; later experience is accepted at 75%.", "NCARB, AXP Guidelines (effective Nov. 18, 2025)", "p. 20"),
    D("The previous rule required reporting within eight months for full credit; the change took effect November 18, 2025.", "Kentucky Board of Architects, ARE and experience requirements", "web page boa.ky.gov, read 2026-12-14"),
    P("AIA architect members must complete 18 learning units a year, at least 12 in health, safety and welfare; state requirements vary.", "AIA, FAQ and state CE requirements", "aia.org/faq and aia.org/career-growth/aia-state-requirements, read 2026-12-14"),
    I("The Handbook's Intern Development Program (IDP) is the predecessor of the AXP; the firm-side advice on assigning work across all six areas is Claude's application.", "application"),
    I("Succession of key roles (beyond ownership) and the single-point-of-failure analysis are Claude's application of §8.4 and of PcM 1.1 'assess resources'.", "application"),
    I("Worked example firm is invented.", "illustration")]
},

"tx-pcm-21-financing": { obj: "pcm-2.1", h: "Financing the practice: cash, credit and profit distribution", html: `
<p>A firm can earn a profit and still be unable to pay its staff on Friday. The lessons above show why: revenue is recorded when it is earned, but cash arrives when clients pay. This section covers what a firm does about that gap: how it reads its two kinds of reports, how it judges its balance sheet, when it borrows, and how it decides what profit to distribute.</p>
<h4>Two reports, two questions</h4>
<table class="tbl"><thead><tr><th></th><th>Cash basis</th><th>Accrual basis (modified)</th></tr></thead><tbody>
<tr><td>Records</td><td>Income received and salaries and expenses paid: a checkbook approach</td><td>Fees and expenses invoiced to clients, and costs incurred, in the period; not earned work that has not been billed (work in progress)</td></tr>
<tr><td>Answers</td><td>How much cash does the firm have?</td><td>Did the firm make a profit?</td></tr>
<tr><td>Main use</td><td>Cash flow and taxes</td><td>Net profit and the key performance indicators</td></tr>
</tbody></table>
<p>The two do not line up in time. Salaries and most vendor invoices are paid soon after they are incurred, while client payments may take 30 to 120 days or more. So before deciding to distribute any profit, a firm must look at <b>both</b>: the accrual report says whether there is a profit, and the cash report says whether there is cash to pay it out.</p>
<p>Keep two terms apart. <b>Net profit</b> is what remains after all direct and indirect labor and expenses, before distributions and tax. <b>Current earnings</b> is what remains after distributions and tax.</p>
<h4>Collecting what is owed</h4>
<p>Collections are the firm's cheapest source of cash. Clients should ideally pay within 30 days of the invoice and certainly within 60, and an invoice unpaid after 30 days needs attention. The Handbook's <b>aged accounts receivable</b> indicator measures the average wait:</p>
<p class="tx-formula">average annual accounts receivable ÷ (net operating revenue ÷ 365) = days before payment</p>
<p>Its target is 60 to 90 days. Beyond 90 days, the firm is in effect lending money to its client at no interest.</p>
<h4>Reading the balance sheet</h4>
<table class="tbl"><thead><tr><th>Indicator</th><th>Formula</th><th>Handbook target</th></tr></thead><tbody>
<tr><td>Solvency (current ratio)</td><td>current assets ÷ current liabilities</td><td>at least 1.5 to 1</td></tr>
<tr><td>Liquidity (quick ratio)</td><td>(cash + accounts receivable + work in progress) ÷ current liabilities</td><td>at least 1.0 to 1</td></tr>
<tr><td>Leverage (debt to equity)</td><td>total liabilities ÷ total equity × 100</td><td>under 35%</td></tr>
<tr><td>Return on equity</td><td>(net operating revenue − total expenses) ÷ total equity × 100</td><td>at least the planned net profit (20% or more)</td></tr>
</tbody></table>
<p>Read them together. A firm can meet the current ratio while most of its current assets are slow receivables; the quick ratio and the receivables age show whether those assets will turn into cash in time.</p>
<h4>Borrowing</h4>
<p>A <b>line of credit</b> is an agreement under which a bank will lend the firm funds up to a set limit. The firm draws on it when cash runs short and repays it as clients pay, so it suits the timing gap between doing work and being paid. New firms without a credit history can find it hard to qualify for loans and lines of credit. Any borrowing costs interest and adds to liabilities, which raises the leverage ratio.</p>
<p>The Handbook is blunt about one use. Some firms with a profit on paper but too little cash draw on the line of credit, or take a loan, to pay bonuses or other distributions. For most firms, it says, taking on debt to pay bonuses is a decision "laden with risk". Distributing money when there is cash but no profit is, in its words, not necessarily prudent. The remedy is to plan the profit, and how it will be distributed, before the year begins.</p>
<h4>Owners' capital and retained earnings</h4>
<p>Besides borrowing, a firm is financed by its owners. Its <b>equity</b> is the value of its shares, the capital its owners invested, and its cumulative <b>retained earnings</b>: net income kept in the firm rather than paid out. Retaining profit raises equity, which lowers the debt-to-equity ratio and gives the firm a cushion for slow collections and downturns. It costs no interest, but it is money the owners did not take home.</p>
<h4>Planning for the cycle</h4>
<p>Architecture depends on construction, one of the most cyclical parts of the economy. The Handbook calls economic cycles the most powerful business force facing the profession. Over the 31 years from 1980 to 2011 it counts three major expansions and parts of at least four major contractions. Downturns bring staffing cuts, overhead adjustments, more marketing and possible credit problems. Firms prepare by holding cash reserves and credit before they need them, and by diversifying. Different building sectors move at different times: housing tends to turn first, commercial and industrial work about 12 to 18 months later, and institutional work 6 to 9 months after that.</p>`,
  example: { title: "Worked example: profitable, but can it pay a bonus?", html: `
<p>A 12-person firm closes its year with an accrual-basis net profit of $120,000. Net operating revenue was $900,000. The partners want to pay $100,000 in bonuses. From the balance sheet: cash $60,000, accounts receivable $300,000, work in progress $40,000, total current assets $450,000, current liabilities $250,000, total liabilities $300,000, equity $700,000. Monthly payroll is about $70,000.</p>
<p><b>1. Solvency.</b> $450,000 ÷ $250,000 = 1.8. Above the 1.5 minimum.</p>
<p><b>2. Liquidity.</b> ($60,000 + $300,000 + $40,000) ÷ $250,000 = 1.6. Above 1.0.</p>
<p><b>3. Leverage.</b> $300,000 ÷ $700,000 × 100 = about 42.9%. Above the 35% target already.</p>
<p><b>4. Receivables age.</b> $900,000 ÷ 365 = about $2,466 a day. $300,000 ÷ $2,466 = about 122 days, well past the 90-day limit.</p>
<p><b>Reading.</b> The profit is real, but the cash is not there: $60,000 is less than one month of payroll. Paying $100,000 now means drawing on the line of credit, which pushes leverage further over target. If collections came down to 75 days, receivables would be about 75 × $2,466 = $185,000, freeing about $115,000. The sound order is to collect first, then pay the bonus in stages as cash arrives, and to set next year's distribution policy in the profit plan.</p>
<p><b>Common errors.</b> Reading the accrual profit as available cash; looking at the current ratio without the age of the receivables; treating a line of credit as a source of bonuses rather than a bridge for timing.</p>` },
  mistakes: [
    "Treating accrual-basis net profit as cash available to distribute. Check the cash-basis report first.",
    "Using a line of credit or a loan to pay bonuses. The Handbook calls this laden with risk for most firms.",
    "Judging liquidity by the current ratio alone when receivables are old.",
    "Confusing net profit (before distributions and tax) with current earnings (after them).",
    "Planning distributions after the year closes instead of in the profit plan before it starts."],
  exam: "Items give a firm's statements and ask whether it can distribute profit, which ratio signals trouble, or what to do about a cash shortfall. Check the cash report against the accrual profit, compute the receivables age, and prefer collecting, planning and retaining profit over borrowing to pay owners.",
  claims: [
    S("Cash-basis accounting records income received and salaries and expenses paid (a checkbook approach) and is the basis most commonly used for taxes.", "p. 410", "7.2"),
    S("Modified accrual basis records revenue from fees and expenses invoiced to clients and costs incurred in the period; it does not include work in progress.", "p. 410–411", "7.2"),
    S("Net profit is before distributions and tax; current earnings are after them.", "p. 410", "7.2"),
    S("Salaries and vendor invoices are paid soon after they are incurred, while income may not arrive for 30 to 120 days or more.", "p. 411", "7.2"),
    S("Accrual basis establishes net profit and cash basis establishes available cash; both must be consulted before deciding on profit distribution.", "p. 411", "7.2"),
    S("Invoices should ideally be paid within 30 days and not later than 60; nonpayment beyond 30 days is a problem to resolve quickly.", "p. 411", "7.2"),
    S("Aged accounts receivable formula: average annual AR ÷ (NOR ÷ 365); target 60–90 days; over 90 days means lending to the client at zero cost.", "p. 418", "7.2"),
    S("Solvency (current ratio) = current assets ÷ current liabilities, minimum 1.5 to 1.", "p. 418", "7.2"),
    S("Liquidity (quick ratio) = (cash + AR + work in progress) ÷ current liabilities, minimum 1.0 to 1.", "p. 418", "7.2"),
    S("Leverage (debt to equity) = total liabilities ÷ total equity × 100, target under 35%.", "p. 418", "7.2"),
    S("Return on equity = (NOR − total expenses) ÷ total equity × 100, target at least the planned net profit (20% or more).", "p. 418", "7.2"),
    S("Firms short of cash sometimes draw on a line of credit or take a loan to pay distributions; taking on debt to pay bonuses is laden with risk for most firms.", "p. 415", "7.2"),
    S("Distributing when there is cash but no net profit is not necessarily prudent; plan profit and its distribution before the year starts.", "p. 415", "7.2"),
    S("Economic cycles are the most powerful business force facing the profession; diversification is a traditional strategy for steadier revenue.", "p. 405", "7.1"),
    S("Over 31 years (1980–2011): three major expansions and parts of at least four major contractions; declines bring staffing reductions, overhead adjustments, more marketing and potential credit issues.", "p. 402", "7.1"),
    S("Housing cycles generally come first, commercial/industrial 12 to 18 months later, institutional 6 to 9 months after that.", "p. 406", "7.1"),
    S("Line of credit: an agreement whereby a bank agrees to lend the firm funds up to a set limit (glossary).", "p. 1129"),
    S("New firms without an established credit history can find it difficult to qualify for loans and lines of credit.", "p. 194", "5.2"),
    S("Equity is the value of shares, capital invested by shareholders, and cumulative retained earnings.", "p. 426", "7.3"),
    S("Retained earnings: the portion of net income accumulated in the corporation and not distributed (glossary).", "p. 1135"),
    I("That borrowing raises the leverage ratio and that retained profit lowers it follow from the leverage formula (p. 418); interest cost is general knowledge.", "follows from a sourced formula"),
    I("Worked example figures are invented; arithmetic recomputed (1.8; 1.6; 42.9%; about 122 days; about $115,000 freed at 75 days).", "calculation recomputed; inputs fictional")]
},

"tx-pcm-21-projects": { obj: "pcm-2.1", h: "From project budgets to firm results", html: `
<p>A firm's profit is the sum of its projects. If a project's labor runs over plan, the fee it earns pays for more hours, and the profit planned for the firm shrinks with it. This section follows the money from a project budget to the firm's statements, using the terms project managers and accounting staff share.</p>
<h4>Setting the budget</h4>
<p>The Handbook describes three approaches, and says all three are needed:</p>
<ol>
<li><b>Top-down.</b> Formula-driven: the gross fee, often a percentage of construction cost, is split into consultant fees, the architect's net service revenue, direct expenses and contingency, and the labor budget is spread over the phases by set percentages. With good historical data it can be accurate; without it, as on a new project type, it is not detailed enough to run the job.</li>
<li><b>Bottom-up.</b> Built from the project work plan: tasks, staff and hours drawn from the actual scope and schedule.</li>
<li><b>Both.</b> Compare the two. If the bottom-up hours cost more than the top-down labor budget, the fee or the scope needs attention before the contract is signed.</li>
</ol>
<p>The Handbook's top-down example: a $10,000,000 construction cost at a 7% fee gives a $700,000 gross fee. Consultants take 40%, or $280,000, leaving $420,000 of net service revenue. After $21,000 each for direct expenses and contingency, the project labor budget is $378,000.</p>
<h4>The monitoring vocabulary</h4>
<table class="tbl"><thead><tr><th>Term</th><th>Meaning</th></tr></thead><tbody>
<tr><td>Net service revenue (NSR)</td><td>Gross fee minus consultant fees</td></tr>
<tr><td>Planned cost</td><td>Labor hours and dollars planned at the start</td></tr>
<tr><td>Job to date (JTD)</td><td>Hours and dollars spent so far</td></tr>
<tr><td>Estimate to complete (ETC)</td><td>Hours and dollars still needed to finish</td></tr>
<tr><td>Estimate at completion (EAC)</td><td>JTD + ETC</td></tr>
<tr><td>Percent complete</td><td>The work actually in place, judged by the people doing it; not the share of hours or dollars spent</td></tr>
<tr><td>Planned multiplier</td><td>NSR ÷ planned cost</td></tr>
<tr><td>EAC multiplier</td><td>NSR ÷ EAC labor dollars</td></tr>
<tr><td>Earned revenue</td><td>Percent complete × NSR, the revenue recognized in the accrual accounts</td></tr>
<tr><td>Billed not earned / earned not billed</td><td>The gap between what has been invoiced and what has been earned, in either direction</td></tr>
</tbody></table>
<p>The Handbook singles out one figure: the estimate to complete is the single most important factor in tracking a project, and it must be done honestly, accurately and regularly. Hours already spent cannot be changed; the remaining work can still be planned and controlled.</p>
<h4>Why percent complete must be judged, not calculated</h4>
<p>If percent complete were simply hours spent divided by hours budgeted, a project that is burning hours too fast would look further along than it is, and the overrun would stay hidden until the budget ran out. Judging the work in place, deliverable by deliverable, and comparing it with the share of budget spent is what exposes trouble early. In one Handbook example the reported percent complete was 72% while 57% of the budgeted hours had been spent: a project ahead of its budget.</p>
<h4>From the project to the firm</h4>
<ul>
<li><b>Revenue.</b> Earned revenue on each project feeds the firm's accrual statements. Overstating percent complete overstates the firm's revenue and profit for the period; the correction comes later, as a loss.</li>
<li><b>Profit.</b> Each dollar of labor over plan costs more than a dollar of fee. The Handbook converts a labor overrun into a loss by multiplying it by the planned multiplier, because each hour also carries overhead and the profit the firm expected to make on it.</li>
<li><b>Cash.</b> Earned-not-billed amounts are work in progress: profit on paper, not yet invoiced. Billing promptly when work is earned shortens the time before cash arrives.</li>
<li><b>Planning.</b> The firm's annual budget assumes each project delivers its planned multiplier. Projects tracking below it tell leadership early that the year's profit plan is at risk.</li>
</ul>`,
  example: { title: "Worked example: the overrun the firm will feel", html: `
<p>A project has net service revenue of $400,000 and a planned labor cost of $130,000. At the end of design development, job-to-date labor is $90,000 and the team estimates $60,000 more to finish. The project manager judges the work 55% complete. The firm has billed $240,000.</p>
<p><b>1. Planned multiplier.</b> $400,000 ÷ $130,000 = 3.08 (rounded).</p>
<p><b>2. Estimate at completion.</b> $90,000 + $60,000 = $150,000.</p>
<p><b>3. Planned − EAC.</b> $130,000 − $150,000 = −$20,000 of labor over plan.</p>
<p><b>4. Effect on the firm.</b> −$20,000 × 3.08 = about −$61,600 against the profit the firm planned to earn on this project.</p>
<p><b>5. EAC multiplier.</b> $400,000 ÷ $150,000 = about 2.67, down from 3.08. If the firm's break-even multiplier were near 2.7, this project would now earn almost nothing.</p>
<p><b>6. Earned revenue.</b> 55% × $400,000 = $220,000. Billed is $240,000, so $20,000 is billed but not earned. Recording the $240,000 as revenue would overstate the firm's profit this month.</p>
<p><b>What to do.</b> Recheck the ETC task by task; look for added scope that should be an additional service; reassign or redesign the remaining work; and tell firm leadership now, because the annual profit plan assumed 3.08.</p>
<p><b>Common errors.</b> Taking percent complete from hours spent; ignoring the ETC because the JTD looks fine; treating a $20,000 labor overrun as a $20,000 loss.</p>` },
  mistakes: [
    "Calculating percent complete from hours or dollars spent. It is a judgment of work in place.",
    "Watching job-to-date cost and ignoring the estimate to complete, which the Handbook calls the most important figure.",
    "Treating a labor overrun as costing only its own amount. Overhead and planned profit ride on each labor dollar.",
    "Relying on a top-down budget alone for a project type the firm has not done before.",
    "Recording billed amounts as earned revenue."],
  exam: "Items give planned cost, job-to-date and estimate-to-complete figures and ask for EAC, a multiplier, earned revenue or the profit effect, or ask what the project manager should do next. Compute EAC = JTD + ETC, compare it with the plan, and remember that percent complete is judged, not calculated from hours.",
  claims: [
    S("Three approaches to project budgeting: top-down, bottom-up, and a combination; all three are necessary.", "p. 623", "10.3"),
    S("Top-down budgets are formula-driven, typically from a percentage of construction cost, split into consultant fees, net service revenue and direct expenses, then distributed by phase; accurate with historical data.", "p. 623", "10.3"),
    S("Without historical data, as on a new project type, top-down budgeting does not give enough detail; the project work plan is the basis of a bottom-up budget.", "p. 623", "10.3"),
    S("Top-down example: $10,000,000 at 7% = $700,000 gross fee; consultants 40% = $280,000; NSR $420,000; direct expense and contingency $21,000 each; labor budget $378,000.", "p. 623", "10.3"),
    S("Definitions of NSR, planned cost, JTD, ETC, EAC, planned multiplier and EAC multiplier.", "p. 636", "10.3"),
    S("Percent complete is the work in place expressed as a subjective percentage, not the percentage of labor hours or dollars spent.", "p. 636", "10.3"),
    S("Earned revenue is recognized in the accrual system as subjective percent complete × NSR; billed-not-earned and earned-not-billed defined.", "p. 636", "10.3"),
    S("Estimate to complete is the single most important factor in project tracking and must be done honestly, accurately and regularly.", "p. 636", "10.3"),
    S("The ETC can still be controlled, unlike hours already spent.", "p. 636", "10.3"),
    S("A labor overrun is converted to a project loss by multiplying Planned − EAC by the planned multiplier (−$64,425 × 3.06 = −$197,141).", "p. 637", "10.3"),
    S("Reported percent complete is entered by the project personnel best placed to judge progress, not calculated; example 72% complete with 57% of budgeted hours spent.", "p. 637–638", "10.3"),
    S("Accrual accounting earns revenue by the work in place; all firms use the cash basis for cash flow and tax.", "p. 623", "10.3"),
    I("Links from project figures to the firm's statements (overstated percent complete overstating profit; projects below plan signalling the annual profit plan is at risk) are Claude's synthesis of §7.2 and §10.3.", "synthesis"),
    I("Worked example figures are invented; arithmetic recomputed (3.08; $150,000; −$20,000; about −$61,600; 2.67; $220,000; $20,000).", "calculation recomputed; inputs fictional")]
},
"tx-pcm-22-disputes": { obj: "pcm-2.2", h: "Resolving disputes: from negotiation to litigation", html: `
<p>Disputes are expensive, slow and stressful, and the Handbook's first advice is to prevent them. When one starts anyway, the agreement decides how it will be resolved. This section covers prevention, the steps in B101–2017, and how mediation, arbitration and litigation differ.</p>
<h4>Preventing disputes</h4>
<p>The Handbook names three tools, in order: <b>client selection</b>, <b>client education</b> and <b>contract documentation</b>. Most architects screen clients to some degree; where they fall short is in educating the client about the realities of design and construction before signing, and writing what was agreed into the contract.</p>
<p>Two kinds of contract language cause more avoidable disputes than any other: <b>absolutes</b> (promises of perfection, which the law does not expect and insurance does not cover) and <b>ambiguities</b> (open-ended duties with no limit). Useful responses include:</p>
<ul>
<li>stating that the standard of care is the limit of the architect's duty, not a floor;</li>
<li>saying plainly that the standard of care is not a guarantee of perfection, and that the owner should carry contingencies for reasonable clarifications and corrections;</li>
<li>stating that the architect has no obligations for the project except those in the agreement, which guards against scope creep.</li>
</ul>
<p><b>Put it in the agreement or lose it.</b> B101–2017 §13.1 says the agreement is the entire and integrated agreement and supersedes all prior negotiations and agreements, written or oral. Even without that clause, the parol evidence rule generally keeps earlier understandings out when the written contract looks complete. In one Handbook case, a 100-point memorandum the parties had negotiated over three days was excluded from a $7.5 million claim because its points were not in the written agreement.</p>
<h4>The B101–2017 sequence</h4>
<ol>
<li><b>Mediation first.</b> Mediation is a condition precedent to binding dispute resolution (§8.2.1). The request is made in writing to the other party and filed with the administrator, the American Arbitration Association under its Construction Industry Mediation Procedures unless the parties agree otherwise (§8.2.2). A party may file for binding resolution at the same time, but that proceeding is stayed for 60 days while mediation goes ahead. The parties share the mediator's fee equally; mediation is held where the project is located; and an agreement reached is enforceable as a settlement agreement (§8.2.3). A lien deadline can be met before mediation ends (§8.2.1).</li>
<li><b>Binding resolution, as selected.</b> The parties check a box: arbitration, litigation, or another method (§8.2.4). <b>If they check nothing, the dispute goes to court.</b></li>
<li><b>If arbitration is selected</b>, it is administered by the AAA under its Construction Industry Arbitration Rules unless agreed otherwise (§8.3.1), and the award is final, with judgment entered on it in court (§8.3.3). Either party may consolidate related arbitrations or join a party substantially involved, but a party being joined must consent in writing (§8.3.4).</li>
</ol>
<h4>Mediation</h4>
<p>Mediation is facilitated negotiation: a neutral person helps the parties reach their own agreement and decides nothing. What is said in mediation is generally confidential and privileged. A typical day opens with a joint session and then moves to "shuttle diplomacy", with the mediator carrying offers between rooms. Mediation succeeds most often when:</p>
<ul>
<li>people with the facts and the authority to settle attend in person;</li>
<li>the mediator has subject-matter and process expertise, energy, empathy and persuasive perspective;</li>
<li>positions are exchanged well ahead, about a week to 10 days;</li>
<li>it happens early, before money is spent and relationships are damaged.</li>
</ul>
<p>Any settlement should be written down at once and should say exactly which parties and claims it releases; ideally it is a release of the whole project.</p>
<h4>Arbitration and litigation compared</h4>
<p>Arbitration is private, binding decision by one or more neutrals the parties choose. It exists only if the parties agreed to it, in the contract or after the dispute arises, and it binds only parties who agreed. That is why the owner, architect, consultant and contractor agreements should send disputes to the same forum: in one Handbook case, an architect whose agreements named different arbitration providers had to fight two arbitrations and a lawsuit at once.</p>
<table class="tbl"><thead><tr><th>Arbitration</th><th>Litigation</th></tr></thead><tbody>
<tr><td>Parties help choose the decision maker, who can be expert in construction</td><td>Court-appointed judge, or a lay jury</td></tr>
<tr><td>Private; awards not published</td><td>Public</td></tr>
<tr><td>Usually faster</td><td>Court congestion causes delay</td></tr>
<tr><td>Only parties who agreed</td><td>All parties can be brought in</td></tr>
<tr><td>Limited discovery, unless the parties agree more</td><td>Broad, expensive discovery</td></tr>
<tr><td>Very limited review of the award</td><td>Appeal to a higher court</td></tr>
</tbody></table>
<p>Arbitration is not always cheaper: arbitrators are paid, a three-member panel roughly triples that cost, and fees for even a short arbitration can reach five figures. Critics also say arbitrators tend to split the difference. Litigation is the default: without an agreement to do otherwise, disputes go to the courts. Some courts now appoint special masters who tailor discovery and run settlement talks much like mediation.</p>
<p>Finally, the Handbook's simplest advice: often the parties just need to talk to each other, and listen, before they put positions in writing.</p>`,
  example: { title: "Worked example: which forum, and who is in it?", html: `
<p>An owner withholds $85,000 of the architect's fee, claiming the mechanical design caused a $400,000 redesign during construction. The owner–architect agreement is B101–2017 with no box checked in §8.2.4. The architect's agreement with its mechanical engineer calls for arbitration with a different provider. The owner–contractor agreement says nothing about arbitration.</p>
<p><b>1. First step.</b> Mediation is a condition precedent. Either party requests it in writing. If the architect also needs to protect a lien deadline, it may do so without waiting (§8.2.1).</p>
<p><b>2. Binding forum with the owner.</b> No box was checked, so the dispute between owner and architect goes to court.</p>
<p><b>3. The engineer.</b> The engineer agreed to arbitrate, not to be sued in court with the owner. The architect may end up in a lawsuit with the owner and a separate arbitration with its engineer, with the risk of inconsistent results.</p>
<p><b>4. Lesson for next time.</b> Choose the same method in every agreement on the project and keep the joinder provisions consistent, so every party can be in one proceeding.</p>
<p><b>Common errors.</b> Assuming arbitration is the AIA default (it was before 2007; in the 2017 forms the default is litigation); skipping mediation; thinking an arbitrator can bind a party who never agreed to arbitrate.</p>` },
  mistakes: [
    "Assuming arbitration is the default in B101–2017. If no method is checked, disputes go to litigation.",
    "Skipping mediation. In the AIA forms it is a condition precedent to binding dispute resolution.",
    "Thinking a mediator decides the dispute. Only the parties can agree to a settlement.",
    "Assuming arbitration is always cheaper and that its award can be appealed like a court judgment.",
    "Relying on promises made in negotiations that never made it into the written agreement."],
  exam: "Items describe a dispute and ask what happens first, which forum applies given the boxes checked, who can be made a party, or which forum suits the client's priorities (privacy, speed, expert decision maker, appeal). Start with mediation, then read the agreement's selection, then check whether every party agreed to the same forum.",
  claims: [
    S("The three most powerful tools to prevent disputes are client selection, client education and contract documentation; most fail at education and documentation.", "p. 1030", "16.4"),
    S("'Absolutes' and 'ambiguities' lead to more avoidable disputes than any other contract issues.", "p. 1030", "16.4"),
    S("Clauses that state the standard of care is the limit of responsibility, disclaim perfection with owner contingencies, and limit obligations to those expressly set forth.", "p. 1031", "16.4"),
    B("The agreement is the entire and integrated agreement and supersedes prior negotiations, representations or agreements, written or oral.", "§ 13.1"),
    S("Parol evidence rule; the memorandum with over 100 initialed points was excluded from a $7.5M claim.", "p. 1031", "16.4"),
    B("Mediation is a condition precedent to binding dispute resolution; lien deadlines may be met first.", "§ 8.2.1"),
    B("Mediation is administered by the AAA under its Construction Industry Mediation Procedures unless agreed otherwise; written request; binding proceedings filed concurrently are stayed 60 days.", "§ 8.2.2"),
    B("Mediator's fee and filing fees shared equally; held where the project is located; agreements enforceable as settlement agreements.", "§ 8.2.3"),
    B("Binding method chosen by check box (arbitration, litigation, other); if none is selected, disputes go to a court of competent jurisdiction.", "§ 8.2.4"),
    B("Arbitration administered by the AAA under its Construction Industry Arbitration Rules unless agreed otherwise; the award is final.", "§ 8.3.1, § 8.3.3"),
    B("Consolidation and joinder; a party sought to be joined must consent in writing.", "§ 8.3.4"),
    S("Mediation is facilitated negotiation, confidential and privileged; joint session then shuttle diplomacy; mediators do not decide.", "p. 1033–1034", "16.4"),
    S("Factors for success: party participation and authority, mediator selection (expertise, energy, empathy, persuasion), advance exchange about a week to 10 days ahead, timing.", "p. 1033–1035", "16.4"),
    S("Settlements should be written promptly and specify parties and scope of release, ideally a project release.", "p. 1035", "16.4"),
    S("Arbitration requires agreement; parties are bound only if they agreed; the architect forced into two arbitrations and a lawsuit.", "p. 1036", "16.4"),
    S("Perceived advantages and downsides of arbitration, including limited discovery, limited review, cost into five figures and compromise awards; a panel triples the cost.", "p. 1036–1037", "16.4"),
    S("Table 16.3 comparing arbitration and litigation.", "p. 1038", "16.4"),
    S("Litigation is the default venue absent an agreement; special masters tailor discovery and run settlement talks.", "p. 1038–1039", "16.4"),
    S("Sometimes the parties just need to talk to each other and listen.", "p. 1039", "16.4"),
    S("B141–1997 used mediation then arbitration; from 2007 the AIA forms let the parties choose arbitration or litigation.", "p. 1032–1033", "16.4"),
    I("Worked example facts are invented; the conclusions apply the B101–2017 provisions cited above.", "application; inputs fictional")]
},

"tx-pcm-22-law": { obj: "pcm-2.2", h: "Contract and tort: how architects become liable", html: `
<p>An architect's legal exposure comes from two directions. <b>Contract</b> liability comes from promises the architect made. <b>Tort</b> liability comes from duties the law imposes whether or not anything was promised; for architects the main tort is negligence. Chapter 1.4 covers how negligence is proven. This section covers how a contract is formed, how its terms are read, and when an architect answers for what other people did.</p>
<h4>What makes a contract</h4>
<ul>
<li><b>Mutual agreement.</b> Offer and acceptance produce a "meeting of the minds" on the essential terms. Until both sides agree the identical terms, there is no agreement, and points raised but never agreed are not part of it.</li>
<li><b>Consideration.</b> Each party gives something of legal value; mutual promises count. The architect promises services and the client promises payment. Past consideration does not count: a promise to pay overdue invoices in exchange for more services fails for lack of consideration, even if the architect agreed.</li>
<li><b>Capacity.</b> Legal ability to contract. Felony convictions or debarment can bar contracting with governments.</li>
<li><b>Legal purpose.</b> A contract to do something illegal is void. An architect who contracts for services in a state where it is not licensed may be left unable to collect its fee.</li>
<li><b>Contractual intent.</b> Fraud, material misrepresentation, mutual mistake, undue influence or duress can defeat it. Hard bargaining is not duress: accepting a poor fee in a bad economy is still a contract.</li>
</ul>
<p><b>Writing.</b> Only some contracts must be in writing to be enforced (the statute of frauds), such as interests in real estate and contracts that cannot be performed within a year. For architects, one matters most: a transfer of copyright must be in writing. Handing over drawings, even electronic files, does not transfer the copyright in them.</p>
<h4>Essential, express and implied terms</h4>
<p>A contract must be definite enough to enforce. The essentials are the services, the time and the price. If compensation is missing, a court may imply "reasonable compensation"; if time is missing, a "reasonable time". It is far better to write them down.</p>
<p><b>Express terms</b> are those actually agreed, orally or in writing. Some duties must be express to be enforced; indemnifying another party is one. Once the agreement is written, it generally replaces earlier understandings, and most courts will not let outside evidence add to a written contract that looks complete. Words are read by their reasonable meaning or trade usage. "Estimate" and "inspection" cause trouble because clients may not know their special meaning.</p>
<p><b>Implied terms</b> follow from what the parties undertook. Under the standard of care, an architect is impliedly bound to design to the building code. Whether a code violation is negligence in itself or only evidence of negligence varies by state. Terms that set a higher standard than the law, such as warranties, must be scrutinized because insurance may not cover them.</p>
<h4>Who can sue: privity and third parties</h4>
<p><b>Privity</b> is the direct contractual relationship between the parties. Contract claims generally run only between parties in privity, and B101–2017 §10.5 states that nothing in the agreement creates a contractual relationship with, or a cause of action in favor of, a third party. That clause does not stop tort claims: many states let foreseeable third parties sue an architect in negligence for physical injury and sometimes property damage. A <b>third-party beneficiary</b> is someone who is not a party to a contract but has a direct interest in its terms; owner–architect agreements commonly disclaim third-party beneficiary status, as §10.5 does.</p>
<h4>Liability for others: agency and vicarious liability</h4>
<p>An <b>agent</b> acts on behalf of a <b>principal</b>, and the principal is bound by acts within the agent's authority. Employees are agents of the firm; corporate officers are agents of the corporation; partners are both agents and principals for each other. Under the owner–architect agreement, the architect may be the owner's agent for certain tasks, and must know where that authority ends.</p>
<ul>
<li><b>Employees.</b> The firm is generally responsible for its employees' acts and omissions on a project. The exception is conduct clearly outside the employee's role.</li>
<li><b>The architect's consultants.</b> Consultants are independent professionals held to their own standard of care, but courts have often held the architect liable to the owner for their work because the architect contracted to provide the whole design. The architect may claim indemnity from the consultant, which helps only if the consultant can pay or is adequately insured.</li>
<li><b>The owner's consultants.</b> The architect is usually not responsible for consultants the owner hires directly, unless it agrees to be or acts as if it were, for example by certifying their work for payment or substantial completion.</li>
</ul>`,
  example: { title: "Worked example: a structural error and three claims", html: `
<p>An architect's structural engineer, hired under the architect's consultant agreement, under-designs a transfer beam. Repairs cost $260,000. A worker is hurt when temporary shoring fails during the repair. The owner's separately hired geotechnical engineer also gave the architect a soil report.</p>
<p><b>1. Owner against architect.</b> The owner has a contract with the architect, not the engineer. The architect agreed to provide the whole design, so it is likely answerable to the owner for its consultant's error, in contract and in negligence.</p>
<p><b>2. Architect against engineer.</b> The architect claims indemnity under its consultant agreement. If the engineer's insurance limit is low or the engineer has closed its practice, the architect carries the shortfall.</p>
<p><b>3. Injured worker.</b> The worker has no contract with anyone in the design team, and §10.5 creates no third-party rights. A negligence claim may still be available against the designers, depending on the state.</p>
<p><b>4. The geotechnical report.</b> The owner hired that consultant, so the architect is usually not responsible for its work, unless it agreed to be or acted as though it was.</p>
<p><b>Common errors.</b> Believing the engineer alone answers to the owner; assuming a no-third-party clause blocks all claims by outsiders; thinking an architect is responsible for every consultant on the project.</p>` },
  mistakes: [
    "Assuming a contract exists once the parties start negotiating. Terms not agreed are not part of it.",
    "Treating a promise to pay overdue fees as consideration for new services.",
    "Thinking giving the client the drawings transfers the copyright. A transfer must be in writing.",
    "Believing the architect is never liable for its consultants' errors because they are independent professionals.",
    "Assuming a no-third-party-beneficiary clause prevents negligence claims by injured third parties."],
  exam: "Items describe a contract formation problem, a disputed term or a claim involving a consultant or employee, and ask whether a contract exists, which term governs, or who is liable to whom. Check offer, acceptance and consideration; ask whether a term is express, implied or excluded by the written agreement; and trace the contract lines before the tort duties.",
  claims: [
    S("Mutual agreement through offer and acceptance ('meeting of the minds'); terms not agreed do not become part of the contract.", "p. 1041", "17.1"),
    S("Consideration distinguishes a contract from a gift; mutual promises have value; past consideration or a preexisting obligation does not qualify (past-due invoice example).", "p. 1041", "17.1"),
    S("Capacity; felony convictions and debarment can affect contracting with governments.", "p. 1041", "17.1"),
    S("An illegal purpose voids a contract; an unlicensed architect may be left without recourse to collect fees.", "p. 1041", "17.1"),
    S("Contractual intent may be defeated by mutual mistake, misrepresentation, fraud, undue influence or duress; hard bargaining is not economic duress.", "p. 1041–1042", "17.1"),
    S("Statute of frauds examples; a transfer of copyright must be in writing; transferring drawings does not transfer copyright.", "p. 1042", "17.1"),
    S("Essential terms are services, time and price; missing terms may make a contract fail for indefiniteness; courts may imply reasonable compensation or a reasonable time.", "p. 1042–1043", "17.1"),
    S("Express terms; agreements to indemnify must be express; written contracts supersede prior understandings and courts generally exclude extrinsic evidence; 'estimate' and 'inspection' have special meanings.", "p. 1043", "17.1"),
    S("Implied terms include designing to the building code under the standard of care; negligence per se varies by jurisdiction; terms imposing a higher standard may exceed insurance coverage.", "p. 1043", "17.1"),
    B("Nothing in the agreement creates a contractual relationship with, or a cause of action in favor of, a third party.", "§ 10.5"),
    S("Privity once barred third-party claims; many states extended duties to foreseeable third parties for physical injury and in some cases property damage.", "p. 175", "5.1"),
    S("Agency: employees, corporate officers and partners act as agents; partners are agents and principals for each other; architects acting as the owner's agent must know the limits of their authority.", "p. 173–174", "5.1"),
    S("Architects may be held liable for their consultants because they contracted for the entire design; an indemnity claim may not fully protect the architect if the consultant cannot pay or is underinsured.", "p. 174", "5.1"),
    S("Architects are usually not responsible for owner-hired consultants unless they agree or act in a way that makes them responsible, such as certifying their work.", "p. 174", "5.1"),
    S("The firm is generally responsible for employees' acts and omissions, except where an employee clearly acts beyond the role.", "p. 174", "5.1"),
    S("Tort: a violation of a duty or invasion of a right created by operation of law; a private or civil wrong (glossary).", "p. 1138"),
    S("Third-party beneficiary: someone not a party to a contract who has a direct interest in some or all of its terms (glossary).", "p. 1137"),
    S("Owner–architect agreements commonly disclaim third-party beneficiary status.", "p. 1081", "17.3"),
    I("Worked example facts are invented; the conclusions apply the sources cited above, and state law varies.", "application; inputs fictional")]
},
"tx-pcm-32-documents": { obj: "pcm-3.2", h: "Standard contract documents: AIA series, families and the alternatives", html: `
<p>Most projects in the United States are contracted on standard forms rather than agreements written from scratch. Standard forms are drafted carefully, tested in practice and in the courts, and coordinated with each other, so that the owner–architect agreement, the owner–contractor agreement and the general conditions use the same terms and divide responsibilities the same way. The exam expects you to pick the right form for a relationship and a delivery method.</p>
<h4>The AIA documents: series by relationship</h4>
<p>The AIA publishes more than 100 standard documents. Each document's letter tells you the <b>relationship</b> it governs:</p>
<table class="tbl"><thead><tr><th>Series</th><th>Relationship or use</th><th>Examples</th></tr></thead><tbody>
<tr><td>A</td><td>Owner–contractor (also contractor–subcontractor)</td><td>A101 stipulated sum, A133 CM constructor with GMP, A141 design-build, A201 general conditions</td></tr>
<tr><td>B</td><td>Owner–architect</td><td>B101 standard agreement, B133 CM constructor projects, B143 design-builder–architect</td></tr>
<tr><td>C</td><td>Architect–consultant and other agreements</td><td>C401 architect–consultant</td></tr>
<tr><td>D</td><td>Miscellaneous</td><td>D200 project checklist</td></tr>
<tr><td>E</td><td>Exhibits</td><td>E203 BIM and digital data exhibit</td></tr>
<tr><td>G</td><td>Contract administration and project management forms</td><td>G701 change order, G702/G703 payment application, G704 substantial completion</td></tr>
</tbody></table>
<h4>Families by delivery method</h4>
<p>A <b>family</b> groups documents for one type of project or delivery method, with consistent structure and text across all the relationships on the project. The Handbook lists: Conventional (A201), Construction Manager as Adviser, Construction Manager as Constructor, Design-Build, Integrated Project Delivery, Interiors, International, Small Project, Digital Practice, and the contract administration and project management forms.</p>
<ul>
<li><b>Conventional (A201) family.</b> For design-bid-build and design-negotiate-build: the owner uses the architect's construction documents to obtain bids or proposals. A201 is the general conditions the other agreements refer to; B101–2017 says its terms have the same meaning as in A201–2017.</li>
<li><b>Construction Manager as Adviser (CMa), from 1974.</b> The construction manager advises the owner and holds no construction contracts or construction risk; the owner contracts with each trade (multiple prime contracts) or with one general contractor.</li>
<li><b>Construction Manager as Constructor (CMc), from 1992.</b> The construction manager advises during design and then builds, either at risk under a guaranteed maximum price (A133) or for cost plus a fee.</li>
<li><b>Design-Build.</b> The AIA published the first standard design-build forms in 1985. A141 is the owner–design-builder agreement; the architect usually contracts with the design-builder (B143).</li>
</ul>
<p>Why families matter: mixing forms from different families, or from different publishers, breaks the links between them. Definitions may not match, duties may fall into gaps between documents, and dispute-resolution clauses may send parties to different forums (see the disputes section in Chapter 2.2).</p>
<h4>Other publishers</h4>
<table class="tbl"><thead><tr><th>Publisher</th><th>Who writes it</th><th>Typical use</th></tr></thead><tbody>
<tr><td><b>ConsensusDocs</b></td><td>A coalition of construction-industry associations, launched in 2007 under the leadership of 20 organizations; now more than 40 members and more than 110 documents</td><td>General-purpose construction and design forms, which the publisher describes as fair and balanced risk sharing; the Handbook calls them the AGC ConsensusDocs, after the Associated General Contractors of America</td></tr>
<tr><td><b>EJCDC</b> (Engineers Joint Contract Documents Committee)</td><td>A joint venture of the American Council of Engineering Companies, the National Society of Professional Engineers and the American Society of Civil Engineers</td><td>Engineered construction such as infrastructure and public works; six families: Engineering, Construction, CM as Advisor, CM at Risk, Design/Build, Procurement</td></tr>
<tr><td><b>DBIA</b> (Design-Build Institute of America)</td><td>The design-build industry association</td><td>Design-build only: preliminary agreements (520), lump-sum (525) and cost-plus with GMP option (530) owner–design-builder agreements, general conditions (535), progressive design-build (544), consultant and subcontract forms</td></tr>
</tbody></table>
<p>Each publisher's documents reflect the perspective of the organizations that write them. When an owner proposes a form from another publisher, read it against the architect's usual protections: the standard of care, limitation of liability, waiver of consequential damages (added to the AIA A201 family in 1997), ownership of documents, and dispute resolution. The Handbook notes, for example, that a ConsensusDocs owner–architect agreement requires all parties needed to resolve a claim to be in the same proceeding, and that ConsensusDocs 240 sets firmer mediation deadlines than B101.</p>
<p><b>Canada.</b> Canadian practice uses the Canadian Construction Documents Committee (CCDC) forms; CCDC 2 is the standard stipulated-price contract used across Canada. The ARE tests the AIA documents.</p>`,
  example: { title: "Worked example: assembling the contract set", html: `
<p>A county will build a fire station by CM at risk with a guaranteed maximum price. The architect will use a mechanical engineer and a structural engineer. Which AIA documents fit?</p>
<p><b>1. Owner–construction manager.</b> A133 (CM as constructor, cost of the work plus a fee with a GMP), with A201 as the general conditions.</p>
<p><b>2. Owner–architect.</b> B133, the owner–architect agreement written for CM-constructor projects, so the architect's duties match the CM's role during design. B101 would leave the CM's design-phase services uncoordinated.</p>
<p><b>3. Architect–consultants.</b> C401, which passes the architect's obligations under the owner agreement down to the consultants.</p>
<p><b>4. During construction.</b> G-series forms: change orders, construction change directives, payment applications and certificates of substantial completion.</p>
<p><b>5. If the county insists on its own form or a ConsensusDocs agreement.</b> Compare it clause by clause with B133 for the standard of care, consequential damages, limitation of liability, document ownership, and whether its dispute-resolution clause matches the CM's contract.</p>
<p><b>Common errors.</b> Using A101 (stipulated sum) for a GMP contract; pairing a CM-at-risk agreement with an owner–architect form written for design-bid-build; forgetting the consultant agreements.</p>` },
  mistakes: [
    "Confusing series (the relationship, by letter) with families (the delivery method).",
    "Thinking the G series contains agreements. It holds administration forms such as change orders and payment applications.",
    "Mixing documents from different families or publishers without checking definitions and dispute clauses.",
    "Assuming every publisher's form treats the architect as AIA forms do. Each reflects its authors' perspective.",
    "Treating CM as adviser and CM at risk as the same family. One holds no construction risk; the other builds under a GMP or cost plus fee."],
  exam: "Items name a delivery method and a relationship and ask which document fits, or describe a problem caused by mismatched documents. Identify the relationship (series letter), then the delivery method (family), then check that every agreement on the project comes from the same family.",
  claims: [
    S("The AIA publishes more than 100 standard form documents.", "p. 1093", "17.5"),
    S("Series by letter prefix: A owner–contractor, B owner–architect, C architect–consultant, D miscellaneous, E exhibits, G contract administration and project management forms.", "p. 1100", "17.5"),
    S("A family classifies documents by project type or delivery method and provides consistent structure and text; the listed families.", "p. 1100", "17.5"),
    S("The A201 (conventional) family serves design-bid/negotiate-build: the owner uses the architect's construction documents to obtain bids or proposals.", "p. 1096", "17.5"),
    S("CMa family from 1974: the construction manager advises and holds no construction risk; the owner holds trade contracts (multiple prime) or one general contractor.", "p. 1097", "17.5"),
    S("CMc agreements from 1992: adviser during design and contractor during construction, at risk with a GMP or cost plus fee; A133.", "p. 1097", "17.5"),
    S("The AIA published the first standard design-build documents in 1985; A141.", "p. 1098", "17.5"),
    S("Waiver of consequential damages was added to the A201 family in 1997.", "p. 1097", "17.5"),
    B("Terms in B101 have the same meaning as in A201–2017.", "§ 10.2"),
    S("ConsensusDocs owner–architect provision 9.6 requires all parties necessary to resolve a claim to be in the same proceeding.", "p. 1036", "16.4"),
    S("ConsensusDocs 240: mediation to start within 30 days of demand and finish within 45 days.", "p. 1035", "16.4"),
    P("ConsensusDocs was created in 2007 under the leadership of 20 organizations; over 110 documents and over 40 coalition members; describes its language as fair and balanced.", "ConsensusDocs, About", "consensusdocs.org/about, read 2026-12-14"),
    P("EJCDC comprises ACEC, NSPE and ASCE; publishes six families (Engineering, Construction, CM as Advisor, CM at Risk, Design/Build, Procurement); construction family intended for engineered construction projects; suitable for public and private sector.", "EJCDC, FAQs", "ejcdc.org/faqs, read 2026-12-14"),
    P("DBIA contract documents cover the design-build process from preliminary agreements to final payment; document numbers 520, 525, 530, 535, 540, 544 and others.", "DBIA, Contracts and document library", "dbia.org/contracts and dbia.org/?p=568, read 2026-12-14"),
    S("Document list: B143 design-builder–architect; G701 change order; G702 application and certificate for payment; G703 continuation sheet; G704 certificate of substantial completion; D200 project checklist.", "p. 1109–1111", "17.5"),
    S("C401 architect–consultant agreement in the AIA contract-relationship figures.", "p. 1096", "17.5"),
    D("The owner retains the architect under B133–2019, Owner–Architect Agreement, Construction Manager as Constructor Edition.", "AIA A133–2019", "§ 4.3"),
    B("E203–2013, Building Information Modeling and Digital Data Exhibit, sets the digital-data protocols.", "§ 1.3"),
    S("The Handbook refers to the 'AGC ConsensusDocs'.", "p. 1036", "16.4"),
    D("CCDC 2 is the standard stipulated price construction contract used extensively on projects across Canada.", "OAA Practice Tip PT.23.11, CCDC 2-2020 (2021)", "p. 1"),
    I("Worked example document selection is Claude's application of the families described above.", "application")]
},

"tx-pcm-32-variants": { obj: "pcm-3.2", h: "Multiple prime contracts, bridging and public–private partnerships", html: `
<p>The main delivery methods have variants that the exam likes because each one shifts a familiar risk. To see the shift, start with a 1918 court case.</p>
<h4>The Spearin doctrine and the "Spearin gap"</h4>
<p>In <i>United States v. Spearin</i> (1918), the Supreme Court held that a contractor bound to build from plans and specifications prepared by the owner is not responsible for defects in them. Courts since have read this as an implied warranty from the owner that the documents are free of defects and sufficient to build from. The architect, though, does not promise perfect documents: B101 sets the professional standard of care. The difference between defect-free documents and the standard of care is often called the <b>Spearin gap</b>. Costs from document defects that still fall within the standard of care are the owner's. Each delivery method gives the owner a different share of that risk:</p>
<ul>
<li><b>Design-bid-build:</b> the owner carries all of it.</li>
<li><b>CM at risk:</b> reduced, because the CM takes part in design and documentation.</li>
<li><b>Design-build:</b> the owner sheds it, because it gives the design-builder no plans and specifications in the Spearin sense.</li>
</ul>
<h4>Multiple prime contracts</h4>
<p>Multiple prime contracting is a variation of design-bid-build in which the owner selects more than one prime contractor through competitive bidding and signs a separate agreement with each (AIA A101, one per contractor). The architect prepares separate bid packages, typically for general construction, structure, mechanical, plumbing and electrical.</p>
<p>The Handbook gives three reasons owners choose it:</p>
<ol>
<li>Some states require multiple prime contracts on publicly funded projects.</li>
<li>It can accelerate a public project that must be competitively bid: early packages, such as demolition, excavation or foundations, can be bid and started before the rest of the documents are complete.</li>
<li>Some owners can manage several contractors themselves.</li>
</ol>
<p>The costs are coordination and risk. No single contractor is responsible for the whole job, so someone must schedule and coordinate the primes: the owner, one of the primes by assignment, or a construction manager as adviser. Gaps and overlaps between bid packages become the owner's problem, and the owner still carries the whole Spearin gap. For the architect, more bid packages mean more document sets to coordinate, more bidding work, and more contract administration, all of which should be in the scope and fee.</p>
<h4>Bridging</h4>
<p>In <b>bridging</b>, the owner hires its own architect to prepare design documents, usually to a schematic or partial level, which design-build teams use to price and propose completing the design and building the project. The owner gains control of the design that pure design-build gives up. The cost is risk: because bridging documents are, to a limited extent, plans and specifications, the owner takes back part of the Spearin risk that design-build would have removed. The Handbook adds that experienced design-builders and architects tend to like bridging least, because the owner's preliminary design constrains their creativity and problem solving. Some owners have legitimate reasons for it, such as regulatory or operational standards the design must meet.</p>
<p>The bridging architect's role differs from the design-builder's architect. The bridging architect works for the owner: it writes performance requirements and partial design, and often reviews the design-builder's work for compliance. The design-builder's architect completes the design and answers to the design-builder.</p>
<h4>Public–private partnerships</h4>
<p>In a <b>public–private partnership</b> (P3), or build-operate-transfer (BOT) project, a public body that lacks capital or expertise contracts with an integrated team, usually led by a developer who provides financing and management, to finance, design, build and operate a facility. The client gives a specification and takes competitive proposals on schedule, quality and cost. In the Handbook's example, a public university grants a team the right to build student housing; the team finances, designs, builds and runs it, keeps much of the housing revenue, and returns the project to the university after an agreed term, in some cases 25 to 99 years. Architects usually work for the developer in a traditional role, so their client is the developer, not the public body.</p>`,
  example: { title: "Worked example: choosing a variant for a public school", html: `
<p>A school board must open an addition by September. State law requires competitive bidding and multiple prime contracts for public projects. The board has a capable facilities department. Design is three months from complete, and the site needs significant excavation and foundation work.</p>
<p><b>1. Can the board use design-build to save time?</b> Not if state law requires multiple prime contracts for this project. Check the procurement law before discussing delivery.</p>
<p><b>2. How can multiple prime contracts help the schedule?</b> Issue early bid packages for demolition, excavation and foundations so site work starts while the rest of the documents are finished.</p>
<p><b>3. Who coordinates?</b> The board can assign coordination to the general construction prime or hire a construction manager as adviser. With several primes and an early start, a CM adviser is the safer choice.</p>
<p><b>4. Risk.</b> The board carries all Spearin risk, and the gaps between packages. The architect should check each package's scope boundaries carefully and include the extra packages and administration in its fee.</p>
<p><b>Common errors.</b> Recommending design-build or CM at risk where the law requires multiple prime contracts; assuming the architect coordinates the primes by default; forgetting that early packages are issued before the design is complete.</p>` },
  mistakes: [
    "Thinking multiple prime contracts remove the owner's document risk. The owner carries all of the Spearin gap, as in design-bid-build.",
    "Assuming the architect coordinates multiple primes by default. Coordination must be assigned to the owner, a prime or a CM adviser.",
    "Treating bridging as pure design-build. The bridging documents bring back some owner design risk.",
    "Assuming the architect's client in a P3 is the public body. The architect usually works for the developer.",
    "Believing the standard of care promises defect-free documents."],
  exam: "Items describe an owner's constraints (procurement law, schedule, control of design, financing) and ask which variant fits or who carries a risk. Check legal limits first; then ask who provides the documents (Spearin risk), who coordinates, and who the architect works for.",
  claims: [
    S("United States v. Spearin (1918): a contractor bound to build from owner-provided plans and specifications is not responsible for their defects; courts read an implied warranty of sufficiency.", "p. 702", "10.8"),
    S("The standard of care does not require defect-free documents; the difference is the 'Spearin gap'; costs of defects within the standard of care are borne by the owner.", "p. 702", "10.8"),
    S("With design-bid-build and multiple prime, the owner carries all Spearin gap risk.", "p. 702", "10.8"),
    S("With CM constructor, Spearin gap risks are mitigated because the CM is active in design and documentation.", "p. 703", "10.8"),
    S("Under design-build the owner sheds the Spearin gap risks because no plans and specifications are given to the design-builder.", "p. 703", "10.8"),
    S("Multiple prime is a variation of design-bid-build with more than one prime contractor selected by competitive bidding; three reasons (state requirements, accelerated schedule on bid projects, owner capacity).", "p. 702", "10.8"),
    S("The architect prepares separate bid packages (general construction, structural, mechanical, plumbing, electrical); early packages for demolition, excavation or foundations on accelerated schedules; one A101 per contractor.", "p. 702", "10.8"),
    S("Management of multiple primes may be assigned to one of the primes or to a construction manager as adviser; combined bids may be awarded.", "p. 707", "10.8"),
    S("Under the CMa family, the owner holds construction contracts for each trade (multiple prime) or one general contractor.", "p. 1097", "17.5"),
    S("Bridging: the owner's architect prepares design documents used by design-build teams to prepare proposals; more design control but more Spearin liability than pure design-build.", "p. 703", "10.8"),
    S("Bridged design-build is typically least preferred by experienced design-builders and architects because the owner's preliminary design constrains them; some owners have legitimate reasons such as regulatory or operational standards.", "p. 547", "9.4"),
    S("PPP or BOT projects: integrated design-build-operate teams, usually with a developer providing financing and management, for governments lacking capital and expertise; clients provide a specification and take competitive bids on schedule, quality and cost.", "p. 579", "9.7"),
    S("University housing BOT example; project turned back after an agreed period, 25 to 99 years in some cases; many architects work for the developers.", "p. 579", "9.7"),
    I("The bridging architect's review role and the coordination and fee consequences for the architect under multiple prime contracts are Claude's application of the sources above.", "application"),
    I("Worked example facts are invented; the recommendation applies the sources above, and procurement law varies by state.", "application; inputs fictional")]
},

"tx-pcm-11-staffing": { obj: "pcm-1.1", h: "Staffing the work: capacity, hiring, pay and outside help", html: `
<p>A firm sells its people's time and judgment, so the first resource question is always whether it has the right people for the work coming in. This section covers how to compare staff capacity with expected work, the ways to close a gap, and the recruiting and pay decisions that follow.</p>
<h4>Comparing capacity with expected work</h4>
<p>Start with what the firm already has under contract. <b>Backlog</b> is the fees still to be billed on current projects. Add proposals, weighted by how likely they are: the Handbook calls those with a better than 50% chance "prospects" and those below 50% "suspects", and suggests assigning each a probability to get a projected fee. The result is a conservative forecast of the work ahead.</p>
<p>Turn that work into hours and compare it with what staff can bill. Each person's <b>utilization ratio</b> is project-chargeable time divided by total time worked, and a sound annual plan sets an expected utilization for everyone, including managers and marketing staff. Project work plans, which list staff by phase, are what turn signed and likely projects into a forecast of who is needed when. Accurate revenue forecasts are the basis for decisions such as staff adjustments and the overhead budget.</p>
<h4>Ways to close a gap</h4>
<table class="tbl"><thead><tr><th>Option</th><th>Suits</th><th>Watch for</th></tr></thead><tbody>
<tr><td>Hire permanent staff</td><td>A lasting increase in workload</td><td>Fixed cost if work drops; replacing a staff member is costly</td></tr>
<tr><td>Independent contractor</td><td>A short or uncertain peak, or a specialty</td><td>Less commitment; tax risk if the person is really an employee</td></tr>
<tr><td>Borrow staff or subcontract production to another firm</td><td>Temporary peaks; keeping good staff through slow periods</td><td>Agree scope, schedule and fee first</td></tr>
<tr><td>Consultants</td><td>Engineering and specialist expertise</td><td>Coordination and fee share</td></tr>
<tr><td>Team with another firm</td><td>Projects larger than the firm or outside its experience</td><td>Roles and liability must be agreed (Chapter 4.1)</td></tr>
</tbody></table>
<p><b>Contractors.</b> A contractor gives help with no obligation to continue if work falls off and no benefits or training cost, and may bring specialist skill. On the other hand, contractors may leave before the project ends, firm standards are harder to build, and there are tax consequences if the IRS would class the person as an employee. The IRS looks at three kinds of evidence: behavioral control, financial control, and the type of relationship. No single factor decides.</p>
<p><b>Consultants.</b> Most firms rely on them: 85% of firms surveyed in 2012 regularly hired engineers as consultants. Architecture-and-engineering (A/E) firms provide engineering in-house, while purely architectural firms usually hire landscape, civil, structural, mechanical, electrical, plumbing and fire protection consultants. Specialists such as code, cost, acoustics, envelope and energy consultants have become a requirement on mid-size and larger projects.</p>
<h4>Recruiting</h4>
<p>A recruitment plan works outward: tell current staff first (some will apply or refer someone), then the firm's own network of consultants and clients, then external job boards. It starts from a job description agreed by everyone involved, describing essential functions, required knowledge and skills, and the outcomes expected. Employee referrals reach good candidates cheaply, and some firms rehire former employees ("boomerangs"), who already know the firm.</p>
<p>Interviews carry legal risk. Do not ask about anything the law prohibits, and do not make promises the firm may not keep. Telling a candidate the firm never lays people off, or guaranteeing raises, can limit the firm later. If layoffs are likely, say so before the candidate accepts.</p>
<h4>Pay and benefits</h4>
<ul>
<li><b>Strategy first.</b> Compensation should reward the behavior the firm's strategy needs. A firm decides whether to pay above, at or below the market, and the choice should fit its market position.</li>
<li><b>Base pay.</b> Too high adds fixed cost; too low means the firm cannot attract qualified people. Balance external equity (attracting new people) with internal equity (keeping experienced staff). Hiring newcomers above existing staff causes resentment.</li>
<li><b>Incentive plans.</b> The Handbook's rules: if it cannot be measured, leave it out; use no more than three measures; and give each measure at least 20% of the weight. General staff plans should usually be capped.</li>
<li><b>Benefits.</b> Typical benefits are health, life and disability insurance, retirement plans and paid time off. Business overhead expense insurance pays the firm's ongoing costs for up to 24 months if an owner is totally disabled.</li>
</ul>
<p><b>Retention.</b> Turnover is expensive: the Handbook's estimates of replacing a staff member range from 50% to 150% of a year's salary. In one large study only 12% of people said money was their main reason for leaving. The others cited a job that was not as promised, too little challenge, coaching or recognition, no path to advancement, burnout, and loss of trust in leadership. Cutting offers below the market in a slow economy can backfire later, through turnover and a poor reputation when the firm needs to hire.</p>`,
  example: { title: "Worked example: hire, contract or wait?", html: `
<p>A firm has seven technical staff and a target utilization of 75%, which gives 2,080 × 0.75 = 1,560 chargeable hours per person a year. Over the next twelve months it has $900,000 of backlog, $600,000 of prospects it rates at 60%, and $500,000 of suspects it rates at 20%. Its average billing rate is $115 an hour.</p>
<p><b>1. Expected work.</b> $900,000 + ($600,000 × 0.6) + ($500,000 × 0.2) = $900,000 + $360,000 + $100,000 = $1,360,000.</p>
<p><b>2. Hours needed.</b> $1,360,000 ÷ $115 = about 11,826 hours.</p>
<p><b>3. Capacity.</b> 7 × 1,560 = 10,920 hours.</p>
<p><b>4. Gap.</b> About 906 hours, or 906 ÷ 1,560 = about 0.6 of a person.</p>
<p><b>Decision.</b> Less than one person's worth of work, much of it from proposals that may not be awarded, does not justify a permanent hire. A contract architect, or work borrowed from or subcontracted to another firm, covers the peak without adding fixed cost. If the prospects are awarded and the next forecast shows a lasting gap, that is the time to hire.</p>
<p><b>Common errors.</b> Counting proposals at full value; using total hours instead of chargeable hours; hiring for a peak and laying off afterwards.</p>` },
  mistakes: [
    "Counting proposals in the forecast at full value instead of weighting them by probability.",
    "Comparing work with total staff hours instead of chargeable hours at the target utilization.",
    "Treating a contract worker as an independent contractor without checking control and the type of relationship.",
    "Assuming people leave mainly for money. In the Handbook's study, only 12% did.",
    "Promising candidates job security or guaranteed raises."],
  exam: "Items describe a firm's backlog, proposals and staff and ask whether to hire, contract, borrow staff or team with another firm, or what a recruiting, pay or retention policy should do. Weight the forecast, compare it with chargeable capacity, and choose the option that matches how long and how certain the gap is.",
  claims: [
    S("Backlog is the balance of fees remaining to be billed on projects under contract; proposals are categorized as prospects (better than 50% chance) or suspects (less than 50%) and assigned a probability to project fee values.", "p. 413", "7.2"),
    S("Revenue forecasting is the foundation for decisions such as staff adjustments and overhead budgeting; utilization ratio is project-chargeable time divided by total time worked; the annual business plan includes expected utilization for everyone.", "p. 621", "10.3"),
    S("Project work plans provide staff utilization data and resource and revenue forecasts for the firm.", "p. 627–628", "10.3"),
    S("Independent contractors: no benefits or training cost, flexibility if workload drops, possible specialized expertise; disadvantages include less commitment, turnover, difficulty institutionalizing standards and tax implications.", "p. 254", "5.7"),
    S("IRS evidence of control falls into behavioral, financial and type-of-relationship categories; no single factor decides; Form SS-8 can be filed for a determination.", "p. 254", "5.7"),
    S("Firms lend or borrow employees and subcontract drafting to balance workload, negotiating scope, schedule and fee first.", "p. 254–255", "5.7"),
    S("85% of firms regularly hired engineers as consultants in the 2012 survey.", "p. 38", "2.2"),
    S("A/E firms provide engineering in-house; purely architectural firms typically hire landscape and engineering consultants; specialty consultants have become a requirement on midsize and larger projects.", "p. 605", "10.2"),
    S("A recruitment plan has internal distribution, constituent distribution and external posting.", "p. 476", "8.3"),
    S("Job descriptions should be developed before advertising, describe essential functions and desired outcomes, and be agreed by all parties.", "p. 476–477", "8.3"),
    S("Employee referrals reach qualified applicants at relatively low cost; some firms target former employees ('boomerangs').", "p. 478", "8.3"),
    S("Avoid prohibited questions and false or misleading statements; do not promise no layoffs or regular raises; disclose likely layoffs before the candidate accepts.", "p. 480", "8.3"),
    S("Compensation should reward behaviors that advance the firm's strategy; firms choose above-, at- or below-market pay.", "p. 463", "8.2"),
    S("Base pay too high increases fixed costs, too low fails to attract talent; balance external and internal equity; hiring above existing staff creates animosity.", "p. 468", "8.2"),
    S("Incentive plan principles: if it can't be measured it doesn't go in the plan, no more than three measures, no less than 20% weight per measure; general plans should be capped.", "p. 469", "8.2"),
    S("Benefits include health, life and disability insurance and retirement plans; business overhead expense insurance covers business expenses for up to 24 months of an owner's total disability.", "p. 471", "8.2"),
    S("Turnover costs 50 to 150 percent of an employee's salary; a PwC study puts replacement at about a year's salary; a rule of thumb is 150 percent.", "p. 475; p. 462; p. 467", "8.2–8.3"),
    S("Only 12 percent reported money as their main reason for leaving; the seven reasons employees leave.", "p. 467–468", "8.2"),
    S("Below-market offers in a slow job market can backfire through turnover and harm to reputation.", "p. 467", "8.2"),
    I("Worked example figures are invented; arithmetic recomputed ($1,360,000; about 11,826 hours; 10,920 hours; about 906 hours, 0.6 of a person).", "calculation recomputed; inputs fictional")]
},

"tx-pcm-11-resources": { obj: "pcm-1.1", h: "Technology, equipment and space", html: `
<p>After people, a firm's largest resources are its technology, its equipment and its office. NCARB's objective asks you to assess the resources a firm needs; for these three, that means planning what to buy, paying for it sensibly and protecting it.</p>
<h4>Managing technology as a resource</h4>
<p>The Handbook's framework has four areas:</p>
<ol>
<li><b>Planning.</b> Set objectives tied to the firm's strategic plan, with measures and target values; set standards and policies; and prepare a budget.</li>
<li><b>Adoption.</b> Define processes, train staff and give incentives, so that the tools are actually used across projects.</li>
<li><b>Technology.</b> Select tools for maturity, how many tasks they cover, and how well they work with the firm's other systems and with collaborators. Open standards offer the best interoperability over time.</li>
<li><b>Performance.</b> Measure the results, including return on investment, and report them.</li>
</ol>
<p>The Handbook's warning is worth remembering: technology rarely solves problems by itself, and applied to a flawed process it can amplify the flaw. Fix the process, then automate it.</p>
<h4>Budgeting for technology</h4>
<p>Firms set technology budgets by benchmarking other firms, by internal guidelines, as a percentage of gross revenue, per person, by return-on-investment cases, or for innovation and client mandates. For large firms, technology spending is typically about 4 to 7% of gross revenue, and it may be a little higher for small firms, especially while they are growing or adopting new tools. Small firms may put about 80% of the technology budget into software purchases and maintenance fees.</p>
<p>Two accounting points matter:</p>
<ul>
<li>Computer hardware and major software purchases are recorded on the firm's depreciation schedule, not as a single year's expense.</li>
<li>A written policy should say which technology services are overhead, such as the network, security and standard software, and which are charged to projects, such as project extranets or nonstandard software.</li>
</ul>
<p>Review purchases each year at budget time, and revisit the firm's systems more strategically every two or three years.</p>
<h4>Return on investment and payback</h4>
<p>A return-on-investment calculation converts time saved into dollars, subtracts the new solution's starting and ongoing costs, credits any spending it replaces, and charts the result over time to find the <b>payback period</b>: how long the savings take to repay the cost. For a simple purchase, payback = cost ÷ annual savings.</p>
<h4>Buy, lease or rent</h4>
<p>The Handbook's advice for furniture, fixtures and equipment is to consider depreciation and to decide whether to purchase, lease or rent based on expected use and finances. In general:</p>
<ul>
<li><b>Buying</b> costs least over the item's life when the firm will use it fully and has the cash.</li>
<li><b>Leasing</b> spreads the cost, conserves cash and can include upgrades and maintenance, but usually costs more in total.</li>
<li><b>Renting</b> suits short or occasional needs.</li>
</ul>
<p>Leasing also suits equipment that will be obsolete before it is worn out, because the firm can hand it back.</p>
<h4>Protecting data</h4>
<p>Backup, disaster recovery and business-continuity plans are part of the information system, not extras. A disaster recovery plan should name:</p>
<ul>
<li>an alternate business location;</li>
<li>key client, vendor and employee contacts;</li>
<li>off-site storage of business records and project files;</li>
<li>backup IT capability and file-saving procedures;</li>
<li>the person, with a backup, who contacts staff, clients and vendors.</li>
</ul>
<h4>The office</h4>
<p>An architect's office is a marketing tool, a morale booster and a productivity enhancer. Technology can reduce the space a firm needs and free room for collaborative areas. Have a real estate professional or attorney involved in lease negotiations. Treat safety as part of the facility:</p>
<ul>
<li>hold an annual safety audit;</li>
<li>train about 10% of staff in CPR and first aid;</li>
<li>post evacuation routes;</li>
<li>require site-safety training for staff who visit sites.</li>
</ul>`,
  example: { title: "Worked example: is the upgrade worth it?", html: `
<p>Six staff lose about 1.5 hours a week each waiting for large models to open and sync. New workstations cost $3,500 each. Their labor cost is about $50 an hour, and they work 48 weeks a year. A vendor also offers the same machines on a 36-month lease at $700 a month.</p>
<p><b>1. Cost to buy.</b> 6 × $3,500 = $21,000.</p>
<p><b>2. Time recovered.</b> 1.5 × 48 × 6 = 432 hours a year.</p>
<p><b>3. Annual savings.</b> 432 × $50 = $21,600.</p>
<p><b>4. Payback.</b> $21,000 ÷ $21,600 = about 0.97 years, or just under 12 months.</p>
<p><b>5. Lease.</b> $700 × 36 = $25,200, which is $4,200 more than buying but spreads the cost over three years and leaves the firm's cash for other uses.</p>
<p><b>Reading.</b> The upgrade pays for itself within a year either way. If the firm has the cash and good liquidity, buying is cheaper; if cash is tight (Chapter 2.1), the lease costs $4,200 more but protects working capital. Either way, record purchased hardware on the depreciation schedule.</p>
<p><b>Common errors.</b> Counting the time saved at the billing rate when the hours will not actually be billed; comparing the lease's monthly payment with the purchase price instead of total cost; forgetting the depreciation schedule.</p>` },
  mistakes: [
    "Buying technology to fix a process problem without fixing the process.",
    "Expensing hardware and major software in one year instead of depreciating them.",
    "Comparing a lease payment with a purchase price instead of comparing total cost and the effect on cash.",
    "Treating backup and disaster recovery as optional.",
    "Charging every technology cost to overhead with no policy on what projects pay for."],
  exam: "Items ask how to set a technology budget, how to judge a purchase, whether to buy, lease or rent, or what a disaster recovery plan should contain. Tie technology to the firm's goals, compute the payback, weigh total cost against cash flow, and protect data off-site.",
  claims: [
    S("Technology management framework: planning, adoption, technology and performance, with objectives, measures and targets tied to strategic plans.", "p. 786–787", "11.5"),
    S("Technology rarely solves problems by itself; applied to flawed processes it can amplify dysfunctions.", "p. 785", "11.5"),
    S("ROI calculations convert time or occurrences into dollars, account for initial and continuing costs and savings recovered, and chart results over time to find a payback period.", "p. 788", "11.5"),
    S("Policies should define which technology services are overhead and which are directly chargeable to projects.", "p. 789", "11.5"),
    S("Technology budget methods: benchmark, internal parameters, percentage of gross revenue, per capita, ROI case, merits or mandates.", "p. 790", "11.5"),
    S("Technology spending benchmarks are about 4 to 7 percent of gross revenue for large firms, possibly higher for small firms; small firms may allocate about 80 percent to software; hardware and major software go on the depreciation schedule.", "p. 790", "11.5"),
    S("Review system selection yearly at budgeting and strategically every two or three years.", "p. 795", "11.5"),
    S("Open standards hold the best promise for interoperability over time.", "p. 796", "11.5"),
    S("Consider depreciation schedules and whether to purchase, lease or rent based on expected usage and financial considerations.", "p. 298", "5.10"),
    S("Backup, disaster recovery and business continuity plans are part of information infrastructure.", "p. 325", "5.12"),
    S("Disaster recovery plan contents: alternate location, contact lists, off-site records storage, backup IT capability and procedures, a point person with backup.", "p. 300", "5.10"),
    S("The office is a marketing tool, morale booster and productivity enhancer.", "p. 297", "5.10"),
    S("Technology can reduce office space needs; off-site backup and archiving should be considered.", "p. 301", "5.10"),
    S("Involve a real estate professional or attorney in real estate negotiations; annual safety audits; CPR training for about 10 percent of staff; safety training for field staff.", "p. 300", "5.10"),
    I("The general comparison of buying, leasing and renting (total cost, cash, obsolescence) is general business knowledge, not checked against the Handbook beyond p. 298.", "general knowledge"),
    I("Worked example figures are invented; arithmetic recomputed ($21,000; 432 hours; $21,600; about 0.97 years; $25,200; $4,200).", "calculation recomputed; inputs fictional")]
},
"tx-pcm-41-firms": { obj: "pcm-4.1", h: "Firm types, collaborations and choosing a structure", html: `
<p>The lessons above cover the legal entities and how firms organize their staff. This section adds three things the objective also asks about: the kinds of firms architects practice in, how firms join forces for a project, and how to choose a structure for a given situation, including its tax effects.</p>
<h4>Business models</h4>
<p>The Handbook, drawing on David Maister's work, describes three models for professional service firms:</p>
<table class="tbl"><thead><tr><th>Model</th><th>Sells</th><th>Profit comes from</th><th>Staffing</th></tr></thead><tbody>
<tr><td>Efficiency</td><td>Fast, lower-cost delivery of standard solutions</td><td>Volume and repeatable processes</td><td>Wide base of junior staff</td></tr>
<tr><td>Experience</td><td>Ability to deliver complex, non-routine projects</td><td>Well-managed projects and good use of staff</td><td>Balanced mix</td></tr>
<tr><td>Expertise</td><td>Deep knowledge or exceptional talent</td><td>High fees for expert service</td><td>Narrow, senior-heavy</td></tr>
</tbody></table>
<p>Most small firms describe themselves as experience-based.</p>
<h4>Kinds of firm</h4>
<ul>
<li><b>Sole practitioners and small firms.</b> Many architects practice alone or in small offices. They expand capacity through consultants, contract staff and collaboration (Chapter 1.1).</li>
<li><b>Architecture-and-engineering (A/E) firms.</b> Provide engineering in-house instead of through consultants.</li>
<li><b>Design-build.</b> A contractor may employ an in-house architect or hire one; some architects lead design-build themselves.</li>
<li><b>In-house practice.</b> Architects employed by corporations, institutions and governments as owners' representatives and facility managers.</li>
</ul>
<p>Legal structures are shifting. In the AIA's 2011 data, only about one firm in five was a sole proprietorship, against nearly half in 1997. Among firms other than sole practitioners, the S corporation was most common (28%), and LLCs had grown to 22%.</p>
<h4>Tax treatment of the entities</h4>
<table class="tbl"><thead><tr><th>Entity</th><th>Federal income tax</th><th>Owners' personal assets</th></tr></thead><tbody>
<tr><td>Sole proprietorship</td><td>Disregarded: income reported on the owner's return</td><td>Not protected</td></tr>
<tr><td>General partnership</td><td>Files a return but pays no tax; income passes through to partners</td><td>Not protected; partners liable for each other</td></tr>
<tr><td>LLP</td><td>Passes through, like a partnership</td><td>Protected from the firm's business claims</td></tr>
<tr><td>C corporation</td><td>Pays corporate tax; dividends taxed again to stockholders (double taxation)</td><td>Protected</td></tr>
<tr><td>S corporation</td><td>Elects to pass income through; no more than 100 stockholders, all U.S. citizens or resident aliens</td><td>Protected</td></tr>
<tr><td>LLC</td><td>Elects treatment as a sole proprietorship, partnership or corporation</td><td>Protected</td></tr>
</tbody></table>
<p>One rule holds for every entity: owners remain personally liable for <b>their own</b> professional negligence. Limited liability protects them from the firm's other business claims and from colleagues' errors, except in cases of fraud.</p>
<h4>State rules that limit the choice</h4>
<ul>
<li>Many states require architects to use a professional form (PC, professional LLP or professional LLC), with restrictions on ownership, liability protection and insurance.</li>
<li>LLPs, corporations and LLCs must file with the Secretary of State and file annual reports. Firms practicing in other states must register there too.</li>
<li>Separately, most state registration boards require a firm to obtain a <b>certificate of authorization</b> before it can practice, and may require owners or managers to be registered.</li>
<li>To keep its liability protection, the firm should sign contracts and issue drawings in its own name.</li>
</ul>
<h4>Working with other firms</h4>
<p>Collaboration ranges from a freelance architect under an independent-contractor agreement, through prime–consultant arrangements and associations, to joint ventures. Common arrangements are a local firm associating with a specialist firm, or a distant design architect working with a local <b>architect of record</b> who handles codes, permits and construction administration. A <b>teaming agreement</b> or memorandum of understanding sets out roles, shared costs, exclusivity and confidentiality while firms pursue work, and the contract relationship if they win.</p>
<p>A <b>joint venture</b> is a contractual union of two or more firms for one or more specific projects, and works essentially like a partnership:</p>
<ul>
<li>It usually keeps no profit and pays no income tax; profits, losses and tax pass through to the members.</li>
<li>The members are jointly and severally liable to the client: each answers for the others' work.</li>
<li>Before forming one, check that state licensing law permits it. A joint venture with unlicensed parties may be prohibited, and the venture itself may need to register.</li>
<li>Agree in writing, before pitching the owner, who does what, who manages the money and how decisions are made. AIA C101 uses a policy board with a representative from each firm.</li>
</ul>
<p>C101 offers two ways to share the rewards:</p>
<ul>
<li><b>Division of compensation.</b> Each firm's share of the fee is fixed at the start, so each firm's profit depends on its own efficiency.</li>
<li><b>Division of profit or loss.</b> Each firm bills the venture at cost plus overhead, and the final profit or loss is shared at the end.</li>
</ul>
<p>Either way, budget for managing the venture itself.</p>
<h4>Choosing a structure</h4>
<p>Weigh, in order:</p>
<ol>
<li>what the state allows for architectural practice;</li>
<li>protection of owners' personal assets;</li>
<li>tax: pass-through or corporate;</li>
<li>how ownership will be transferred, which matters for succession;</li>
<li>the cost of setting it up and running it.</li>
</ol>
<p>For a single project with another firm, choose the lightest arrangement that gives the client what it needs: consultant or associate if one firm can lead, a joint venture only when the firms must truly share the work and the risk.</p>`,
  example: { title: "Worked example: two ways to split a joint venture", html: `
<p>Firm A, a local firm, and Firm B, a hospital specialist, form a joint venture for a $1,200,000 fee, agreeing a 60/40 split. Firm A's cost of its work turns out to be $650,000; Firm B's is $400,000.</p>
<p><b>Division of compensation.</b> A receives 60% × $1,200,000 = $720,000 and B receives $480,000. A's profit is $720,000 − $650,000 = $70,000; B's is $480,000 − $400,000 = $80,000. B was more efficient against its share and keeps the benefit.</p>
<p><b>Division of profit or loss.</b> The venture's costs are $650,000 + $400,000 = $1,050,000, leaving $150,000. Split 60/40, A receives $90,000 and B $60,000.</p>
<p><b>Reading.</b> Dividing compensation rewards each firm for managing its own part; dividing profit makes the firms share good and bad fortune, and needs agreed cost tracking all the way through. Either way, both firms remain jointly and severally liable to the client for the whole project.</p>
<p><b>Common errors.</b> Assuming each partner is liable only for its own part of the work; forgetting to check whether state law permits the venture; leaving the profit split to be settled after the work is done.</p>` },
  mistakes: [
    "Believing an LLC or corporation protects an owner from their own negligence.",
    "Assuming a joint venture partner is liable only for its own share of the work. Liability to the client is joint and several.",
    "Confusing Secretary of State filings with the registration board's certificate of authorization. A firm usually needs both.",
    "Forgetting C corporation double taxation, or that S corporations limit stockholders to 100 U.S. citizens or resident aliens.",
    "Forming a joint venture with an unlicensed party without checking state law."],
  exam: "Items describe architects starting or reorganizing a firm, or two firms pursuing a project, and ask which entity, tax treatment or collaboration fits. Check state rules first, then liability, then tax, then transfer of ownership; for collaborations, match the arrangement to how much work and risk the firms will truly share.",
  claims: [
    S("Three business models: efficiency-, experience- and expertise-based, with their profitability drivers and staffing triangles; most small firm leaders describe their firms as experience-based.", "p. 187–189", "5.2"),
    S("Sole proprietorships were one in five firms in 2011, down from nearly half in 1997; S corporation most common (28%) apart from sole practitioners; LLCs increased to 22%.", "p. 40", "2.2"),
    S("A/E firms provide architectural and engineering services in-house.", "p. 605", "10.2"),
    S("A contractor may have an in-house architect or hire an outside architect in design-build.", "p. 604", "10.2"),
    S("Sole proprietorship is a disregarded entity; a general partnership files a federal return but pays no tax, passing income through; partners are liable for each other and personally (Table 5.1).", "p. 200–201", "5.2"),
    S("LLPs protect partners' personal assets from business claims; partners remain liable for their own professional negligence; LLP tax treatment is the same as a general partnership (Table 5.1).", "p. 200, 202", "5.2"),
    S("C corporations pay corporate tax and dividends are taxed again; S corporations with no more than 100 stockholders, all U.S. citizens or resident aliens, may elect pass-through.", "p. 200", "5.2"),
    S("Professional corporations, LLPs and LLCs may be required in some states, with restrictions on ownership, liability protection and insurance.", "p. 200–201", "5.2"),
    S("An LLC may elect treatment as a sole proprietorship, partnership or corporation; members remain liable for their own professional negligence.", "p. 201", "5.2"),
    S("Secretary of State filings and annual reports; out-of-state filings; registration boards' certificates of authorization; actions taken in the firm's name.", "p. 201", "5.2"),
    S("Collaboration ranges from prime–consultant and joint venture agreements to an independent contractor agreement; teaming agreements define roles, shared costs, exclusivity and confidentiality.", "p. 253", "5.7"),
    S("Local firms associate with specialist firms; design architect and architect of record or executive architect arrangements.", "p. 604–605", "10.2"),
    S("A joint venture is a contractual union of two or more firms for specific projects, functions like a partnership, passes profits, losses and taxes through, and its members are individually and jointly liable.", "p. 1060", "17.2"),
    S("Confirm that state licensing law permits the joint venture; joint ventures with unlicensed parties may be prohibited; the venture may need to be registered locally.", "p. 1061–1062", "17.2"),
    S("Agree the division of responsibilities, finances and decision making before pitching the owner; AIA C101 uses a policy board.", "p. 1062", "17.2"),
    S("C101 division of compensation versus division of profit/loss; budget for managing the venture; participants are jointly and severally liable.", "p. 1063", "17.2"),
    I("In-house practice in corporations, institutions and government, and the order of factors for choosing a structure, are Claude's summary; not checked against a source in this batch.", "general knowledge; application"),
    I("Worked example figures are invented; arithmetic recomputed ($720,000/$480,000; $70,000/$80,000; $1,050,000; $150,000; $90,000/$60,000).", "calculation recomputed; inputs fictional")]
},

"tx-pcm-42-standards": { obj: "pcm-4.2", h: "Office standards, digital collaboration and records", html: `
<p>The quality section above explains why firms write standards and execution plans. This section covers the standards themselves: drawing and file standards, how digital work is shared with the rest of the team, and how project records are controlled and kept.</p>
<h4>Industry standards to build on</h4>
<p>Firms do not need to invent their own conventions.</p>
<ul>
<li><b>U.S. National CAD Standard (NCS).</b> Published through the National Institute of Building Sciences' buildingSMART alliance. It covers drawing file naming, CAD layer guidelines and the Uniform Drawing System.</li>
<li><b>National BIM Standard (NBIMS-US).</b> The equivalent for building information models, covering a building's life cycle.</li>
<li><b>COBie.</b> A standard for handing building information to owners for operations.</li>
</ul>
<p>An office standard adopts these and adds the firm's own templates: title blocks, sheet organization, standard details, specification masters, and forms such as transmittals and fee proposals. Standards only work if people can find them: keep procedures, templates and forms on the firm's intranet or server, and introduce them in new-employee orientation and staff meetings, so technical staff spend less time on routine administrative tasks.</p>
<h4>Information management</h4>
<p>Consistency matters beyond the drawings. Use one project-numbering system and one folder structure in every system, paper and digital: accounting, drawings and models, images, and document control. Anyone in the firm should then be able to find a project's information the same way, and the same project number can organize the image library as well as document control. The firm's technology policies should also cover data storage, backup and archiving, software packages, data privacy, and what staff may copy into their personal portfolios.</p>
<h4>Sharing digital work with the team</h4>
<ul>
<li><b>Agree the protocols in the contract.</b> B101–2017 requires the parties to agree protocols for digital information, using AIA E203–2013, the Building Information Modeling and Digital Data Exhibit. Anyone who relies on a model without agreed protocols in E203 and the G202–2013 Project BIM Protocol Form does so at their own risk.</li>
<li><b>Choose compatible tools.</b> Two-dimensional CAD protocols are largely standardized, but BIM works best when the whole team uses the same software.</li>
<li><b>Settle who hosts the model.</b> Decide at the start who houses and manages the model and how changes are handled.</li>
<li><b>Define model detail and timing.</b> Agree when each consultant's model must be developed, and how much detail it must have. Consultants asked to model fully in design development will remodel several times and should include that in their fee.</li>
<li><b>Write it down.</b> These decisions belong in the BIM execution plan described in the quality section.</li>
</ul>
<h4>Document control</h4>
<p>Document control means knowing which version of each document was issued, to whom and when. Administrative staff can set standards for file naming and folder structure and keep logs of transmittals, submittals, RFIs and payments. The Handbook's administrative checklist asks:</p>
<ul>
<li>How are official and working files kept apart?</li>
<li>When are files purged?</li>
<li>What is kept, and for how long?</li>
<li>Who has access to financial and personnel records?</li>
<li>Are e-mails filed, and how are they searched?</li>
</ul>
<h4>Retaining records</h4>
<p>Employment records are governed by law. Depending on the statute, retention ranges from 90 days to 30 years after employment ends, and any records related to a filed charge or claim must be kept until it is resolved.</p>
<p>Project records need a written policy too. They are the architect's evidence if a claim arrives years later, so many firms keep them at least as long as a claim could still be brought. Under B101–2017, claims between the owner and architect must be brought within the period set by law and in any case not more than 10 years after Substantial Completion. State statutes of repose and limitation vary. When the retention period ends, destroy files on a recorded schedule, not at random. Keep backups and archives off-site as part of the disaster recovery plan (Chapter 1.1).</p>`,
  example: { title: "Worked example: the RFI nobody can find", html: `
<p>Nine years after Substantial Completion, an owner claims that water damage was caused by a parapet detail. The contractor says it asked about the detail in an RFI and followed the architect's answer. The architect's files from that period were kept by each project manager in personal folders, and the project manager has left.</p>
<p><b>1. Is a claim still possible?</b> Under B101–2017, a claim must be brought within the period set by law and not more than 10 years after Substantial Completion. At nine years, it may still be timely, depending on state law.</p>
<p><b>2. What should the architect have?</b> The issued drawing set for that revision, the RFI and the response, with dates, and the transmittal showing who received it.</p>
<p><b>3. What went wrong?</b> No firm-wide folder structure, no document log, and no retention policy linked to the claim period.</p>
<p><b>4. The fix.</b> One project-numbering and folder structure across all systems; logs for transmittals, RFIs and submittals kept by the project, not the person; archiving at closeout; and a retention period at least as long as the firm's exposure to claims, with recorded destruction afterwards.</p>
<p><b>Common errors.</b> Treating records as each project manager's property; destroying files on an arbitrary date; assuming electronic files are safe without off-site backup.</p>` },
  mistakes: [
    "Writing an office CAD or BIM standard from scratch instead of adopting the National CAD Standard and building on it.",
    "Starting a BIM project without agreeing the digital protocols and who hosts the model.",
    "Letting each project manager keep files their own way.",
    "Keeping project records for less time than the firm could face a claim.",
    "Relying on a consultant's model without agreed protocols for its use."],
  exam: "Items describe inconsistent drawings, a team using different software, lost records or a firm choosing standards, and ask which standard, protocol or policy fits. Adopt industry standards, agree digital protocols in the contract and execution plan, use one structure for all records, and keep records as long as claims are possible.",
  claims: [
    S("The National CAD Standard (NCS version 5), offered through the NIBS buildingSMART alliance, covers drawing file naming conventions, CAD layer guidelines and the Uniform Drawing System; NBIMS-US V2 covers BIM across the building life cycle.", "p. 322", "5.12"),
    S("The COBie standard was released for industry review in 2012.", "p. 323", "5.12"),
    S("Standardize templates and forms such as transmittals, fee proposals, reports and presentations; store procedures and forms on the intranet or server and discuss them in orientation and staff meetings, saving technical staff time on routine tasks.", "p. 297", "5.10"),
    S("Use consistent project numbering, folder structures and document control; one organizational structure across paper and digital systems; the same numbering can structure the digital asset (image) library and document control.", "p. 326", "5.12"),
    S("Technology standards and policies cover data storage, backup and archive, software, data privacy and what may be copied into personal portfolios.", "p. 789", "11.5"),
    B("Parties shall agree protocols for digital information using E203–2013, Building Information Modeling and Digital Data Exhibit.", "§ 1.3"),
    B("Use of or reliance on a building information model without protocols set forth in E203–2013 and G202–2013 is at the user's sole risk.", "§ 1.3.1"),
    S("2D CADD protocols are substantially standardized; use of a common BIM software throughout the team is critical; decide who houses and manages the model and how changes are handled.", "p. 607", "10.2"),
    S("Set the timing of model development and include fees for iterations; consultants must keep software updated; model resolution expectations must be clear.", "p. 607–608", "10.2"),
    S("Support staff can develop file naming and folder standards and a framework for tracking documents.", "p. 303", "5.10"),
    S("Project filing system including archiving procedures; logs; monitoring the destruction date of project files.", "p. 302", "5.10"),
    S("Document management questions: official and working files, purging, what is retained and on what schedule, security of records, e-mail filing.", "p. 296", "5.10"),
    S("Employment records must be retained for periods ranging from 90 days to 30 years after termination; records must be kept once a charge or claim is filed until final disposition.", "p. 461", "8.1"),
    B("Claims must be commenced within the period specified by law and in any case not more than 10 years after Substantial Completion.", "§ 8.1.1"),
    S("Back up electronic data and archive documents off-site; disaster recovery plan includes off-site records management.", "p. 300–301", "5.10"),
    I("Linking project-record retention to the claim period is Claude's application of B101 §8.1.1; the Handbook gives no retention period for project records.", "application")]
},

"tx-pcm-42-delivery": { obj: "pcm-4.2", h: "Phase deliverables and consultant coordination", html: `
<p>A firm's process changes with each project, but the skeleton is set by the agreement: what is delivered at the end of each phase, who approves it, and how consultants' work is folded in. Firms turn that skeleton into delivery policies so that every team produces the same kind of deliverable at the same point.</p>
<h4>The phases in B101–2017</h4>
<p>B101 describes five phases of basic services: schematic design, design development, construction documents, procurement, and construction. The Handbook notes that the agreement assumes each phase is approved before the next begins. In practice some looping back is normal, so the agreement should provide a way to handle changes.</p>
<table class="tbl"><thead><tr><th>Phase</th><th>What B101 requires the architect to deliver</th><th>Before moving on</th></tr></thead><tbody>
<tr><td>Schematic design</td><td>A site plan if appropriate; preliminary plans, sections and elevations; possibly study models, sketches or digital views; preliminary selections of major systems and materials</td><td>Estimate of the Cost of the Work; owner's approval</td></tr>
<tr><td>Design development</td><td>Plans, sections, elevations, typical details and diagrammatic layouts of building systems that fix the size and character of the project; outline specifications</td><td>Updated estimate; owner's approval</td></tr>
<tr><td>Construction documents</td><td>Drawings and specifications setting out in detail the quality levels and performance criteria; help with procurement information, the owner–contractor agreement and the conditions; a project manual</td><td>Updated estimate; owner's approval</td></tr>
<tr><td>Procurement</td><td>Help obtaining bids or proposals, confirming responsiveness, choosing the successful one and awarding contracts</td><td>Contract signed</td></tr>
<tr><td>Construction</td><td>Contract administration under A201–2017; inspections for substantial and final completion; certificates; forwarding warranties to the owner</td><td>Final certificate for payment</td></tr>
</tbody></table>
<p>Two other provisions shape a firm's delivery policy:</p>
<ul>
<li><b>Schedule.</b> The architect must submit a schedule for its services for the owner's approval, allowing time for the owner's reviews, the owner's consultants and approvals by authorities.</li>
<li><b>Post-occupancy meeting.</b> On the owner's request, within a year of Substantial Completion, the architect meets the owner to review how the facility is operating, at no extra fee.</li>
</ul>
<h4>How delivery changes the phases</h4>
<ul>
<li><b>Fast-track and packaged bidding</b> barely affect schematic design but change design development: some systems must be resolved early enough to price, while others stay conceptual. Disputes over the cost of unresolved systems are common, so carry contingencies.</li>
<li><b>BIM</b> moves detail earlier. It blurs the line between design development and construction documents, which makes formal acceptance of each phase more important, not less.</li>
</ul>
<h4>Firm delivery policies</h4>
<p>Turn the agreement into standard practice:</p>
<ul>
<li>a deliverables checklist for each phase, scaled to the project type (see the quality section);</li>
<li>a review before each submission;</li>
<li>written owner approval at the end of each phase;</li>
<li>a cost estimate updated at each phase;</li>
<li>a closeout procedure.</li>
</ul>
<p>Make sure consultants' agreements match: the Handbook notes that engineers often use a smaller share of their fee early (for example 10% in schematic design where the architect is paid 15%), and their agreements should reflect how their work actually progresses.</p>
<h4>Selecting consultants</h4>
<p>Architects usually choose their own consultants, though clients sometimes reject one or insist on another. The factors architects cite:</p>
<ul>
<li><b>Past relationship.</b> Usually the most important; a stable roster brings efficiency.</li>
<li><b>Strategic advantage or specialized experience</b> for the project.</li>
<li><b>Willingness to work iteratively,</b> especially for high-performance buildings.</li>
<li><b>Creativity</b> where the design needs it.</li>
<li><b>Scale.</b> Can the firm staff a large project, and will it pay attention to a small one?</li>
<li><b>Fee.</b> Often secondary; asking a second firm to price a well-defined scope checks the usual consultant's fee.</li>
<li><b>Digital compatibility.</b> The same BIM software, and agreement on modeling.</li>
</ul>
<p>Review the roster periodically. For remote projects, geotechnical and civil consultants are usually best near the site; specialists such as theater or laboratory designers will usually be remote from both.</p>
<h4>Coordinating consultants the owner hires</h4>
<p>Owners sometimes hire consultants directly; the owner usually provides the survey and the geotechnical report, for example. Someone must coordinate them: the owner, a program manager or a prime professional. If the architect takes on coordination, it should be paid for it, and the owner's consultants should be required to cooperate. In every case, the architect coordinates <b>its own</b> documents with theirs and never takes responsibility for coordinating within another consultant's documents. If it did, it could become responsible for their content.</p>`,
  example: { title: "Worked example: a laboratory with an owner's consultant", html: `
<p>A university hires an architect for a research laboratory under B101. The university separately hires a laboratory planning consultant and asks the architect to "make sure everything fits together." The schedule is tight and the university wants an early package for foundations.</p>
<p><b>1. Consultant selection.</b> The architect uses its usual structural and MEP engineers, which it knows work well together, but checks that the mechanical engineer has laboratory experience and enough staff, and that everyone models in the same BIM platform.</p>
<p><b>2. Coordination.</b> The architect should agree in writing what "fit together" means. It can coordinate meetings and schedules with the lab planner, and coordinate its own drawings with the lab planner's, for an added fee. It should not take responsibility for the internal coordination of the lab planner's documents.</p>
<p><b>3. Phases.</b> The early foundation package means structural loads and the lab layout must be resolved in design development. The architect should obtain the university's written approval of that portion first and carry a contingency in the estimate for systems still unresolved.</p>
<p><b>4. Consultant agreements.</b> Set the engineers' phase percentages to match the early structural push, not simply copy the architect's.</p>
<p><b>Common errors.</b> Accepting open-ended coordination of an owner's consultant; skipping written phase approvals on a fast schedule; choosing consultants on fee alone.</p>` },
  mistakes: [
    "Moving into the next phase without the owner's written approval of the last one.",
    "Forgetting the cost estimate update that B101 requires at each design phase.",
    "Taking responsibility for coordinating the content of an owner's consultant's documents.",
    "Selecting consultants mainly on fee.",
    "Copying the architect's phase percentages into consultant agreements without checking how their work progresses."],
  exam: "Items ask what is delivered in a phase, what happens before the next phase, how to choose or coordinate consultants, or how fast-track and BIM change the process. Use the B101 phase list, require approvals and estimate updates, and limit coordination of others to the architect's own documents.",
  claims: [
    B("Schematic Design Documents: site plan if appropriate, preliminary plans, sections and elevations; may include study models, perspective sketches or digital representations; preliminary selections of major systems and materials noted.", "§ 3.2.5"),
    B("Estimate of the Cost of the Work at schematic design; submit and request the owner's approval.", "§ 3.2.6, § 3.2.7"),
    B("Design Development Documents: plans, sections, elevations, typical construction details and diagrammatic layouts of building systems; outline specifications.", "§ 3.3.1"),
    B("Construction Documents: drawings and specifications setting forth in detail quality levels and performance criteria; the contractor provides shop drawings and other submittals.", "§ 3.4.1"),
    B("Assist with procurement information, the owner–contractor agreement and conditions of the contract; compile a project manual.", "§ 3.4.3"),
    B("Update the estimate and request approval at design development and construction documents.", "§ 3.3.2, § 3.3.3, § 3.4.4, § 3.4.5"),
    B("Procurement: assist in obtaining bids or proposals, confirming responsiveness, determining the successful bid and awarding contracts.", "§ 3.5.1"),
    B("Contract administration under A201–2017; inspections for substantial and final completion; certificates; forwarding warranties; final certificate for payment.", "§ 3.6.1.1, § 3.6.6.1"),
    B("Architect submits a schedule for the owner's approval with allowances for owner review, owner's consultants and authorities' approvals.", "§ 3.1.3"),
    B("Meeting to review facility operations and performance within one year of Substantial Completion on the owner's request, without additional compensation.", "§ 3.6.6.5"),
    S("B101 defines five phases and assumes each is formally acknowledged before the next; some modification is normal and the contract should provide for it.", "p. 661", "10.5"),
    S("Common schematic design deliverables listed; fast-track and packaged bidding affect design development; include contingencies.", "p. 662", "10.5"),
    S("BIM blurs the distinction between design development and construction documents; formally acknowledge the end of each phase.", "p. 663", "10.5"),
    S("Engineering consultants often use a smaller share of fee in early phases (10% in schematic design against the architect's 15%); consultant agreements should reflect this.", "p. 626", "10.3"),
    S("Architects typically choose design subconsultants; clients may reject or insist on firms; selection factors: previous relationship, strategic advantage, specialized experience, iterative working, creativity, scale, fee as a secondary factor, digital compatibility.", "p. 606–607", "10.2"),
    S("Review the subconsultant roster periodically; location of remote consultants (civil and geotechnical near the site, specialists often remote).", "p. 608", "10.2"),
    S("Owners often engage the surveyor and geotechnical engineer, and the architect may rely on that information; owner-retained consultants must be coordinated by the owner, a program manager or a prime professional; the architect should be compensated for coordination and should never assume responsibility for internal coordination of other consultants' documents.", "p. 1060", "17.2"),
    I("The list of firm delivery policies (checklists, reviews, written approvals, closeout) is Claude's application of B101 Article 3 and the quality section.", "application"),
    I("Worked example facts are invented; the conclusions apply the sources above.", "application; inputs fictional")]
},

"tx-pcm-33-identify": { obj: "pcm-3.3", h: "Finding project risk and deciding what to do about it", html: `
<p>The lessons above explain how delivery methods divide risk between owner, architect and contractor. This section is about the architect's own project risk: where claims come from, how to spot the warning signs before signing, and how to record and act on them.</p>
<h4>Four ways to manage any risk</h4>
<table class="tbl"><thead><tr><th>Strategy</th><th>In practice</th></tr></thead><tbody>
<tr><td><b>Avoid</b></td><td>Pursue project types that fit the firm's experience; work for clients with good reputations</td></tr>
<tr><td><b>Transfer</b></td><td>Contracts place risk appropriately on the client, or down to a consultant; insurance transfers it to an insurer</td></tr>
<tr><td><b>Assume</b></td><td>Accept appropriate work, but keep enough cash to pay insurance deductibles</td></tr>
<tr><td><b>Control</b></td><td>Adopt best practices, train staff, and get good counsel early when a claim emerges</td></tr>
</tbody></table>
<h4>Where claims come from</h4>
<p>One professional liability insurer's "Risk Drivers" research groups claims into nine categories:</p>
<ol>
<li>communication;</li>
<li>project team capabilities;</li>
<li>client selection;</li>
<li>negotiation and contracts;</li>
<li>budget control;</li>
<li>schedule control;</li>
<li>loss prevention;</li>
<li>construction-phase services;</li>
<li>billing.</li>
</ol>
<p>One or more of the first four were present in 93% of all claims. Within them:</p>
<ul>
<li><b>Communication.</b> More than half of these claims came from having no procedure to find conflicts, errors and omissions.</li>
<li><b>Team capabilities.</b> Inexperienced design staff (50%), inexperienced site staff (20%) and inexperienced project managers (18%) dominate.</li>
<li><b>Client selection.</b> The client inexperienced in design (43%), the client with a history of claims (21%), and the client in poor financial condition (17%) lead.</li>
<li><b>Contracts.</b> Working without a signed contract and not formally evaluating project risks both appear repeatedly.</li>
</ul>
<h4>Warning signs before you sign</h4>
<ul>
<li><b>Client.</b> Unsophisticated, short of cash, a record of litigation, or unknown to the firm. Ask whether the client has built this kind of project, can afford it, negotiates fairly, pays on time, and how many architects it has used before.</li>
<li><b>Project type.</b> Specialization reduces risk; an unfamiliar type raises it. Condominiums are notorious for claims because every buyer becomes a new owner of the design.</li>
<li><b>Delivery.</b> By percentage, design-bid-build produces more claims than other methods, because incomplete documents become change orders. Fast-track decisions are made without full information; record the discussion of that risk with the owner.</li>
<li><b>Public clients.</b> Often one-sided terms, tight margins, press scrutiny and changing officials.</li>
<li><b>Contract terms.</b> Words such as "best", "highest", "guarantee", "ensure" and "certify" raise the standard of care above what insurance covers.</li>
<li><b>Construction-phase services.</b> Claims rise when the architect is not retained for construction administration, and some insurers will not cover such commissions.</li>
<li><b>Fee.</b> Price the processes the risks will require, then add profit. Only if the client accepts that fee is the risk manageable.</li>
</ul>
<h4>Deal makers and deal breakers</h4>
<p>From the architect's side, the two tests of any agreement are <b>profitability</b> and <b>insurability</b>. If the firm cannot make a profit, or would take on duties its insurance excludes, the term is a deal breaker. Negotiation is the time to remove deal breakers, or to find a deal maker that offsets them, such as a larger fee or a limitation of liability. Never start work without a signed agreement: the architect's leverage ends when documents are delivered.</p>
<h4>A project risk register</h4>
<p>A risk register turns these warning signs into a plan. List each risk, rate how likely it is and how severe it would be, multiply to rank it, and assign a strategy, an owner and a date to review it. Carry a contingency in time and fee for the risks the firm decides to assume, and update the register at each phase. The point is not the form but the habit: the Handbook's data show that failing to evaluate project risks formally is itself a recurring cause of claims.</p>`,
  example: { title: "Worked example: ranking the risks on a clinic renovation", html: `
<p>A first-time developer asks a small firm to convert a 1960s office building into a medical clinic on a fast-track schedule. The firm has not designed a clinic before and would use a new mechanical engineer. The developer's financing is not yet confirmed.</p>
<p>Rate each risk 1–5 for likelihood and impact, and multiply:</p>
<table class="tbl"><thead><tr><th>Risk</th><th>L × I</th><th>Score</th><th>Strategy</th></tr></thead><tbody>
<tr><td>Client inexperienced, financing unconfirmed</td><td>4 × 5</td><td>20</td><td>Avoid or control: check references and funding; require a retainer; stop work if payment lapses</td></tr>
<tr><td>Fast-track decisions without full information</td><td>4 × 3</td><td>12</td><td>Transfer and control: record the owner's acceptance of the change-order risk; owner contingency</td></tr>
<tr><td>Unknown existing conditions</td><td>3 × 4</td><td>12</td><td>Transfer: owner provides surveys; investigation as a separate service</td></tr>
<tr><td>Unfamiliar building type</td><td>2 × 4</td><td>8</td><td>Control: associate with or hire a clinic-experienced consultant; peer review</td></tr>
<tr><td>New mechanical engineer</td><td>2 × 3</td><td>6</td><td>Control: references; clear scope tied to the prime agreement</td></tr>
</tbody></table>
<p><b>Reading.</b> The highest risk is the client, not the design. If financing cannot be confirmed and the developer will not accept a retainer and payment terms, the profitability test fails and the firm should decline. If it proceeds, the fee should price the fast-track coordination, the existing-conditions work and the peer review.</p>
<p><b>Common errors.</b> Starting design while the contract is still in draft; treating fast-track risk as the architect's to absorb; ranking design challenges above client risk.</p>` },
  mistakes: [
    "Starting work before the agreement is signed.",
    "Accepting contract words such as 'best', 'guarantee' or 'certify' without qualification.",
    "Treating client selection as a marketing question only. It is one of the four leading causes of claims.",
    "Assuming fast-track change-order risk belongs to the architect. It follows from the owner's decision and should be recorded.",
    "Doing a risk review once, at contract signing, and never updating it."],
  exam: "Items describe a prospective client, project or contract and ask which risk is greatest, which strategy fits (avoid, transfer, assume, control), or what the architect should do before signing. Look first at the client, the contract terms and the team's experience, then decide whether the deal can be made profitable and insurable.",
  claims: [
    S("Four strategies to manage risk: avoid, transfer, assume, control, with practice examples (Table 16.1).", "p. 989–990", "16.1"),
    S("XL Group Risk Drivers: nine categories; one or more of communication, project team capabilities, client selection and negotiation/contracts present in 93 percent of claims.", "p. 990", "16.1"),
    S("Negotiation and contracts claim types include not formally evaluating project risks, no contract before work started, and no separate contingency fund.", "p. 991", "16.1"),
    S("Key issues are profitability and insurability; either failing is a deal breaker; negotiation is the time to remove deal breakers or find deal makers.", "p. 991", "16.1"),
    S("Working without an agreement is an unmanageable risk; get the agreement signed before issuing documents, since leverage is lost once work is delivered.", "p. 992", "16.1"),
    S("Words such as best, better, high and higher raise the standard of care beyond insurance coverage; guarantee, warranty, ensure, assure, certify and similar terms are excluded from coverage; certify only 'in my professional opinion'.", "p. 992–994", "16.1"),
    S("Claims rise among firms that do not provide construction administration; some underwriters will not insure such commissions.", "p. 995", "16.1"),
    S("Client selection: avoid clients who are unsophisticated, short of cash, litigious or unknown; questions to ask; inexperienced clients 43%, history of claims 21%, poor finances 17%.", "p. 997", "16.1"),
    S("Specialization helps mitigate risk; condominium projects are notorious for claims.", "p. 997–998", "16.1"),
    S("Design-bid-build has more claims by percentage than other delivery methods; fast-track risk is the owner's choice and should be recorded with the client.", "p. 999", "16.1"),
    S("Public contracts: one-sided terms, tight margins, press scrutiny, changing officials.", "p. 1000", "16.1"),
    S("Establish a fee by pricing the processes needed to manage the project's risks and adding profit; only if the client accepts is the risk manageable.", "p. 1000", "16.1"),
    S("Project team capabilities: inexperienced design staff 50%, inexperienced on-site staff 20%, inexperienced PM 18%.", "p. 1000", "16.1"),
    S("Communication: more than half of claims arise from a lack of procedures to identify conflicts, errors and omissions.", "p. 1002", "16.1"),
    I("The risk register method (likelihood × impact, owner, review date, contingency) is a common project-management technique described by Claude; the Handbook supports the need for formal risk evaluation but does not prescribe a register format.", "application; general knowledge"),
    I("Worked example facts are invented; scores recomputed (20, 12, 12, 8, 6).", "calculation recomputed; inputs fictional")]
},

"tx-pcm-33-controls": { obj: "pcm-3.3", h: "Controlling risk: the owner's budget, the paper trail and consultants", html: `
<p>Three sources of risk run through every project once it starts: the owner's budget, what was communicated and recorded, and the consultants' work. Each has a standard contractual answer, and each needs a habit in the office to make that answer work.</p>
<h4>The owner's budget under B101–2017</h4>
<ul>
<li><b>The owner sets the budget.</b> The owner establishes a budget for the project that includes the Cost of the Work, its other costs and reasonable contingencies, and updates it through the project. If the owner significantly changes the construction budget, the owner and architect agree a matching change in scope and quality.</li>
<li><b>What the Cost of the Work includes.</b> The total cost to build everything the architect designs or specifies, including contractors' general conditions, overhead and profit. It excludes the architect's compensation, land, financing and the owner's contingencies for changes.</li>
<li><b>Estimates are judgment, not a promise.</b> The architect's evaluations and estimates are professional judgment. Because no one controls labor and material prices, bidding or market conditions, the architect does not warrant that bids will match the budget or any estimate.</li>
<li><b>The architect's tools.</b> In its estimates the architect may include contingencies for design, bidding and escalation, choose materials and systems, recommend reasonable adjustments to program and scope, and include alternates. Its estimates use area, volume or similar conceptual methods. A detailed estimate is a supplemental service if the parties assign it.</li>
<li><b>During design.</b> If the architect's estimate exceeds the budget at any time, the architect recommends adjustments to size, quality or budget, and the owner cooperates.</li>
<li><b>Delay.</b> If procurement has not started within 90 days after the construction documents are submitted, through no fault of the architect, the budget is adjusted for changes in market prices.</li>
</ul>
<p><b>When bids come in over budget</b> at the end of construction documents, the owner must choose one of five responses:</p>
<ol>
<li>approve an increase in the budget;</li>
<li>authorize rebidding or renegotiation;</li>
<li>terminate;</li>
<li>with the architect, revise program, scope or quality to reduce cost;</li>
<li>agree another alternative.</li>
</ol>
<p>If the owner chooses to revise the design, the architect modifies the construction documents without additional pay, unless the overrun came from market conditions it could not reasonably have anticipated. That redesign is the limit of the architect's responsibility for cost.</p>
<h4>The paper trail</h4>
<p>Communication failures are the leading cause of claims, and most of the remedies are habits:</p>
<ul>
<li><b>Know the contract.</b> Review the scope and deliverables with the client at the start and with the team, and return to the agreement at key points.</li>
<li><b>Check the work.</b> Self-checking, an in-house review at the end of every major phase before issue, outside peer review where the type is new or the jurisdiction requires it, and clash detection in BIM, reviewed by people.</li>
<li><b>Run meetings to decisions.</b> Circulate an agenda; record in minutes the date, attendees, items, decisions and action items with responsibility. Review minutes others issue and send corrections promptly.</li>
<li><b>Control documents.</b> Record what was issued, to whom, when, and its revision, and keep copies. Keep project records until the statute of limitations or repose ends, in a format that can still be opened then.</li>
<li><b>Handle mistakes deliberately.</b> When an error comes to light, establish the facts first, and call outside legal and insurance counsel before a claim letter arrives. Do not admit fault or offer a remedy without the insurer's approval, because policies exclude settlements the insurer did not authorize.</li>
</ul>
<h4>Consultants</h4>
<ul>
<li><b>Tie the agreements together.</b> Consultant agreements should always be tied to the prime agreement's terms; AIA C401 is designed to do this. If the owner–architect scope changes, change the consultant agreement too. Never sign the consultant's own proposal, or attach it, where its terms could conflict.</li>
<li><b>Mind the gaps.</b> The architect is answerable to the owner for its consultants' work (Chapter 2.2), so a consultant's low limitation of liability can leave the architect holding the rest of the loss. In one Handbook case, an engineer's contract capped its liability at $100,000 on a multimillion-dollar structural failure, and the architect bore the remainder.</li>
<li><b>Limit liability.</b> A reasonable limitation of liability in the prime agreement is often set at the proceeds of available insurance. Mutual indemnities between architect and consultants make each responsible for its own mistakes.</li>
<li><b>Know the consultant.</b> For a new consultant or an unfamiliar project type, consider a peer review.</li>
</ul>`,
  example: { title: "Worked example: bids over budget after a delay", html: `
<p>An owner's budget for the Cost of the Work is $8,000,000. The architect submits construction documents in March. The owner, waiting on a funding decision, does not start bidding until August. Prices in the local market rose about 4% over those five months. The lowest bona fide bid is $8,900,000.</p>
<p><b>1. Adjust the budget for the delay.</b> Bidding started more than 90 days after the documents were submitted, through no fault of the architect, so the budget is adjusted for market prices: $8,000,000 × 1.04 = $8,320,000.</p>
<p><b>2. Compare.</b> $8,900,000 − $8,320,000 = $580,000 over, or about 7%.</p>
<p><b>3. Owner's choices.</b> Increase the budget, rebid or renegotiate, terminate, revise the project with the architect, or agree another approach.</p>
<p><b>4. If the owner chooses redesign.</b> The architect revises the documents to meet the adjusted budget. Whether it is paid for that depends on the cause: if the overrun came from market conditions it could not reasonably anticipate, the redesign is an Additional Service; otherwise it is at the architect's cost.</p>
<p><b>5. What the architect's file should show.</b> Estimates at each phase with their contingencies, the owner's approvals, recommendations made when estimates ran high, and the date the documents were submitted.</p>
<p><b>Common errors.</b> Treating an estimate as a guarantee; forgetting the 90-day adjustment; assuming the architect always redesigns for free.</p>` },
  mistakes: [
    "Treating the architect's estimate as a guarantee of bid prices. B101 says it is not.",
    "Forgetting that the owner, not the architect, establishes the budget and its contingencies.",
    "Missing the 90-day market adjustment when procurement is delayed through no fault of the architect.",
    "Signing a consultant's own proposal instead of an agreement tied to the prime agreement.",
    "Admitting fault or promising a fix before consulting the insurer."],
  exam: "Items describe an estimate over budget, bids over budget, a delayed bid, a lost decision or a consultant problem, and ask what the contract requires or what the architect should do next. Follow B101 Article 6 step by step, check what the record shows, and keep consultant terms tied to the prime agreement.",
  claims: [
    B("The owner establishes the budget for the project, including the Cost of the Work, other costs and reasonable contingencies, updates it, and agrees changes in scope and quality if the construction budget changes significantly.", "§ 5.2"),
    B("Cost of the Work: total cost to construct all elements designed or specified by the architect, including general conditions, overhead and profit; excludes the architect's compensation, land, rights-of-way, financing and contingencies for changes.", "§ 6.1"),
    B("Estimates represent the architect's judgment; the architect does not warrant that bids or negotiated prices will not vary from the budget or any estimate.", "§ 6.2"),
    B("The architect may include contingencies for design, bidding and escalation, determine materials and systems, recommend adjustments and include alternates; estimates use area, volume or similar conceptual techniques; a detailed estimate is a Supplemental Service if assigned.", "§ 6.3"),
    B("If procurement has not started within 90 days after construction documents are submitted, through no fault of the architect, the budget is adjusted for market price changes.", "§ 6.4"),
    B("If the estimate exceeds the budget, the architect recommends adjustments to size, quality or budget, and the owner cooperates.", "§ 6.5"),
    B("If the lowest bona fide bid exceeds the budget, the owner approves an increase, authorizes rebidding, terminates, revises the project with the architect, or implements another alternative.", "§ 6.6"),
    B("The architect modifies documents without additional compensation unless the overrun is due to market conditions it could not reasonably anticipate; modification is the limit of its responsibility under Article 6.", "§ 6.7"),
    S("Review the services agreement with the client and team; minutes record date, location, attendees, items, decisions and action items; review others' minutes promptly.", "p. 1003–1004", "16.1"),
    S("Quality checks: self-checking, in-house third-party review at the end of each major phase, peer review, BIM clash detection.", "p. 1003", "16.1"),
    S("Document control records what was issued, to whom, when and its revision; keep records until the statute of limitations or repose precludes litigation, in a recoverable format.", "p. 1004", "16.1"),
    S("When a mistake emerges, establish the facts, call legal and insurance counsel before a claim letter arrives, and do not offer a remedy without the insurer's approval; policies exclude unauthorized settlements.", "p. 1004–1005", "16.1"),
    S("Consultant agreements should always be tied to the prime agreement; never sign the consultant's proposal or attach it where its terms might conflict.", "p. 997", "16.1"),
    S("C401 ties consultant agreements to the prime agreement; modify the consultant agreement when the owner–architect scope changes.", "p. 1058", "17.2"),
    S("The structural engineer's $100,000 limitation of liability left the architect responsible for the rest of a multimillion-dollar loss; a reasonable LOL target is the proceeds of available insurance.", "p. 995", "16.1"),
    S("Mutual indemnities between architect and consultants make each responsible for its own mistakes.", "p. 993", "16.1"),
    I("Worked example facts are invented; arithmetic recomputed ($8,320,000; $580,000; about 7%).", "calculation recomputed; inputs fictional")]
},
"tx-pcm-23-markets": { obj: "pcm-2.3", h: "Choosing markets and riding out the cycle", html: `
<p>A firm's strategy is as much about what it will not do as what it will. Clients almost always want specialized expertise, so a firm cannot be all things to all people. This section covers how firms choose and research markets, why they diversify, and what they do when a downturn arrives.</p>
<h4>Market, product and service</h4>
<p>The Handbook separates three ideas that firms often blur:</p>
<ul>
<li>A <b>market</b> is a group of similar clients with similar facility needs, defined the way the clients define themselves. A school district facility manager sees the market as public K–12, not "education", which also includes private universities with very different buying habits.</li>
<li>A <b>product</b> is a type of facility those clients buy: elementary schools, bus maintenance facilities and performing arts centers are three products in the K–12 market.</li>
<li>A <b>service</b> is what the firm delivers: condition surveys, concept design, full services, public outreach or construction management.</li>
</ul>
<p>A common mistake is to define markets the way the firm is organized rather than the way clients see themselves. The professional organizations and conferences that clients attend are a good guide to where one market ends and another begins.</p>
<h4>Researching a market</h4>
<p>Research covers five areas:</p>
<ul>
<li><b>Passion:</b> what the firm's leaders and staff want to do.</li>
<li><b>Markets:</b> clients, their size and needs, how they select architects, and the economic drivers of the market.</li>
<li><b>Perceptions:</b> how clients see the firm, gathered through open-ended surveys.</li>
<li><b>Competition:</b> each competitor's markets, products, services, locations, leaders, reputation and key clients.</li>
<li><b>Trends:</b> in delivery methods, technology and society.</li>
</ul>
<p>Analysis then asks what it means for the firm: its market share, the risks and rewards of expanding, and a gap analysis of the expertise it lacks. A SWOT (strengths, weaknesses, opportunities, threats) is a common group tool.</p>
<h4>Specialize or diversify?</h4>
<ul>
<li><b>Specialization</b> builds a record and reduces risk: a firm that designs the same type repeatedly does it better, and sophisticated clients choose firms that have done projects like theirs.</li>
<li><b>Concentration</b> exposes the firm to its markets' cycles.</li>
</ul>
<p>The Handbook calls economic cycles the most powerful business force facing the profession, and diversification the traditional way to steady revenue. Firms diversify in three ways:</p>
<ul>
<li><b>Geographic.</b> Most small and midsize firms serve one area whose economy rises and falls with a few large employers. Serving a wider area broadens that base.</li>
<li><b>Building type.</b> Sectors move at different times. Housing turns first, commercial and industrial work 12 to 18 months later, and institutional work 6 to 9 months after that.</li>
<li><b>Services.</b> About half of firms offered interior design, space planning, planning or sustainable design in 2012, and about a quarter offered historic preservation, design-build or construction management. A broader service package opens more opportunities and more teaming partners.</li>
</ul>
<h4>Watching for the turn</h4>
<p>Cycles are the norm. Over the 31 years from 1980 to 2011, almost two-thirds of years were either declines or growth of 10% or more, both of which strain a firm. Firms should watch indicators for their own market area: employment, which is the best single indicator, plus consumer confidence, interest rates and lending, and housing.</p>
<p>The AIA's <b>Architecture Billings Index (ABI)</b> is the profession's own indicator. Each month, firms report whether billings rose, held or fell compared with the previous month. The score is the percentage reporting an increase plus half the percentage reporting no change, so 50 means no change. Because design comes before construction, often by about a year, the ABI signals construction activity ahead of time.</p>
<h4>Responding to a downturn</h4>
<ul>
<li><b>Cash and reserves.</b> Build them before the downturn (Chapter 2.1).</li>
<li><b>Staffing.</b> Beyond layoffs, firms freeze or cut pay, furlough staff, move people to part time, or convert employees to contract status. Less-experienced staff have often been the first to go, while experienced staff who can bring in work and who would be hard to replace are kept. In upturns, firms outsource and give incentives to keep staff.</li>
<li><b>Marketing.</b> Increase it; downturns bring more marketing, overhead adjustments and possible credit problems.</li>
<li><b>Diversification.</b> Move toward sectors and places in a different phase of the cycle.</li>
<li><b>Ownership options.</b> Prolonged downturns push some firms to merge or sell; valuations fall in a decline.</li>
</ul>`,
  example: { title: "Worked example: reading the index and the backlog", html: `
<p>A 25-person firm earns 70% of its fees from speculative office buildings in one metropolitan area. In this month's ABI survey for its region, 22% of firms report higher billings, 46% report no change and 32% report lower billings. Local employment has fallen for three months.</p>
<p><b>1. Compute the index.</b> 22 + (46 ÷ 2) = 22 + 23 = 45. Below 50: regional design activity is shrinking.</p>
<p><b>2. Read it.</b> Commercial work follows housing by 12 to 18 months, and design leads construction by about a year. With employment falling too, the office market is likely heading into a contraction.</p>
<p><b>3. Act now, not later.</b> Protect cash and the line of credit; push collections; review backlog by sector; shift marketing toward institutional clients, whose cycle turns 6 to 9 months later; consider teaming on public work.</p>
<p><b>4. Staffing.</b> Before layoffs, consider reduced hours, furloughs and contract conversions, and protect the experienced people who can win the new work.</p>
<p><b>Common errors.</b> Reading an index of 45 as a 5% drop in billings; defining the firm's market as "commercial" instead of how its clients see themselves; waiting for backlog to run out before marketing.</p>` },
  mistakes: [
    "Defining markets by the firm's studios instead of how clients define themselves.",
    "Treating diversification and specialization as opposites. Firms specialize within several markets.",
    "Reading the ABI as a percentage change. It is a diffusion index centered on 50.",
    "Cutting marketing at the start of a downturn.",
    "Waiting for backlog to run out before responding."],
  exam: "Items give a firm's market mix, an index or indicators, and ask which market to pursue, how to diversify, or how to respond to a downturn. Define the market as clients do, read the indicators for the firm's own area, and act early with reserves, marketing and staffing options short of layoffs.",
  claims: [
    S("Strategy is as much what the firm will not do; the firm can't be all things to all people and clients almost always want specialized expertise.", "p. 342", "6.2"),
    S("Market, product and service defined, with the K–12 example; define markets as clients see themselves; professional organizations help define markets.", "p. 345", "6.2"),
    S("Discover potential through five dimensions: passion, markets, perceptions, competition, trends; market research questions and sources.", "p. 344–346", "6.2"),
    S("Competitor analysis categories; analysis of market share, expansion risk and gap analysis.", "p. 347", "6.2"),
    S("SWOT as an evaluation technique.", "p. 348", "6.2"),
    S("Specialization helps mitigate risk; sophisticated clients choose firms that have completed similar projects.", "p. 997", "16.1"),
    S("Almost two-thirds of the years from 1980 to 2011 presented challenges (declines or growth of 10% or more); monitor employment, consumer confidence, financial and housing indicators for the firm's market area.", "p. 403", "7.1"),
    S("The ABI is a monthly diffusion index: percentage reporting a significant increase plus half the percentage reporting no change, centered at 50; average time from design award to construction award about a year.", "p. 404", "7.1"),
    S("Economic cycles are the most powerful business force facing the profession; diversification by geography, building type or services.", "p. 405", "7.1"),
    S("Housing cycles first, commercial/industrial 12 to 18 months later, institutional 6 to 9 months after that; service offerings in 2012 (about half and about a quarter of firms).", "p. 406", "7.1"),
    S("Downturn responses: layoffs, pay freezes or reductions, furloughs, part-time status, conversion to contract; in upturns, outsourcing and incentives to retain staff.", "p. 407", "7.1"),
    S("Less-experienced staff are often first laid off; experienced staff generate revenue and are harder to replace.", "p. 408", "7.1"),
    S("Declines bring staffing reductions, overhead adjustments, more marketing and potential credit issues.", "p. 402", "7.1"),
    S("Prolonged downturns push firms to merge or sell; valuations decrease when the economy declines.", "p. 238–239", "5.6"),
    I("Worked example facts are invented; ABI arithmetic recomputed (22 + 23 = 45).", "calculation recomputed; inputs fictional")]
},

"tx-pcm-23-growth": { obj: "pcm-2.3", h: "Growing the firm: mergers, acquisitions and partnerships", html: `
<p>Firms grow organically, by hiring and winning work, or by combining with other firms. The Chapter 4.1 section covers teaming agreements and joint ventures for single projects. This section covers the permanent combinations: mergers and acquisitions.</p>
<h4>Why firms combine</h4>
<p>The Handbook lists many reasons. The most common are:</p>
<ul>
<li>to gain expertise in new building types;</li>
<li>to enter new markets or geographic areas;</li>
<li>to become credible for larger, more complex projects;</li>
<li>to compete with larger firms;</li>
<li>to strengthen leadership and plan succession;</li>
<li>to share workload and smooth staffing swings;</li>
<li>to gain economies of scale;</li>
<li>to remove a competitor;</li>
<li>to avoid the difficulty of closing a firm.</li>
</ul>
<p>Large and midsize firms have used acquisitions to expand geographically and add expertise. Some owners, facing retirement or a long downturn, look to merge into a larger firm.</p>
<h4>Internal or external transition</h4>
<p>An owner who plans ahead has two routes:</p>
<ul>
<li><b>Internal</b> sale to the firm's own staff keeps control longer, lets the owner choose successors, can be gradual, and keeps the culture and clients' confidence. Staff rarely have the cash, so they often pay over time: by forgoing raises and bonuses, through promissory notes, guaranteed bank loans or deferred compensation, or by guaranteeing departing owners a share of future profits.</li>
<li><b>External</b> merger or sale usually brings a higher price, more cash and less risk, because the transition is shorter and payment depends less on the firm's future. Its challenges are finding a buyer with shared values, keeping the search confidential, and price stalemates.</li>
</ul>
<h4>What makes a firm attractive</h4>
<p>A seller is attractive if it has:</p>
<ul>
<li>a unique market position or special expertise;</li>
<li>clients in desirable sectors;</li>
<li>a region with a coming upturn;</li>
<li>strong leaders;</li>
<li>a solid backlog.</li>
</ul>
<p>A firm in a shrinking sector, with little backlog, no distinct expertise, weak leadership and poor recent results is unlikely to get more than a fire-sale price. Buyers ask one question above all: will this acquisition bring more market share and profit, after paying for it, than buying a different firm or growing on our own?</p>
<h4>The process</h4>
<p>The Handbook's steps:</p>
<ol>
<li>Develop a profile of the target firm: a one- to two-page description of the kind of firm that would benefit.</li>
<li>Identify and contact candidates.</li>
<li>Explore synergies and cultural compatibility.</li>
<li>Discuss the framework and initial terms.</li>
<li>Do preliminary due diligence.</li>
<li>Sign a letter of intent or memorandum of understanding.</li>
<li>Draft and finalize the definitive documents.</li>
<li>Integrate the firms before and after closing.</li>
</ol>
<p>Approach the deal first from a strategic marketing view: if clients cannot see the value of the combined firm, the merger will probably not meet its goals. The key to integration is <b>cultural compatibility</b>, which can only be judged by getting the leadership teams together. Discretion is essential until both sides are ready to announce.</p>
<h4>Due diligence and advisers</h4>
<p>Both sides should examine each other thoroughly, with an attorney, an accountant fluent in the tax effects, and often an M&amp;A adviser. Typical items include corporate documents, shareholder and buy-sell agreements, benefit plans and insurance, financial statements, loans and lines of credit, contracts, and claims. An integration plan for the first year covers strategy, organization and governance, and should be revisited at milestones after closing.</p>
<h4>A small-firm variation</h4>
<p>For a sole proprietor with no internal buyer, the Handbook describes a streamlined sale:</p>
<ul>
<li>The seller sells its name, portfolio rights and client list, but keeps its cash and receivables.</li>
<li>The seller joins the buyer under a three-year employment agreement, earning a share of fees from its former clients.</li>
<li>The buyer extends its professional liability coverage to the seller's prior acts, and the seller pays the related deductibles.</li>
</ul>
<h4>Other ways to grow</h4>
<ul>
<li>Opening a <b>branch office</b> extends geographic reach without buying a firm, but it needs leaders who can run it.</li>
<li><b>Teaming</b> and <b>joint ventures</b> (Chapter 4.1) test a relationship project by project, and are often a step toward a merger.</li>
</ul>`,
  example: { title: "Worked example: buy a firm or build the expertise?", html: `
<p>A 40-person firm wants to enter healthcare. Option A: acquire a 10-person healthcare firm for $1,200,000, paid over five years; the target earns about $300,000 a year in profit. Option B: hire two experienced healthcare architects and build the practice, which the firm expects to take four or five years to win comparable work.</p>
<p><b>1. Option A's annual cost.</b> $1,200,000 ÷ 5 = $240,000 a year.</p>
<p><b>2. Net from the purchase.</b> $300,000 − $240,000 = about $60,000 a year during the payment period, plus the target's expertise, clients and backlog from day one.</p>
<p><b>3. Buyer's test.</b> Will the combined firm have more market share and profit, after the purchase price, than growing on its own? With an immediate healthcare portfolio and $60,000 a year net, Option A passes on paper.</p>
<p><b>4. What could still sink it.</b> Culture: a design-led healthcare studio merging into a production-oriented firm. The firm should meet the leadership teams, do due diligence on the target's contracts, claims and receivables, and plan integration before signing.</p>
<p><b>Common errors.</b> Treating the purchase price as the only cost; skipping cultural due diligence; announcing talks to staff and clients too early.</p>` },
  mistakes: [
    "Valuing a merger only on numbers and ignoring cultural compatibility.",
    "Approaching an acquisition without asking whether clients will value the combined firm.",
    "Skipping due diligence on claims, contracts and receivables.",
    "Disclosing merger talks before both firms are ready.",
    "Assuming an external sale always beats an internal transition. Each trades price and speed against control and culture."],
  exam: "Items describe a firm wanting to grow, retire or enter a market, and ask which route fits or what to do first. Start with strategy (what clients will value), then culture, then due diligence, and compare the purchase with organic growth or teaming.",
  claims: [
    S("Large and midsize firms use M&A to expand geographically, acquire expertise, expand future leaders, gain scale or eliminate competitors; some owners seek to sell or merge.", "p. 239", "5.6"),
    S("Two transition options: internal transitions and external mergers or sales.", "p. 239", "5.6"),
    S("Shares can be acquired by forgoing salary increases and bonuses, promissory notes, guaranteed bank loans, deferred compensation, or guaranteeing outgoing owners a percentage of future profits.", "p. 243", "5.6"),
    S("Benefits of internal sale: control longer, handpicked successors, gradual transition, retaining future leaders, culture, client acceptance; external transitions come as a merger or a sale.", "p. 240", "5.6"),
    S("External benefits: higher prices, more liquidity, less risk; challenges: finding a buyer with shared values, confidentiality, valuation stalemates.", "p. 240–241", "5.6"),
    S("Best mergers bring gains to both and more value to the market; approach M&A from a strategic marketing perspective; attractive and unattractive sellers; the buyer's test of market share and profit after amortizing the price versus alternatives.", "p. 245", "5.6"),
    S("Strategic rationale for mergers and acquisitions (list); the first step is a strategic profile of the target firm.", "p. 246", "5.6"),
    S("Cultural compatibility is the key to integration; discretion; M&A steps; advisers; due diligence items reviewed by the firm's attorney.", "p. 247", "5.6"),
    S("Integration plan for the first year reviewed at milestones; streamlined sale option for a sole proprietor (intangible assets, three-year employment agreement, prior-acts coverage).", "p. 248", "5.6"),
    S("When the economy declines, valuation prices decrease and risk factors increase; prolonged downturns create urgency to merge or sell.", "p. 238–239", "5.6"),
    I("Branch offices and teaming as alternative growth routes are summarized by Claude (multiple offices are covered in AHPP §5.9 and teaming in §5.7, not re-read for this claim).", "summary"),
    I("Worked example facts are invented; arithmetic recomputed ($240,000 a year; about $60,000 net).", "calculation recomputed; inputs fictional")]
},

"tx-pcm-23-negotiating": { obj: "pcm-2.3", h: "Negotiating fees, scope and terms, and writing firm policy", html: `
<p>Every agreement the firm signs commits it to a scope, a fee and a set of risks. Negotiation decides whether those three fit together, and the firm's policies decide who may negotiate and what they may agree.</p>
<h4>Principled negotiation</h4>
<p>The Handbook teaches the "principled negotiation" approach of the Harvard Program on Negotiation. Negotiation is problem-solving, and architects already have the skills: analyzing problems, creating options and designing solutions that meet many interests.</p>
<ul>
<li><b>Separate the people from the problem.</b> Attack the problem the other party faces, not the party. Ask questions to understand it.</li>
<li><b>Focus on interests, not positions.</b> A position is a demand ("$400,000 and not a dollar more"). An interest is the need behind it: a fixed budget, cash flow, return on investment, or fear that the architect will not respect the budget. Architects' own interests are broader than "get the project": a sound business deal, a satisfied client, good design, profit, no claims.</li>
<li><b>Invent options for mutual gain.</b> Brainstorm before committing.</li>
<li><b>Use objective criteria.</b> In owner agreements, B101 is the standard of the trade against which proposed language is judged; in construction, the general conditions and specifications.</li>
</ul>
<h4>Preparing</h4>
<p>Preparation is the single most important strategy. Before the meeting, work out:</p>
<ul>
<li>both sides' positions and interests;</li>
<li>common ground and deal breakers;</li>
<li>your target, and what would make you walk away;</li>
<li>the objective standards each side can rely on;</li>
<li>each side's leverage;</li>
<li>each side's <b>BATNA</b>, the best alternative to a negotiated agreement.</li>
</ul>
<p>A solid BATNA, such as other work to move forward or a teaming opportunity, is what gives the freedom to walk away from a bad deal; its absence is why fee negotiations are so hard in a recession.</p>
<ul>
<li><b>Think in ranges.</b> Plan acceptable ranges rather than one fixed figure.</li>
<li><b>Plan concessions.</b> Give a reason for each concession and ask for something in return ("if you can do x, I can do y"). The first to concede fast and far usually loses.</li>
<li><b>Budget for negotiation.</b> Include the cost of negotiating in the project budget, so you know when further talk is coming out of profit.</li>
<li><b>Know the other side's authority.</b> Someone may say "no" because they lack the power to say "yes"; the solution may be to involve a higher authority.</li>
</ul>
<h4>More than the fee</h4>
<p>Almost everything in an owner–architect agreement can be negotiated, including:</p>
<ul>
<li>scope of services and additional services;</li>
<li>the schedule;</li>
<li>who engages and coordinates consultants;</li>
<li>insurance and limitation of liability;</li>
<li>ownership and reuse of documents;</li>
<li>publicity rights and contractor selection;</li>
<li>reimbursables and allowances;</li>
<li>a retainer, hourly rates and payment timing;</li>
<li>a restart fee after an interruption;</li>
<li>termination expenses.</li>
</ul>
<p>When the owner's fee is lower than the architect's, negotiate scope first, then return to fee. A smaller scope, a different fee structure or a more efficient approach may meet both sides' interests. Saying "Yes, and it will cost this much" is often better than "no".</p>
<h4>Firm policy</h4>
<p>The Handbook's risk advice turns these lessons into policy:</p>
<ul>
<li>Appoint one person or a small team to review and negotiate all contract terms.</li>
<li>Have project managers help shape their contracts, but not review them alone.</li>
<li>Give the whole team access to signed agreements, and keep copies in the project record and a central file.</li>
<li>Use standard agreement forms, which insurers often reward with discounts, and keep firm-preferred versions: full-service and short-form agreements, a notice to proceed letter, consultant agreements tied to the prime, and standard exhibits.</li>
<li>Use attorneys and the insurer's contract review for unusual clauses.</li>
</ul>
<p>Beyond contracts, every firm needs documented policies: an employee handbook (Chapter 1.2), quality-management procedures (Chapter 4.2), and an office procedures manual covering administration, records and technology. Policies make decisions consistent, and they are what the firm points to when a dispute arises.</p>`,
  example: { title: "Worked example: a $480,000 proposal and a $400,000 budget", html: `
<p>An architect proposes $480,000 for a community library. The library board says its budget for design is $400,000. The architect has a solid backlog and a teaming offer on another project.</p>
<p><b>1. Interests.</b> The board's interest is a fixed grant amount for design this year. The architect's interests are a profitable, insurable project, good design and a lasting client.</p>
<p><b>2. BATNA.</b> The backlog and the teaming offer mean the architect can walk away if the deal is unprofitable. It should still try for a deal.</p>
<p><b>3. Scope first.</b> Options:</p>
<ul>
<li>the library procures furniture, fixtures and equipment through its own vendor, removing a $45,000 interiors package;</li>
<li>the board provides the survey and geotechnical report directly;</li>
<li>construction administration is billed hourly from next year's budget instead of fixed now.</li>
</ul>
<p>Do not drop construction administration itself, which raises claims risk.</p>
<p><b>4. Result.</b> $480,000 − $45,000 = $435,000. Construction administration accounts for about $60,000 of that; billed hourly and funded next year, it leaves a fixed design fee of $435,000 − $60,000 = $375,000, within the $400,000 grant.</p>
<p><b>5. Concessions.</b> Each change is traded ("if the library handles FF&amp;E, we can reduce the fixed fee"). None is given away without a reason.</p>
<p><b>Common errors.</b> Cutting the fee without cutting scope; dropping construction administration to save money; arguing that the proposal is "fair" instead of explaining how it meets the board's interests.</p>` },
  mistakes: [
    "Bargaining over positions (fee numbers) before understanding interests.",
    "Entering a negotiation without a BATNA or a walk-away point.",
    "Making concessions without asking for anything in return.",
    "Reducing the fee without reducing scope or risk.",
    "Letting anyone in the firm sign contracts without review."],
  exam: "Items describe a fee or terms impasse and ask what to do next, or describe a firm's contract practices and ask what policy to adopt. Look for interests behind positions, options that change scope or structure, objective standards such as B101, and a single trained reviewer for contract terms.",
  claims: [
    S("Negotiation is problem-solving; architects have the needed skills; principled negotiation from the Harvard Program on Negotiation separates people from problems and focuses on interests.", "p. 975–976", "15.3"),
    S("An interest is the needs and concerns behind a position; architects' interests include good business, a happy client, good design, profit and a claims-free experience; bargaining over positions undermines the relationship.", "p. 976–977", "15.3"),
    S("Ask questions to understand the other party; identify shared interests; brainstorm for mutual gain.", "p. 978–979", "15.3"),
    S("When stuck, use objective criteria; architects start owner negotiations from B101 as the standard of the trade, and use the general conditions with contractors.", "p. 979", "15.3"),
    S("Subjects open to negotiation in owner–architect agreements beyond the fee (list).", "p. 980", "15.3"),
    S("Preparation is the most important strategy; preparation questions including walk-away point, leverage and BATNA; negotiate scope before returning to fee.", "p. 981", "15.3"),
    S("A solid BATNA gives freedom to walk away; its absence makes recession negotiations hard; recognize your power and leverage.", "p. 984", "15.3"),
    S("Appreciate the other party's limited authority; alternatives to saying no; think in ranges; first conceders often lose.", "p. 985", "15.3"),
    S("Explain each concession and exact a quid for every quo; budget for negotiation in the project budget; increase the merit of your arguments rather than arguing fairness.", "p. 986", "15.3"),
    S("Appoint a single person or team to review and negotiate contract terms; PMs review but not alone; give the team access to signed agreements; save copies centrally.", "p. 995–996", "16.1"),
    S("Insurers offer discounts for standard forms; keep firm-preferred forms (full services, short form, notice to proceed, consultant agreements, exhibits); use attorneys and insurer contract reviews.", "p. 996–997", "16.1"),
    S("Eliminating construction administration services raises claims risk.", "p. 995", "16.1"),
    S("Every firm should have an employee handbook; consistent HR processes.", "p. 455", "8.1"),
    I("The office procedures manual as part of firm policy is Claude's summary linking §5.10 (p. 296–303) and the quality section; worked example facts are invented and arithmetic recomputed ($435,000; $375,000).", "summary; calculation recomputed")]
},

"tx-pcm-12-employer": { obj: "pcm-1.2", h: "The firm as an employer: state law, payroll, insurance and the handbook", html: `
<p>The lessons above list the federal employment statutes the exam expects. This section covers the obligations that come with having any employees at all: which law applies when federal and state rules differ, what payroll requires, which insurance is required, and how a handbook and harassment policy protect both staff and the firm.</p>
<h4>Federal and state law together</h4>
<p>Federal law sets a floor, not a ceiling. Where an employee is covered by both federal and state wage laws, the employee is entitled to whichever provision gives the greater benefit. A state minimum wage above the federal $7.25 an hour applies, for example. The same pattern runs through employment law generally:</p>
<ul>
<li>Most states and many cities prohibit the forms of discrimination federal law does, and some add characteristics such as sexual orientation.</li>
<li>Some states require employers to provide harassment training.</li>
<li>Many state and local laws apply to employers too small for the federal thresholds.</li>
</ul>
<p>A firm must comply with the most protective rule that applies to each employee.</p>
<h4>Hiring paperwork</h4>
<p>Every new hire must:</p>
<ul>
<li>verify authorization to work and complete Form I-9, which the employer keeps;</li>
<li>complete Form W-4 so the firm can withhold income tax correctly.</li>
</ul>
<p>Check federal or state rules before running background checks. The EEOC warns that using criminal history that is not relevant to the job can be discriminatory.</p>
<h4>Payroll taxes</h4>
<p>The employer is a tax collector as well as a taxpayer. Federal law requires it to withhold income tax and the employee's share of Social Security and Medicare, add its own share, and pass it all to the government; states and many cities have their own withholding. The 2026 federal figures from IRS Publication 15:</p>
<table class="tbl"><thead><tr><th>Tax</th><th>Employee</th><th>Employer</th></tr></thead><tbody>
<tr><td>Social Security</td><td>6.2% of wages up to $184,500</td><td>6.2% up to $184,500</td></tr>
<tr><td>Medicare</td><td>1.45% of all wages, plus 0.9% Additional Medicare Tax withheld on wages over $200,000</td><td>1.45% of all wages</td></tr>
<tr><td>Federal unemployment (FUTA)</td><td>None</td><td>6.0% of the first $7,000 per employee, less a credit of up to 5.4% for state unemployment tax paid</td></tr>
</tbody></table>
<p>Taxes are deposited on a monthly or semiweekly schedule, depending on how much the firm reported in a lookback period ($50,000 or less means monthly), and next day once $100,000 accumulates. Form 941 is filed quarterly, by April 30, July 31, October 31 and January 31. Forms W-2 go to employees and the Social Security Administration each year.</p>
<p>Withheld taxes are held in trust for the government. A responsible person who willfully fails to pay them over can be personally liable for a penalty equal to 100% of the unpaid trust fund tax. Using withheld payroll taxes to cover a cash shortfall is never an option.</p>
<h4>Required insurance</h4>
<ul>
<li><b>Workers' compensation.</b> Almost every state requires it. It pays medical benefits and lost wages for work injuries on a state schedule, in exchange for the employee giving up the right to sue the employer for negligence. Employers may not discriminate against employees who file claims.</li>
<li><b>Unemployment insurance.</b> Paid through FUTA and state unemployment taxes.</li>
<li><b>Disability insurance.</b> A few states also require short-term disability coverage.</li>
<li><b>Often expected, not required.</b> General liability, which landlords often require; business auto; employment practices liability, covering discrimination, harassment and wrongful-termination claims by employees.</li>
</ul>
<h4>The employee handbook</h4>
<p>Every firm should have a handbook, whether it has 5 employees or 50. It makes treatment consistent and gives managers a reference when questions arise. At a minimum it covers:</p>
<ul>
<li>an introduction;</li>
<li>employment policies that meet federal, state and local law;</li>
<li>scheduling and attendance;</li>
<li>compensation and benefits;</li>
<li>standards of conduct;</li>
<li>workplace policies and expenses;</li>
<li>a signed acknowledgment that the employee received it.</li>
</ul>
<p>Draft it carefully. Most states follow employment "at will", and loose wording in offer letters, policies and handbooks can create a commitment the firm did not intend.</p>
<h4>Preventing harassment</h4>
<p>Harassment is unwelcome conduct based on a protected characteristic. It becomes unlawful when enduring it becomes a condition of employment, or when it is severe or pervasive enough to create a hostile environment. Courts treat sexual harassment as sex discrimination. Employer liability depends on who harassed:</p>
<ul>
<li><b>A supervisor, with a tangible employment action</b> such as firing, demotion or lost pay: the employer is automatically liable.</li>
<li><b>A supervisor, hostile environment only:</b> the employer can avoid liability only by showing it took reasonable care to prevent and promptly correct harassment, and that the employee unreasonably failed to use those procedures.</li>
<li><b>Co-workers and non-employees the firm controls:</b> the employer is liable if it knew or should have known and did not act promptly.</li>
</ul>
<p>So every firm needs a written policy, training for managers and staff, a complaint process with more than one person to receive complaints, prompt investigation, and no retaliation.</p>
<h4>Keeping records</h4>
<ul>
<li>Keep personnel records, such as applications, résumés, performance documents and signed acknowledgments, for at least two years.</li>
<li>Some employment records must be kept far longer: periods range from 90 days to 30 years depending on the law.</li>
<li>Keep anything related to a charge or claim until it is resolved.</li>
<li>Keep injury records as OSHA requires.</li>
</ul>`,
  example: { title: "Worked example: one employee's 2026 payroll taxes", html: `
<p>A project architect earns $190,000 in 2026. What must the firm withhold and pay in federal payroll taxes, apart from income tax?</p>
<p><b>1. Social Security.</b> Only wages up to $184,500 count: $184,500 × 6.2% = $11,439 withheld from the employee, and another $11,439 paid by the firm.</p>
<p><b>2. Medicare.</b> All wages: $190,000 × 1.45% = $2,755 from the employee and $2,755 from the firm. No Additional Medicare Tax, because wages are under $200,000. (At $230,000, the firm would also withhold 0.9% × $30,000 = $270.)</p>
<p><b>3. FUTA.</b> On the first $7,000 only. With the full 5.4% state credit, the net rate is 0.6%: $7,000 × 0.6% = $42, paid by the firm.</p>
<p><b>4. Totals.</b> Withheld from the employee: $11,439 + $2,755 = $14,194. Paid by the firm: $14,194 + $42 = $14,236, plus state unemployment tax and workers' compensation premiums.</p>
<p><b>5. Handling.</b> The $14,194 withheld belongs to the government from the moment it is withheld. If the firm is short of cash, borrowing against payroll taxes can make the responsible owners personally liable for the full amount.</p>
<p><b>Common errors.</b> Applying Social Security tax above the wage base; forgetting the employer's matching share; treating withheld taxes as the firm's working capital.</p>` },
  mistakes: [
    "Applying federal law where a state law gives employees more. The more protective rule applies.",
    "Treating withheld payroll taxes as cash the firm can use. Responsible persons can be personally liable.",
    "Thinking workers' compensation is optional. Almost every state requires it.",
    "Writing a handbook that promises job security, undermining at-will employment.",
    "Having a harassment policy but no complaint process, training or prompt response."],
  exam: "Items describe a firm hiring, paying or managing employees and ask which law governs, what is required, or how to reduce liability. Apply the most protective law, keep payroll taxes in trust, carry required insurance, and back the handbook and harassment policy with training and a working complaint process.",
  claims: [
    D("Where an employee is subject to both state and federal minimum wage laws, the employee is entitled to the higher rate; under both wage laws, to the provisions giving the greater benefits; federal minimum wage $7.25 per hour.", "U.S. Department of Labor, Minimum wage FAQ and FLSA Advisor", "web page dol.gov, read 2026-12-14"),
    S("Most states and many local jurisdictions prohibit discrimination based on federally protected characteristics, and some also forbid discrimination based on sexual orientation; some states mandate sexual harassment training.", "p. 460", "8.1"),
    S("The Immigration Reform and Control Act requires verification of work authorization and maintenance of I-9 forms; the EEOC position on criminal history.", "p. 459", "8.1"),
    S("The Internal Revenue Code mandates withholding and forwarding taxes; states and many local jurisdictions have analogous requirements; Social Security contributions withheld and matched; unemployment insurance payments.", "p. 459", "8.1"),
    D("2026: Social Security 6.2% each for employer and employee, wage base $184,500; Medicare 1.45% each, no wage base.", "IRS Publication 15 (2026)", "web page irs.gov/publications/p15, read 2026-12-14"),
    D("Additional Medicare Tax of 0.9% withheld on wages over $200,000; FUTA rate 6.0% on the first $7,000 of wages, with a credit of up to 5.4%.", "IRS Publication 15 (2026), sections 9 and 14", "web page irs.gov/publications/p15, read 2026-12-14"),
    D("Lookback period: $50,000 or less of taxes makes a monthly depositor; $100,000 next-day deposit rule; trust fund recovery penalty of 100% of unpaid trust fund tax for willful failure.", "IRS Publication 15 (2026), section 11", "web page irs.gov/publications/p15, read 2026-12-14"),
    D("Form 941 filed quarterly by April 30, July 31, October 31 and January 31; Forms W-2 and W-3 filed with the SSA; ask each new employee to complete Form W-4.", "IRS Publication 15 (2026), introduction and calendar", "web page irs.gov/publications/p15, read 2026-12-14"),
    S("Almost every state requires workers' compensation insurance; employers must not discriminate on the basis of claims.", "p. 460", "8.1"),
    S("Workers' compensation provides wage replacement and medical benefits in exchange for relinquishing the right to sue the employer for negligence, on state schedules.", "p. 1018", "16.2"),
    S("General liability may be required by a landlord; employment practices liability covers discrimination, harassment and wrongful termination claims.", "p. 1018", "16.2"),
    S("Every organization should have an employee handbook whatever its size; key elements of a small firm's handbook.", "p. 455–456", "8.1"),
    S("A comprehensive handbook gives unbiased treatment and a reference for management.", "p. 452", "8.1"),
    S("Most states follow at-will employment with exceptions; draft offer letters, policies and handbooks to avoid implied commitments.", "p. 458, 460", "8.1"),
    D("Harassment definition; unlawful when a condition of employment or severe or pervasive; automatic employer liability for supervisor harassment with a negative employment action; affirmative defense otherwise; liability for co-workers and non-employees if the employer knew or should have known and failed to act; prevention steps.", "U.S. EEOC, Harassment", "web page eeoc.gov/harassment, read 2026-12-14"),
    D("Employers should designate more than one individual to take complaints, in accessible locations.", "U.S. EEOC, Q&A for small employers on liability for harassment by supervisors", "web page eeoc.gov, read 2026-12-14"),
    S("Sexual harassment is sex discrimination; employers should adopt a strict policy, train, and have complaint procedures.", "p. 460", "8.1"),
    S("Personnel or employment records must be preserved for two years; OSHA regulates injury records.", "p. 451; p. 460", "8.1"),
    S("Employment records retention ranges from 90 days to 30 years; keep records after a charge is filed until disposition.", "p. 461", "8.1"),
    I("That a few states require short-term disability insurance is general knowledge, not checked against a source in this batch.", "general knowledge"),
    I("Worked example salary is invented; arithmetic recomputed from the 2026 figures ($11,439; $2,755; $270; $42; $14,194; $14,236).", "calculation recomputed; inputs fictional")]
},

"tx-pcm-13-ncarb": { obj: "pcm-1.3", h: "The board's rules: NCARB Model Rules of Conduct, rule by rule", html: `
<p>Licensing boards discipline architects under their own rules of conduct, and many boards adopt NCARB's <i>Model Rules of Conduct</i> in whole or in part. The current edition dates from July 2023. Because these rules carry the force of law where adopted, they are the floor every licensed architect must meet. They are organized under six rules.</p>
<h4>Rule 1: Competence</h4>
<ul>
<li>Protecting the public's health, safety and welfare comes first. Work with the care and skill that architects in the same locality ordinarily apply (1.1).</li>
<li>Take account of applicable federal, state and local building laws. An architect may get expert advice on what they mean, but may not knowingly design in violation of them (1.2).</li>
<li>Undertake only work that you and your consultants are qualified to do (1.3).</li>
<li>A board may restrict an architect whose competence is seriously impaired (1.4).</li>
</ul>
<h4>Rule 2: Conflict of interest</h4>
<ul>
<li>Do not accept compensation from more than one party on a project unless all parties are informed and agree in writing (2.1).</li>
<li>Do not accept payment from suppliers for specifying or endorsing their products; ordinary hospitality and product education are not payments (2.2).</li>
<li>Do not provide services while a conflict exists, such as a financial interest in the project, unless everyone is informed and agrees in writing (2.3).</li>
<li>When interpreting the contract documents or judging the contractor's performance, act impartially (2.4).</li>
<li>An AXP supervisor must avoid relationships that compromise objectivity in certifying a candidate's experience (2.5).</li>
<li>An architect in public office may not accept gifts or payments meant to influence judgment (2.6).</li>
</ul>
<h4>Rule 3: Full disclosure</h4>
<ul>
<li>No false or misleading statements (3.1).</li>
<li>When speaking publicly on an architectural issue, disclose whether you are paid for the statement or have an economic interest (3.2).</li>
<li>Do not misstate your qualifications, experience, or role on past work (3.3, 3.4).</li>
<li><b>The safety override (3.5).</b> If a client or employer overrules the architect's advice with a decision that violates building laws and will materially affect public safety, the architect must refuse to consent, report it to the building official, and, if similar violations are likely, stop providing services on that project unless the problem is otherwise resolved.</li>
<li>Be truthful with the board and in licensure references; respond promptly when asked about a candidate you know (3.6–3.8).</li>
<li><b>Reporting (3.9).</b> An architect who knows that another architect has violated the jurisdiction's laws or rules must report it to the board.</li>
</ul>
<h4>Rule 4: Compliance with laws</h4>
<ul>
<li>Do not violate laws that materially relate to practice, commit fraud, or knowingly help a client break the law (4.1–4.3).</li>
<li>Follow the licensing laws of every jurisdiction where you practice. Discipline in one state can lead to discipline in another (4.4).</li>
<li><b>Public officials (4.5).</b> Do not offer or give payments or gifts intended to influence an official's judgment on a project in which you have an interest.</li>
<li><b>Workers' rights (4.6).</b> An employer found by a court or agency to have violated laws protecting workers, such as those on harassment, discrimination or fair pay, is subject to discipline.</li>
</ul>
<h4>Rule 5: Signing and sealing</h4>
<p>Seal only documents prepared under your responsible control (5.1). Two exceptions:</p>
<ul>
<li>An architect of record may seal non-required technical information from manufacturers, contractors or consultants that it has incorporated, reviewed and reasonably trusts (5.2).</li>
<li>An architect of record may seal prototype documents from another licensed architect after confirming they meet the jurisdiction's requirements and incorporating them into its own submission (5.3).</li>
</ul>
<h4>Rule 6: Further obligations</h4>
<p>An AXP supervisor must reasonably help candidates document their experience properly and on time (6.1).</p>
<p><b>NCARB's own role.</b> Boards discipline licensees under their adopted rules. Separately, NCARB's Professional Conduct Committee reviews the conduct of NCARB Certificate holders and can impose sanctions affecting the Certificate, following written rules of procedure. Candidates are covered too: NCARB's exam conduct policy requires a candidate who sees ARE content being shared to report it.</p>
<p><b>What is not there.</b> The Model Rules do not contain a separate rule on political contributions. Gifts to officials are covered by 2.6 and 4.5; harassment and discrimination by 4.6. Check the adopting board's version, because states add and change rules.</p>`,
  example: { title: "Worked example: an owner overrules the architect on egress", html: `
<p>During construction documents, a developer tells the architect to delete a second exit stair from an upper floor to gain leasable area. The architect explains that the occupant load requires two exits under the adopted code. The developer insists and says it will "handle the building department."</p>
<p><b>1. Which rule applies?</b> Rule 3.5: a decision that violates building laws and will materially affect public safety, made against the architect's advice.</p>
<p><b>2. What must the architect do?</b> Refuse to consent to the change. Report the decision to the building official. If similar decisions are likely, stop providing services on the project unless the matter is otherwise resolved.</p>
<p><b>3. Other rules engaged.</b> Rule 1.2 forbids knowingly designing in violation of building laws. Rule 5.1 means the architect cannot seal documents showing the violation.</p>
<p><b>4. Record.</b> Put the advice and the owner's instruction in writing (Chapter 1.4) before reporting.</p>
<p><b>Common errors.</b> Treating it as a contract dispute to negotiate; documenting the instruction and carrying on; reporting to NCARB instead of the building official.</p>` },
  mistakes: [
    "Thinking a client's written instruction relieves the architect of the duty to refuse and report a dangerous code violation.",
    "Reporting another architect's violation to the AIA when the board rule requires reporting to the board.",
    "Accepting a supplier's payment for specifying its product because the product is suitable.",
    "Sealing a consultant's documents that were not prepared under the architect's responsible control, outside the 5.2 and 5.3 exceptions.",
    "Assuming the Model Rules apply word for word in every state. Each board adopts its own version."],
  exam: "Items describe a conflict, a dangerous instruction, a gift, a sealing request or another architect's misconduct and ask what the architect must do. Find the rule (competence, conflict, disclosure, compliance, sealing), then apply its required action: disclose and obtain written consent, refuse and report, or decline.",
  claims: [
    D("Model Rules of Conduct revised July 2023; Rule 1 Competence (1.1–1.4) paraphrased.", "NCARB Model Rules of Conduct (July 2023)", "web page ncarb.org Rules_of_Conduct.pdf, read 2026-12-14"),
    D("Rules 2.1 and 2.3: no compensation from more than one party, and no services while a conflict exists, unless all parties are informed and agree in writing.", "NCARB Model Rules of Conduct (July 2023)", "web page ncarb.org Rules_of_Conduct.pdf, read 2026-12-14"),
    D("Rule 2.2: no payments from suppliers for specifying or endorsing products; ordinary hospitality and product education excepted.", "NCARB Model Rules of Conduct (July 2023)", "web page ncarb.org Rules_of_Conduct.pdf, read 2026-12-14"),
    D("Rules 2.4–2.6: impartiality when interpreting documents or judging performance; AXP supervisor objectivity; architects in public office may not accept influencing gifts.", "NCARB Model Rules of Conduct (July 2023)", "web page ncarb.org Rules_of_Conduct.pdf, read 2026-12-14"),
    D("Rules 3.1–3.4: no false or misleading statements; disclose paid or interested public statements; no misstated qualifications or role.", "NCARB Model Rules of Conduct (July 2023)", "web page ncarb.org Rules_of_Conduct.pdf, read 2026-12-14"),
    D("Rule 3.5: when overruled on a decision that violates building laws and materially affects public safety, refuse consent, report to the building official, and stop services if similar decisions are likely.", "NCARB Model Rules of Conduct (July 2023)", "web page ncarb.org Rules_of_Conduct.pdf, read 2026-12-14"),
    D("Rules 3.6–3.8: truthfulness with the Board and in licensure references; prompt responses about candidates.", "NCARB Model Rules of Conduct (July 2023)", "web page ncarb.org Rules_of_Conduct.pdf, read 2026-12-14"),
    D("Rule 3.9: an architect who knows another architect has violated the jurisdiction's laws or rules must report it to the Board.", "NCARB Model Rules of Conduct (July 2023)", "web page ncarb.org Rules_of_Conduct.pdf, read 2026-12-14"),
    D("Rules 4.1–4.4: comply with laws related to practice; no fraud; do not assist illegal client conduct; comply with licensing laws in every jurisdiction.", "NCARB Model Rules of Conduct (July 2023)", "web page ncarb.org Rules_of_Conduct.pdf, read 2026-12-14"),
    D("Rules 4.5 and 4.6: no gifts intended to influence officials; employers found to have violated workers' rights laws are subject to discipline.", "NCARB Model Rules of Conduct (July 2023)", "web page ncarb.org Rules_of_Conduct.pdf, read 2026-12-14"),
    D("Rule 5 Signing and Sealing (5.1–5.3) and Rule 6.1 AXP supervisor obligations paraphrased; no separate political contributions rule.", "NCARB Model Rules of Conduct (July 2023)", "web page ncarb.org Rules_of_Conduct.pdf, read 2026-12-14"),
    D("The Model Rules are a guideline that licensing boards adapt; last updated July 2023.", "NCARB, Official Documents and Ethics pages", "web page ncarb.org, read 2026-12-14"),
    D("The Professional Conduct Committee reviews the conduct of Record Holders, including NCARB Certificate holders, and issues sanctions under its Rules of Procedure (approved April 25, 2024).", "NCARB, Professional Conduct Committee: Rules of Procedure", "web page ncarb.org RulesofProcedure.pdf, read 2026-12-14"),
    D("A candidate who unwillingly receives or witnesses the sharing of exam content must report it to NCARB.", "NCARB, Policy for the ARE: Exam Candidate Conduct (amended June 2026)", "web page ncarb.org, read 2026-12-14"),
    I("The worked example applies Rules 1.2, 3.5 and 5.1 to an invented situation.", "application; inputs fictional")]
},

"tx-pcm-13-aia": { obj: "pcm-1.3", h: "The AIA Code: canons, standards and rules", html: `
<p>The AIA Code of Ethics and Professional Conduct binds AIA members only, but it is the profession's benchmark and the exam draws on it. The current edition is 2026. Read it as three tiers plus commentary, and know which tier is enforceable.</p>
<h4>How the Code is built</h4>
<table class="tbl"><thead><tr><th>Tier</th><th>What it is</th><th>Enforceable?</th></tr></thead><tbody>
<tr><td>Canons</td><td>Broad principles of conduct</td><td>No</td></tr>
<tr><td>Ethical Standards (E.S.)</td><td>More specific goals members should aspire to</td><td>No</td></tr>
<tr><td>Rules of Conduct</td><td>Mandatory; violation is grounds for discipline by the AIA</td><td>Yes</td></tr>
<tr><td>Commentary</td><td>Explains a rule's intent; not part of the Code</td><td>No</td></tr>
</tbody></table>
<p>Only the AIA's National Ethics Council interprets the Code with binding effect; individual members, officers and chapters have no authority to give binding interpretations. A member who violates a rule can be admonished, censured, suspended or terminated. A suspended member is not in good standing, and a member terminated for an ethics violation can be readmitted only with the approval of the AIA Board of Directors. A licensing board's rules, by contrast, bind every licensed architect and are enforced by the state, which can fine, suspend or revoke a license.</p>
<h4>The six canons</h4>
<ol>
<li><b>General obligations.</b> Maintain and advance knowledge of architecture and use unbiased professional judgment.</li>
<li><b>Obligations to the public.</b> Uphold the law and serve the public interest.</li>
<li><b>Obligations to the client.</b> Serve clients competently and professionally, with unbiased judgment.</li>
<li><b>Obligations to the profession.</b> Uphold the integrity and dignity of the profession.</li>
<li><b>Obligations to colleagues.</b> Respect colleagues' rights and recognize their aspirations and contributions.</li>
<li><b>Obligations to the environment.</b> Promote sustainable design and development.</li>
</ol>
<h4>Rules the exam returns to</h4>
<ul>
<li><b>Competence.</b> Show a consistent pattern of reasonable care and competence (1.101). Undertake only work you are qualified for, directly or through consultants (3.102).</li>
<li><b>Harassment and discrimination.</b> Members shall not harass or discriminate on protected bases in professional activities (1.401), or act with wanton disregard for others' rights (1.402).</li>
<li><b>Public officials.</b> Do not offer gifts or payments to influence a public official on a project (2.102); a member serving in a public capacity may not accept them (2.103). The commentary excludes campaign contributions made in compliance with campaign-finance laws.</li>
<li><b>Conflicts of interest.</b> Do not render services where your own interests or outside responsibilities could affect your judgment, unless everyone relying on that judgment consents after full disclosure (3.201).</li>
<li><b>Honesty with clients.</b> Do not intentionally or recklessly mislead clients about the results your services can achieve (3.301).</li>
<li><b>Reporting.</b> A member who has substantial information that another member's honesty, trustworthiness or fitness is seriously in question must file a complaint with the National Ethics Council (4.101).</li>
<li><b>Credit.</b> State accurately your responsibility for work you claim (4.201) and recognize colleagues' contributions (5.301).</li>
<li><b>Colleagues and employees.</b> Provide a working environment of mutual respect and equity (5.101). Fair compensation and professional development appear as Ethical Standard 5.1, an aspiration rather than a rule.</li>
<li><b>Environment.</b> Discuss the environmental effects of project decisions with clients (6.501); Ethical Standards 6.1–6.5 set further goals.</li>
</ul>
<h4>What the Code does not forbid</h4>
<p>Because of antitrust law, the Code may not restrict fees. The preamble states that competitive bids, discounts and free services are not, in themselves, unethical. There are no ethical restrictions specific to design competitions, and the old prohibition on supplanting another architect is gone. That does not make every such act wise. Free work can still be a poor business decision, and inducing an owner to break a live contract can be a legal wrong (Chapter 3.1).</p>
<h4>Reporting: two different duties</h4>
<p>A licensed AIA member may owe two reports about the same misconduct:</p>
<ul>
<li>to the <b>state board</b>, under its rules (NCARB Model Rule 3.9);</li>
<li>to the <b>National Ethics Council</b>, under AIA Rule 4.101, when the misconduct seriously calls the member's honesty or fitness into question.</li>
</ul>
<p>A building-safety violation forced by an owner goes to the <b>building official</b> (Model Rule 3.5).</p>`,
  example: { title: "Worked example: which rule, which tier, which report?", html: `
<p>Four situations involving AIA members:</p>
<ol>
<li>A principal gives a $200 gift card to a city plan reviewer reviewing the firm's project. <b>Rule 2.102</b> (enforceable) and NCARB Model Rule 4.5. A lawful contribution to a mayoral campaign would be outside 2.102, per its commentary.</li>
<li>A firm's website shows a museum as "our design" although the firm was the local architect of record. <b>Rule 4.201</b> (state your role accurately) and Model Rule 3.4.</li>
<li>A firm does not pay staff overtime it owes. Fair pay as such is <b>Ethical Standard 5.1</b> (aspirational), but if a court finds the firm broke wage law, <b>Model Rule 4.6</b> exposes it to board discipline.</li>
<li>An architect learns that a colleague at another firm sealed drawings she did not supervise. The colleague violates <b>Model Rule 5.1</b>. The architect must report to the <b>board</b> (Model Rule 3.9) and, as an AIA member with substantial information, file with the <b>National Ethics Council</b> (Rule 4.101).</li>
</ol>
<p><b>Common errors.</b> Treating Ethical Standards as enforceable rules; thinking free services or competitions are prohibited; assuming an AIA complaint replaces the report to the board.</p>` },
  mistakes: [
    "Treating Ethical Standards as mandatory. Only Rules of Conduct are enforceable.",
    "Assuming the AIA Code binds non-members. It binds AIA members; licensing law binds everyone licensed.",
    "Believing free services, competitive bidding or design competitions are unethical under the Code.",
    "Treating lawful campaign contributions as prohibited gifts to officials.",
    "Filing with the AIA and forgetting the separate duty to report to the board."],
  exam: "Items describe a member's conduct and ask whether it violates the Code, which canon applies, or where to report. Identify the tier (canon, standard or rule), check the antitrust statement for fees and free work, and remember that board rules and AIA rules can both apply.",
  claims: [
    D("The Code is arranged in three tiers: Canons (broad principles), Ethical Standards (goals members should aspire to) and Rules of Conduct (mandatory; violation is grounds for discipline); commentary is not part of the Code.", "AIA Code of Ethics and Professional Conduct (2026), Preamble", "web page aia.org/code-ethics-professional-conduct, read 2026-12-14"),
    D("Canons I–VI: general obligations, the public, the client, the profession, colleagues, the environment (paraphrased).", "AIA Code of Ethics and Professional Conduct (2026)", "web page aia.org/code-ethics-professional-conduct, read 2026-12-14"),
    D("Rules 1.101 and 3.102: reasonable care and competence; undertake only work the member is qualified for, directly or through consultants.", "AIA Code of Ethics and Professional Conduct (2026)", "web page aia.org/code-ethics-professional-conduct, read 2026-12-14"),
    D("Rules 1.401 and 1.402: no harassment or discrimination on protected bases; no wanton disregard of others' rights.", "AIA Code of Ethics and Professional Conduct (2026)", "web page aia.org/code-ethics-professional-conduct, read 2026-12-14"),
    D("Rules 2.102 and 2.103: no gifts to influence public officials, and members in public capacity may not accept them; commentary excludes lawful campaign contributions.", "AIA Code of Ethics and Professional Conduct (2026)", "web page aia.org/code-ethics-professional-conduct, read 2026-12-14"),
    D("Rules 3.201 and 3.301: conflicts require full disclosure and consent; members may not intentionally or recklessly mislead clients about results.", "AIA Code of Ethics and Professional Conduct (2026)", "web page aia.org/code-ethics-professional-conduct, read 2026-12-14"),
    D("Rule 4.101: a member with substantial information that another member's honesty, trustworthiness or fitness is seriously in question must file a complaint with the National Ethics Council.", "AIA Code of Ethics and Professional Conduct (2026)", "web page aia.org/code-ethics-professional-conduct, read 2026-12-14"),
    D("Rules 4.201 and 5.301: state responsibility for claimed work accurately; recognize colleagues' contributions.", "AIA Code of Ethics and Professional Conduct (2026)", "web page aia.org/code-ethics-professional-conduct, read 2026-12-14"),
    D("Rule 5.101 and E.S. 5.1: mutual respect and an equitable working environment; fair compensation and professional development as aspirations.", "AIA Code of Ethics and Professional Conduct (2026)", "web page aia.org/code-ethics-professional-conduct, read 2026-12-14"),
    D("Rule 6.501 and E.S. 6.1–6.5: discuss environmental effects of project decisions with clients; further sustainability goals.", "AIA Code of Ethics and Professional Conduct (2026)", "web page aia.org/code-ethics-professional-conduct, read 2026-12-14"),
    D("Competitive bids or price quotations, discounts and free services are not in themselves unethical (Statement in Compliance with Antitrust Law).", "AIA Code of Ethics and Professional Conduct (2026), Preamble", "web page aia.org/code-ethics-professional-conduct, read 2026-12-14"),
    D("No ethical restriction on free services or design competitions; the Code does not prohibit supplanting another architect; provisions removed mostly because of antitrust law.", "AIA, The AIA Code of Ethics and ethical practice", "web page aia.org/resource-center, read 2026-12-14"),
    D("The National Ethics Council has sole authority to interpret the Code, and members, officers and components have no authority to make binding interpretations; the Code applies to all classes of membership; a suspended member is not in good standing; a member terminated for a Code violation may be readmitted only with Board of Directors approval.", "AIA Bylaws (revised June 2024), §2.08, §2.091, §8.01", "web page aia.org, read 2026-12-14"),
    D("Model Rules 3.5 (report to the building official), 3.9 (report violations to the Board), 4.5, 4.6 and 5.1.", "NCARB Model Rules of Conduct (July 2023)", "web page ncarb.org Rules_of_Conduct.pdf, read 2026-12-14"),
    I("The list of AIA sanctions (admonition, censure, suspension, termination) and the tortious-interference caution are from Claude's knowledge and the existing lesson, not re-checked against a source in this batch.", "not source-checked in this batch"),
    I("Worked example situations are invented; classifications apply the rules cited above.", "application; inputs fictional")]
},

"tx-pcm-14-care": { obj: "pcm-1.4", h: "Codes, owner duties, shared fault and the record that shows care", html: `
<p>The section above shows how a claim tests the standard of care. This one covers four things that decide many claims before they reach an expert: how codes relate to the standard of care, what the owner must do, how fault is shared when several parties contributed, and what the architect's records will show years later.</p>
<h4>Codes and the standard of care</h4>
<p>B101–2017 states the standard plainly: the skill and care ordinarily provided by architects practicing in the same or similar locality under similar circumstances (§2.2). The Handbook adds that this means compliance with applicable laws, codes and regulations. Within that:</p>
<ul>
<li><b>Codes are minimums.</b> Building codes represent minimum standards for safety and health. Designing above code is usually the owner's risk-management choice; designing below it is a failure of the standard of care.</li>
<li><b>The architect's code duties in B101.</b> Review the laws, codes and regulations applicable to its services (§3.2.1). Contact the authorities that must approve the documents, and respond to their design requirements (§3.1.5). Incorporate those requirements into the construction documents (§3.4.2). Assist the owner with filings for approvals (§3.1.6).</li>
<li><b>Interpretations and changes.</b> Codes are applied by authorities having jurisdiction (AHJs). If a code is enacted or revised during the project, the resulting redesign is an Additional Service (§4.2.1.2). So is redesign caused by an official interpretation that contradicts an earlier interpretation the AHJ gave before permit, or contradicts documents that were prepared to the standard of care (§4.2.1.3). Ask for interpretations early and in writing.</li>
<li><b>The board's view.</b> NCARB's Model Rules make the same point as a conduct rule: an architect may seek expert advice on what codes require, but may not knowingly design in violation of them (1.2).</li>
</ul>
<h4>The owner's responsibilities</h4>
<p>The architect's performance depends on the owner's. Under B101–2017 the owner must:</p>
<ul>
<li>provide a written program and other requirements on time (§5.1);</li>
<li>set the budget with contingencies (§5.2);</li>
<li>name an authorized representative and make decisions and approvals promptly (§5.3);</li>
<li>furnish surveys and geotechnical services (§5.4, §5.5);</li>
<li>coordinate its own consultants (§5.8);</li>
<li>provide required tests and inspections (§5.9) and legal, insurance and accounting services (§5.10);</li>
<li>notify the architect promptly of any defect or error it finds (§5.11);</li>
<li>include the architect in communications with the contractor (§5.12).</li>
</ul>
<p>The architect may rely on the accuracy of information the owner and its consultants furnish, but must give written notice of any error it notices (§3.1.2). It is not responsible for an owner's directive, substitution or acceptance of nonconforming work made without its written approval (§3.1.4). Late owner decisions entitle the architect to Additional Services (§4.2.1.4).</p>
<h4>When more than one party is at fault</h4>
<p>Construction failures usually have several causes. The law shares the loss in different ways depending on the state:</p>
<ul>
<li><b>Comparative negligence.</b> Liability is shared in proportion to each party's percentage of fault. Not every state allows it.</li>
<li><b>Contributory negligence.</b> In some states, a claimant whose own lack of care contributed to the injury is barred from recovering at all.</li>
<li><b>Joint and several liability.</b> Defendants can be held liable together and individually, so one can be made to pay more than its share if another cannot.</li>
<li><b>Betterment</b> (Chapter 1.4 above). Even when the architect is at fault, the owner may not recover for improvements it would have paid for anyway.</li>
</ul>
<h4>The record that shows care</h4>
<p>Cases come to trial years later, when memories have faded. Contemporaneous documentation is generally admitted as evidence and can decide the outcome either way. The aim is to be able to reconstruct what happened, when and why. The Handbook recommends:</p>
<ul>
<li><b>Field notes.</b> A diary or site observation reports in ink, in bound notebooks, with pages numbered or dated without gaps, or an office protocol for gathering electronic field notes in one place.</li>
<li><b>The rest of the record.</b> Photographs, correspondence, status letters, "issue" letters flagging significant changes, and payment logs.</li>
<li><b>Changes in writing.</b> Document every change to scope, time or fee and send it to the owner, even when the owner will not sign an amendment.</li>
<li><b>Facts, not conclusions.</b> Record what is known and the possible causes to investigate. Do not write admissions of fault: "the roof leaks because I omitted the flashing" will be used at trial even if it proves untrue.</li>
<li><b>Proportion.</b> Do not try to record everything. Keep the owner informed of significant events, and use the record to manage expectations.</li>
</ul>`,
  example: { title: "Worked example: sharing a $500,000 loss", html: `
<p>A parking deck's drainage fails, causing $500,000 of damage. A court finds the contractor 50% at fault for poor installation, the architect 30% for an unclear detail, and the owner 20% for cutting the maintenance program the architect recommended in writing.</p>
<p><b>1. Comparative negligence.</b> The owner's recovery is reduced by its own 20%: $500,000 × 0.8 = $400,000. Of that, the contractor's share is $500,000 × 0.5 = $250,000 and the architect's $500,000 × 0.3 = $150,000.</p>
<p><b>2. Joint and several liability.</b> If the contractor is insolvent and the state applies joint and several liability, the architect may be made to pay more than its $150,000, up to the owner's full $400,000 recovery, and then seek contribution from the contractor.</p>
<p><b>3. Contributory negligence.</b> In a state that applies it strictly, the owner's own 20% fault could bar its recovery entirely.</p>
<p><b>4. What reduced the architect's share.</b> Its written maintenance recommendation, dated and copied to the owner, established the owner's part of the fault.</p>
<p><b>Common errors.</b> Assuming each party always pays only its percentage; forgetting that state law decides the rule; relying on a conversation nobody wrote down.</p>` },
  mistakes: [
    "Treating code compliance as optional because the owner wants to save money. Codes are the minimum.",
    "Assuming redesign after an AHJ changes its interpretation is always at the architect's cost.",
    "Forgetting the owner's B101 duties: program, budget, surveys, geotechnical services and prompt decisions.",
    "Assuming each party pays only its own percentage. Joint and several liability can shift the loss.",
    "Writing conclusions or admissions of fault in field reports."],
  exam: "Items describe a code question, an owner's late decision or missing information, a loss with several causes, or a documentation practice, and ask who is responsible or what the architect should have done. Apply B101's code and owner duties, recognize the fault-sharing rule, and favor contemporaneous, factual written records.",
  claims: [
    B("Standard of care: professional skill and care ordinarily provided by architects practicing in the same or similar locality under the same or similar circumstances.", "§ 2.2"),
    S("The standard of care is generally what a reasonably prudent architect would do in the same general locale, in compliance with all applicable laws, codes and regulations.", "p. 169", "5.1"),
    S("Building codes represent minimum standards; those who design in excess of code usually do so because of an owner's risk management practices.", "p. 140", "4.2"),
    S("Each jurisdiction may establish minimum standards for safety and health.", "p. 857", "13.1"),
    B("The architect reviews laws, codes and regulations applicable to its services; contacts approving authorities and responds to their requirements; incorporates their requirements into the construction documents; assists with filings.", "§ 3.2.1, § 3.1.5, § 3.4.2, § 3.1.6"),
    B("Additional Services include work necessitated by enactment or revision of codes, and by official interpretations contrary to prior AHJ interpretations or to documents prepared to the standard of care; and by late owner decisions.", "§ 4.2.1"),
    D("An architect may obtain expert advice on the meaning of building laws but may not knowingly design in violation of them (Rule 1.2).", "NCARB Model Rules of Conduct (July 2023)", "web page ncarb.org Rules_of_Conduct.pdf, read 2026-12-14"),
    B("Owner's responsibilities: program, budget, representative and timely decisions, surveys, geotechnical services, coordinating its consultants, tests and inspections, legal and accounting services, notice of defects, including the architect in communications with the contractor.", "§ 5.1–5.12"),
    B("The architect may rely on owner-furnished information and must give written notice of errors it becomes aware of; it is not responsible for owner directives, substitutions or acceptance of nonconforming work without its written approval.", "§ 3.1.2, § 3.1.4"),
    S("Comparative negligence: proportional sharing of liability based on each party's percentage of negligence; not all states allow it (glossary).", "p. 1121"),
    S("Contributory negligence: the claimant's lack of ordinary care contributed to the injury; in some states it bars recovery (glossary).", "p. 1123"),
    S("Joint and several liability: defendants can be held both collectively and individually liable (glossary).", "p. 1128"),
    S("Document changes to scope, time frame or fee in writing and send them to the owner, even without a signed change.", "p. 173", "5.1"),
    S("Contemporaneous documentation is generally allowed as evidence and can greatly influence the outcome; courts look to documentation because cases occur years later.", "p. 178", "5.1"),
    S("Record facts and possible causes rather than conclusions or admissions of fault; the roof-flashing example.", "p. 179", "5.1"),
    S("Suggested documentation: diary or site observation reports in ink in bound notebooks, sequential pages, contemporaneous records, electronic field-note protocol, photographs, correspondence, status letters, issue letters, payment logs; manage expectations without excessive detail.", "p. 179–180", "5.1"),
    I("Worked example figures are invented; arithmetic recomputed ($400,000; $250,000; $150,000). Outcomes depend on state law.", "calculation recomputed; inputs fictional")]
},

"tx-pcm-31-winning": { obj: "pcm-3.1", h: "Winning the right work: go/no-go, proposals, interviews and the client", html: `
<p>The lessons above cover how fees are built. This section covers the steps before a fee is ever proposed: deciding which work to pursue, checking the client, writing a proposal that answers the client's question, and preparing for the interview.</p>
<h4>Go/no-go</h4>
<p>Firms that answer too many requests spread their effort thin and win less. A written go/no-go policy, with a score to give it teeth, filters out long shots. The Handbook's sample questions:</p>
<ul>
<li>Is the project within our mission, target market and geographic range?</li>
<li>Is it the right size?</li>
<li>Is the budget realistic, and is it funded?</li>
<li>What is the potential for profit?</li>
<li>What is the client's reputation and payment record?</li>
<li>Who is the competition, and why did we receive the request?</li>
<li>Can we show relevant experience and respond well in the time available?</li>
</ul>
<p>Three or more noes to the first six questions usually means no-go, though there can be overriding reasons, such as a client with a lot of profitable future work. Tracking every go/no-go sheet shows over time where marketing effort wins work and where it is wasted.</p>
<h4>Checking the client</h4>
<p>The client is a leading source of claims (Chapter 3.3), so due diligence starts before the proposal:</p>
<ul>
<li>Has this client built this kind of project before?</li>
<li>Is the project funded, and can the client afford it?</li>
<li>Does it negotiate fairly and pay on time?</li>
<li>How many architects has it used, and does it have a history of litigation?</li>
<li>Who will decide? B101 requires the owner to name a representative authorized to act for it and to make decisions promptly. Learn early whether that is one person or a committee.</li>
</ul>
<p>Other architects and the firm's insurance agent are good sources.</p>
<h4>The proposal</h4>
<ul>
<li><b>Read the whole request</b> and hold a strategy session with everyone involved. Decide the team, including subconsultants and any required participation goals; list questions for the client's contact; attend the pre-proposal meeting.</li>
<li><b>Use a checklist</b> with owners and due dates for each deliverable: cover letter, executive summary, scope, project approach, schedule, résumés, experience, references, fee proposal, packaging and delivery.</li>
<li><b>Treat the request as research.</b> It is the best source of information about what the client cares about. Write a statement of purpose and include only what serves it; clients want what they need to decide, and less is more.</li>
<li><b>Keep a qualifications library</b> of standard write-ups, résumés, project descriptions and approaches, so that each proposal is tailored rather than rebuilt.</li>
</ul>
<h4>The interview</h4>
<ul>
<li><b>Prepare fast.</b> Short-list interviews often come with less than a week's notice. Review the proposal, find out who is on the selection committee and who the competitors are, and update the team.</li>
<li><b>Bring the real team.</b> The clients' number-one complaint is that the people at the interview are not the people who will do the work. The interview is the last chance to change the proposed staff.</li>
<li><b>Lead clearly.</b> The person in charge of the project leads the interview: opens, closes and directs questions.</li>
<li><b>Solve their problem.</b> Show examples of similar problems solved, not a review of past work. Rehearse with everyone, including consultants, and brainstorm difficult questions.</li>
<li><b>Follow up.</b> Send a thank-you letter. Win or lose, ask for a debrief, ideally made by someone who did not attend.</li>
</ul>
<h4>Free work, competitions and other architects' clients</h4>
<p>The AIA Code does not forbid free services, competitive bidding or design competitions, and it no longer forbids approaching another architect's client. The decision is a business and risk decision, not an ethical one. Free design work gives away the firm's main product and sets expectations for the fee. Speculative schemes produced without a program, budget or site information also carry risk. If the firm takes part, limit the scope, agree who owns the ideas, and decide in advance how it will be paid if the project goes ahead. Before taking over a project from another architect, confirm that the earlier agreement has ended.</p>`,
  example: { title: "Worked example: what a go/no-go policy saves", html: `
<p>Last year a firm answered 12 requests for proposals, spending about 60 hours on each, and won 2.</p>
<p><b>1. Effort per win.</b> 12 × 60 = 720 hours; 720 ÷ 2 = 360 hours per win.</p>
<p><b>2. Apply the screen.</b> Six of the 12 would have scored three or more noes: two outside the target market, two with unfunded budgets, one outside the firm's region, and one where the firm had no relevant experience. Neither win came from those six.</p>
<p><b>3. With the policy.</b> 6 × 60 = 360 hours for the same 2 wins, or 180 hours per win, freeing 360 hours to improve the remaining proposals or to market to repeat clients.</p>
<p><b>4. A new request.</b> A first-time developer, unfunded, asks for free concept sketches to show investors. It fails the funding and client tests. If the firm still wants the relationship, it could offer a paid feasibility study with a limited scope.</p>
<p><b>Common errors.</b> Treating every request as an opportunity; counting proposals instead of wins per hour; bringing senior presenters who will not work on the project.</p>` },
  mistakes: [
    "Answering every request instead of applying a go/no-go screen.",
    "Skipping client due diligence because the project is attractive.",
    "Writing long, generic proposals instead of answering the client's stated concerns.",
    "Presenting a team at the interview that will not do the work.",
    "Believing free work or design competitions are unethical. They are business and risk decisions."],
  exam: "Items describe a request for proposals, a client, an interview or a request for free work, and ask whether to pursue it or how to respond. Apply go/no-go criteria, check funding and authority, tailor the proposal and team, and treat free work as a business decision.",
  claims: [
    S("Firms respond to too many proposals; a written go/no-go policy with a scoring system; sample questions; three or more noes to the first six is likely no-go; overriding reasons; tracking sheets show where marketing wins work.", "p. 382", "6.5"),
    S("Read the entire RFP; know the competition; strategy session with all key individuals.", "p. 382–383", "6.5"),
    S("Select subconsultants and check requirements such as MWBE goals; questions to the point of contact; attend walk-throughs; proposal checklist (Table 6.7).", "p. 384", "6.5"),
    S("The RFP is the best source of information about the client; less is more; a statement of purpose guides content.", "p. 386–387", "6.5"),
    S("Organized boilerplate library of qualifications saves time.", "p. 388–389", "6.5"),
    S("Short-list preparation: review the proposal, learn the selection committee, competition and room; clients' number-one complaint is that interviewers are not the project team; the interview is the last chance to change staffing; the person in charge leads.", "p. 389–390", "6.5"),
    S("Use a problem-solving approach, not a past-performance review; rehearse with the whole team; brainstorm questions.", "p. 393", "6.5"),
    S("Thank-you letter; debrief call made by someone who did not attend, covering competence, communication, team and future projects.", "p. 394", "6.5"),
    S("Know the client: experience, ability to afford the project, fair negotiation, architects used, payment record, litigation history; information from other architects and the insurance agent.", "p. 997–998", "16.1"),
    B("The owner identifies a representative authorized to act on its behalf and renders decisions in a timely manner.", "§ 5.3"),
    D("Competitive bids, discounts and free services are not in themselves unethical.", "AIA Code of Ethics and Professional Conduct (2026), Preamble", "web page aia.org/code-ethics-professional-conduct, read 2026-12-14"),
    D("No ethical restriction on free services or design competitions; the Code does not prohibit supplanting another architect.", "AIA, The AIA Code of Ethics and ethical practice", "web page aia.org/resource-center, read 2026-12-14"),
    I("The business risks of free and speculative work and the advice to confirm an earlier agreement has ended are Claude's application; not checked against a source in this batch.", "application"),
    I("Worked example figures are invented; arithmetic recomputed (720; 360; 180 hours per win).", "calculation recomputed; inputs fictional")]
},

"tx-pcm-31-changes": { obj: "pcm-3.1", h: "When the client asks for more: changed and additional services", html: `
<p>Almost every project changes after the agreement is signed. Whether a change becomes paid work or a quiet loss depends on three things: a scope clear enough to show what was included, a habit of raising changes before doing the work, and the contract's procedure for authorizing it.</p>
<h4>Start with the scope</h4>
<p>If the agreement is well written, it is clear what is and is not included, and a request for additional compensation is plainly legitimate. Write scopes knowing that the people who signed may not be around when a dispute arises, and never rely on verbal agreements. Many things shape the level of service and belong in the scope, including:</p>
<ul>
<li>the program, budget and schedule;</li>
<li>which consultants are included, and which services are provided by others;</li>
<li>regulatory approvals;</li>
<li>the client's experience;</li>
<li>whether BIM is required;</li>
<li>the delivery method.</li>
</ul>
<p>Under the AIA agreements, additional services are any services not listed as basic services. Some are known at signing; others arise during the project.</p>
<p><b>Supplemental Services: decide them at signing.</b> B101–2017 lists services that are not basic but may be needed, and asks the parties to mark each one as the architect's, the owner's, or not provided. The list includes programming, existing-facilities surveys, multiple preliminary designs, interior design, value analysis, detailed cost estimating, on-site representation, record drawings, coordination of the owner's consultants, commissioning, fast-track design, multiple bid packages and FF&amp;E design. If neither party is marked, the service is not being provided. Completing the table carefully at signing removes many later arguments about whether something was included.</p>
<h4>The B101–2017 procedure</h4>
<p>Additional Services can be added without invalidating the agreement. Except where needed because of the architect's own fault, they entitle the architect to compensation and a schedule adjustment (§4.2). B101 sorts them into three groups:</p>
<ol>
<li><b>Notify and wait (§4.2.1).</b> The architect notifies the owner promptly, explains why, and does not proceed until the owner authorizes in writing. This group includes services caused by:
<ul>
<li>changes to the owner's information, instructions or approvals;</li>
<li>material changes in size, quality, complexity, schedule, budget or delivery method;</li>
<li>new or revised codes, and contrary official interpretations;</li>
<li>late owner decisions;</li>
<li>preparing digital models for the owner's consultants;</li>
<li>alternate bid requests;</li>
<li>public presentations and hearings.</li>
</ul></li>
<li><b>Proceed and notify (§4.2.2).</b> To avoid delaying construction, the architect performs certain construction-phase services, such as out-of-sequence submittal reviews and responses to contractor requests for information that the contractor could have answered from a careful study of the documents and other available information, and notifies the owner. If the owner decides they are not needed, it says so in writing, and pays for what was done before that notice.</li>
<li><b>Counted limits (§4.2.3).</b> The agreement sets numbers of submittal reviews, site visits and completion inspections. Services beyond those limits are Additional Services, and the architect notifies the owner when a limit is reached.</li>
</ol>
<h4>The habit that makes it work</h4>
<ul>
<li><b>Know the contract.</b> Project managers and staff should know the scope well enough to recognize a change when they hear one.</li>
<li><b>Raise it before the work.</b> Even a quick e-mail informs the owner and documents the request. Doing the work first and asking for payment later is never well received.</li>
<li><b>Make the case.</b> Cite the contractual basis for treating the work as additional, submit a reasonable proposal promptly, and wait for approval. Contractors submit change orders without hesitation; architects should be equally businesslike.</li>
<li><b>Keep the record.</b> Document every change to scope, time or fee and send it to the owner, even if the owner will not sign an amendment (Chapter 1.4).</li>
<li><b>Price the risk.</b> Demanding clients, fast-track schedules and riskier delivery methods consume more hours. Assess them before the fee is set, so fewer "extras" turn out to be underpriced basic services.</li>
</ul>`,
  example: { title: "Worked example: a program change and extra site visits", html: `
<p>Under B101 with a stipulated sum, the owner approved design development. Two weeks later it asks to add a 40-seat training room in place of storage. During construction, the agreement allowed 24 site visits; the contractor's slow progress means about 30 will be needed. The firm's rate is $140 an hour and a site visit costs about $900.</p>
<p><b>1. The training room.</b> A change to previous approvals (§4.2.1.1). The architect notifies the owner, explains that it affects the approved design development, estimates 120 hours, and waits for written authorization: 120 × $140 = $16,800, plus a schedule adjustment.</p>
<p><b>2. The site visits.</b> A counted limit (§4.2.3). When visit 24 is reached, the architect notifies the owner. The six further visits are Additional Services: 6 × $900 = $5,400.</p>
<p><b>3. Total.</b> $16,800 + $5,400 = $22,200 in Additional Services.</p>
<p><b>4. What to avoid.</b> Drawing the training room "to keep the client happy" and billing later. Under §4.2.1 the architect must not proceed without written authorization, and the owner may refuse to pay for unauthorized work.</p>
<p><b>Common errors.</b> Starting changed work before written authorization; forgetting to notify when a counted limit is reached; charging for work needed to fix the architect's own errors.</p>` },
  mistakes: [
    "Doing changed work first and asking for payment afterwards.",
    "Treating every extra request the same way. B101 separates notify-and-wait, proceed-and-notify, and counted limits.",
    "Billing as Additional Services work made necessary by the architect's own fault.",
    "Failing to notify the owner when site-visit or submittal-review limits are reached.",
    "Writing a vague scope that makes every change arguable."],
  exam: "Items describe a client request or a project change and ask whether it is an Additional Service and what the architect must do before proceeding. Check the scope, identify which B101 §4.2 group applies, notify the owner, and obtain written authorization where required.",
  claims: [
    B("Supplemental Services are not included in Basic Services; each is designated as the architect's or owner's responsibility; if neither is designated, the service is not provided (list includes programming, surveys, interior design, value analysis, detailed estimating, record drawings, coordination of owner's consultants, commissioning, fast-track design, multiple bid packages, FF&E).", "§ 4.1.1"),
    B("Additional Services may be provided after execution without invalidating the agreement; except for services required by the architect's fault, they entitle the architect to compensation and a schedule adjustment.", "§ 4.2"),
    B("Notify the owner promptly, explain, and do not proceed until written authorization, for services from changes to Initial Information or approvals, material changes in the project, new or revised codes, contrary official interpretations, late owner decisions, digital models for others, alternate bids, and public presentations.", "§ 4.2.1"),
    B("To avoid delay in construction, provide certain services (out-of-sequence submittal reviews, responses to contractor requests, and others) and notify the owner; the owner pays for services before its notice that they are not required.", "§ 4.2.2"),
    B("Construction phase services beyond stated numbers of submittal reviews, site visits and completion inspections are Additional Services; notify the owner when limits are reached.", "§ 4.2.3"),
    S("A sufficiently written agreement makes clear what is included; raise unanticipated services before beginning the work and negotiate in good faith; most agreements require prior client approval for additional services; do not rely on verbal agreements.", "p. 958", "15.1"),
    S("Factors affecting the scope of services (program, budget, schedule, consultants, services by others, regulatory approvals, client experience, BIM, procurement method).", "p. 958–959", "15.1"),
    S("Risk factors for scope and fee: client type, delivery method, fast-track schedules, construction cost responsibility.", "p. 959", "15.1"),
    S("Additional services are any services not listed as basic services; some are known at signing and some arise during the project.", "p. 959", "15.1"),
    S("Inform the owner, even by quick e-mail, before doing additional work; doing work first and asking for payment is never well received; cite the contractual basis, submit a reasonable proposal and wait for approval, as contractors do with change orders.", "p. 960", "15.1"),
    S("Document changes to scope, time frame or fee in writing and send them to the owner.", "p. 173", "5.1"),
    I("Worked example figures are invented; arithmetic recomputed ($16,800; $5,400; $22,200).", "calculation recomputed; inputs fictional")]
}
};

/* ---------- chapters: existing lesson sections by reference, then new sections ---------- */
// parts: ["L", lessonId, "h3 heading"] lesson section · ["D", lessonId, "deep heading"] deeper section · ["E", lessonId] the lesson's worked example · ["N", newId] new section
const CH = {
  "pcm-1.1": [["N", "tx-pcm-11-staffing"], ["N", "tx-pcm-11-people"], ["N", "tx-pcm-11-resources"], ["D", "pcm-finance", "Budgets and the annual plan"], ["L", "pcm-firm", "From strategy to numbers"]],
  "pcm-1.2": [["L", "pcm-firm", "Employment law the exam expects (US federal, simplified)"], ["N", "tx-pcm-12-employer"], ["L", "pcm-firm", "The firm as a regulated workplace"], ["D", "pcm-ethics", "Licensure and the board's role"], ["L", "pcm-ethics", "Sealing and responsible control"]],
  "pcm-1.3": [["L", "pcm-ethics", "Three layers of rules"], ["N", "tx-pcm-13-ncarb"], ["L", "pcm-ethics", "The AIA Code's obligations"], ["N", "tx-pcm-13-aia"], ["D", "pcm-ethics", "Situations the exam likes"], ["L", "pcm-risk", "Ethics and conduct"], ["E", "pcm-ethics"]],
  "pcm-1.4": [["L", "pcm-risk", "The standard of care"], ["L", "pcm-ethics", "Standard of care in ethical terms"], ["N", "tx-pcm-14-dispute"], ["N", "tx-pcm-14-care"], ["E", "pcm-risk"]],
  "pcm-2.1": [["L", "pcm-finance", "Where the money goes"], ["L", "pcm-finance", "The four metrics you must know"], ["L", "pcm-finance", "Why the multiplier has to beat break-even"], ["D", "pcm-finance", "Worked numbers: reading a firm's year"], ["L", "pcm-finance", "Reading the statements"], ["L", "pcm-finance", "Profitable but short of cash"], ["D", "pcm-finance", "Work in progress and backlog"], ["L", "pcm-finance", "The ratios move together"], ["L", "pcm-finance", "Margin is not markup"], ["L", "pcm-finance", "When the ratios mislead"], ["L", "pcm-finance", "Choosing the right fix"], ["N", "tx-pcm-21-financing"], ["N", "tx-pcm-21-projects"], ["E", "pcm-finance"]],
  "pcm-2.2": [["L", "pcm-risk", "Managing practice risk: four strategies and the standard of care"], ["L", "pcm-risk", "Insurance a firm carries"], ["L", "pcm-risk", "How professional liability insurance responds"], ["D", "pcm-risk", "How a professional liability policy works"], ["D", "pcm-risk", "Risk allocation clauses in the agreement"], ["L", "pcm-risk", "Time limits on claims"], ["D", "pcm-risk", "Time limits and termination in B101–2017"], ["D", "pcm-risk", "Copyright and instruments of service"], ["N", "tx-pcm-22-law"], ["L", "pcm-risk", "Dispute resolution under AIA documents"], ["N", "tx-pcm-22-disputes"]],
  "pcm-2.3": [["L", "pcm-firm", "Strategic and business planning"], ["N", "tx-pcm-23-markets"], ["N", "tx-pcm-23-growth"], ["L", "pcm-firm", "From strategy to numbers"], ["N", "tx-pcm-23-negotiating"]],
  "pcm-3.1": [["L", "pcm-firm", "Winning work"], ["N", "tx-pcm-31-winning"], ["L", "pcm-fees", "Bottom-up: from the work plan"], ["L", "pcm-fees", "What a billing rate has to pay for"], ["D", "pcm-fees", "Worked fee build-up"], ["L", "pcm-fees", "Top-down checks, and why they can mislead"], ["D", "pcm-fees", "Writing the scope so the fee holds"], ["N", "tx-pcm-31-changes"], ["E", "pcm-firm"], ["E", "pcm-fees"]],
  "pcm-3.2": [["L", "pcm-delivery", "Two decisions, not one"], ["L", "pcm-delivery", "How the architect is paid"], ["L", "pcm-fees", "Compensation methods (B101 Article 11)"], ["L", "pcm-delivery", "From salary to a billing rate"], ["L", "pcm-fees", "When a compensation method does not fit"], ["L", "pcm-delivery", "How the project is delivered"], ["L", "pcm-delivery", "How the builder is paid"], ["L", "pcm-delivery", "Choosing: reading the owner's priorities"], ["L", "pcm-delivery", "Limits, exceptions and Canadian practice"], ["N", "tx-pcm-32-variants"], ["N", "tx-pcm-32-documents"], ["E", "pcm-delivery"]],
  "pcm-3.3": [["L", "pcm-delivery", "Who carries which risk"], ["N", "tx-pcm-33-identify"], ["D", "pcm-risk", "Managing risk day to day"], ["N", "tx-pcm-33-controls"]],
  "pcm-4.1": [["L", "pcm-risk", "Business entities"], ["N", "tx-pcm-41-firms"], ["D", "pcm-firm", "How firms organize their staff"], ["D", "pcm-firm", "Ownership transition and succession"]],
  "pcm-4.2": [["L", "pcm-firm", "How the process changes with the project type"], ["N", "tx-pcm-42-delivery"], ["N", "tx-pcm-42-quality"], ["N", "tx-pcm-42-standards"]]
};

/* items that test a new section: the knowledge check and the feedback link use this */
const ITEM_SEC = { "q-pcm-27": "tx-pcm-42-quality", "q-pcm-28": "tx-pcm-42-quality", "q-pcm-x24": "tx-pcm-42-quality", "q-pcm-y20": "tx-pcm-42-quality", "q-pcm-w22": "tx-pcm-42-quality", "q-pcm-v29": "tx-pcm-42-quality",
  "q-pcm-y06": "tx-pcm-14-dispute", "q-pcm-w21": "tx-pcm-14-dispute", "q-pcm-17": "tx-pcm-11-people",
  "q-pcm-x10": "tx-pcm-21-financing", "q-pcm-z04": "tx-pcm-21-financing", "q-pcm-v04": "tx-pcm-21-financing", "q-pcm-u03": "tx-pcm-21-financing", "cs-fs-9": "tx-pcm-21-projects",
  "q-pcm-12": "tx-pcm-22-disputes", "q-pcm-v09": "tx-pcm-22-disputes", "q-pcm-v07": "tx-pcm-22-law",
  "q-pcm-v30": "tx-pcm-32-variants", "q-pcm-p08": "tx-pcm-32-documents",
  "q-pcm-z06": "tx-pcm-11-staffing", "q-pcm-a01": "tx-pcm-11-staffing", "q-pcm-x02": "tx-pcm-11-staffing", "q-pcm-v22": "tx-pcm-11-staffing", "q-pcm-b105": "tx-pcm-11-staffing",
  "q-pcm-v23": "tx-pcm-11-resources", "q-pcm-11": "tx-pcm-41-firms", "q-pcm-y19": "tx-pcm-41-firms", "q-pcm-u09": "tx-pcm-41-firms", "q-pcm-b103": "tx-pcm-41-firms", "q-pcm-v18": "tx-pcm-41-firms",
  "q-pcm-v20": "tx-pcm-42-standards",
  "q-pcm-w14": "tx-pcm-33-identify", "q-pcm-u08": "tx-pcm-33-identify", "q-pcm-25": "tx-pcm-33-identify", "cs-fs-5": "tx-pcm-33-identify",
  "q-pcm-21": "tx-pcm-23-markets", "q-pcm-y13": "tx-pcm-23-markets", "q-pcm-w11": "tx-pcm-23-markets", "q-pcm-y14": "tx-pcm-23-growth",
  "q-pcm-w19": "tx-pcm-12-employer",
  "q-pcm-10": "tx-pcm-13-ncarb", "q-pcm-y02": "tx-pcm-13-ncarb", "q-pcm-y04": "tx-pcm-13-ncarb", "q-pcm-a02": "tx-pcm-13-ncarb", "q-pcm-n01": "tx-pcm-13-ncarb", "q-pcm-v27": "tx-pcm-13-ncarb", "q-pcm-u12": "tx-pcm-13-ncarb",
  "q-pcm-y01": "tx-pcm-13-aia", "q-pcm-y05": "tx-pcm-13-aia",
  "q-pcm-z08": "tx-pcm-33-identify", "q-pcm-x15": "tx-pcm-33-identify",
  "q-pcm-23": "tx-pcm-31-winning", "q-pcm-x16": "tx-pcm-31-winning", "q-pcm-y16": "tx-pcm-31-winning",
  "q-pcm-a05": "tx-pcm-31-changes", "q-pcm-a06": "tx-pcm-31-changes", "q-pcm-v13": "tx-pcm-33-identify" };

ARE.TEXT = ARE.TEXT || {};
ARE.TEXT.pcm = { div: "pcm", title: "Practice Management", status: "In development. Chapters bring together the PcM lessons; new sections are added as they are written and checked against sources.", NEW, CH, ITEM_SEC };
})();
