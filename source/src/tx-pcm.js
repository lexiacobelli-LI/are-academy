/* ============================================================
   PcM textbook (standalone curriculum program, batches PcM-1 and PcM-2, 2026-12-14)
   One chapter per NCARB objective. Existing lesson sections are included by reference (lesson id + heading),
   so lesson progress, notes and bookmarks are untouched. New sections are original writing; every material
   claim is listed with the source and page it was checked against. Claim classes:
     source    checked against the text of the named document (page given)
     internal  Claude's judgment, not checked against a source; never used for code, contract or law claims
   Source abbreviation: AHPP = The Architect's Handbook of Professional Practice, 15th ed. (AIA/Wiley, 2014).
   ============================================================ */
(function () {
const AH = "AHPP 15th ed.";
const S = (t, loc, sec) => ({ t, src: AH + (sec ? " §" + sec : ""), loc, cls: "source" });
const I = (t, why) => ({ t, src: "Claude", loc: why || "", cls: "internal" });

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
    I("The Intern Development Program (IDP) named in the Handbook is now NCARB's Architectural Experience Program (AXP).", "not checked against an NCARB source in this batch"),
    I("Succession of key roles (beyond ownership) and the single-point-of-failure analysis are Claude's application of §8.4 and of PcM 1.1 'assess resources'.", "application"),
    I("Worked example firm is invented.", "illustration")]
}
};

/* ---------- chapters: existing lesson sections by reference, then new sections ---------- */
// parts: ["L", lessonId, "h3 heading"] lesson section · ["D", lessonId, "deep heading"] deeper section · ["E", lessonId] the lesson's worked example · ["N", newId] new section
const CH = {
  "pcm-1.1": [["N", "tx-pcm-11-people"], ["D", "pcm-finance", "Budgets and the annual plan"], ["L", "pcm-firm", "From strategy to numbers"]],
  "pcm-1.2": [["L", "pcm-firm", "Employment law the exam expects (US federal, simplified)"], ["L", "pcm-firm", "The firm as a regulated workplace"], ["D", "pcm-ethics", "Licensure and the board's role"], ["L", "pcm-ethics", "Sealing and responsible control"]],
  "pcm-1.3": [["L", "pcm-ethics", "Three layers of rules"], ["L", "pcm-ethics", "The AIA Code's obligations"], ["D", "pcm-ethics", "Situations the exam likes"], ["L", "pcm-risk", "Ethics and conduct"], ["E", "pcm-ethics"]],
  "pcm-1.4": [["L", "pcm-risk", "The standard of care"], ["L", "pcm-ethics", "Standard of care in ethical terms"], ["N", "tx-pcm-14-dispute"], ["E", "pcm-risk"]],
  "pcm-2.1": [["L", "pcm-finance", "Where the money goes"], ["L", "pcm-finance", "The four metrics you must know"], ["L", "pcm-finance", "Why the multiplier has to beat break-even"], ["D", "pcm-finance", "Worked numbers: reading a firm's year"], ["L", "pcm-finance", "Reading the statements"], ["L", "pcm-finance", "Profitable but short of cash"], ["D", "pcm-finance", "Work in progress and backlog"], ["L", "pcm-finance", "The ratios move together"], ["L", "pcm-finance", "Margin is not markup"], ["L", "pcm-finance", "When the ratios mislead"], ["L", "pcm-finance", "Choosing the right fix"], ["E", "pcm-finance"]],
  "pcm-2.2": [["L", "pcm-risk", "Managing practice risk: four strategies and the standard of care"], ["L", "pcm-risk", "Insurance a firm carries"], ["L", "pcm-risk", "How professional liability insurance responds"], ["D", "pcm-risk", "How a professional liability policy works"], ["D", "pcm-risk", "Risk allocation clauses in the agreement"], ["L", "pcm-risk", "Time limits on claims"], ["D", "pcm-risk", "Time limits and termination in B101–2017"], ["D", "pcm-risk", "Copyright and instruments of service"], ["L", "pcm-risk", "Dispute resolution under AIA documents"]],
  "pcm-2.3": [["L", "pcm-firm", "Strategic and business planning"], ["L", "pcm-firm", "From strategy to numbers"]],
  "pcm-3.1": [["L", "pcm-firm", "Winning work"], ["L", "pcm-fees", "Bottom-up: from the work plan"], ["L", "pcm-fees", "What a billing rate has to pay for"], ["D", "pcm-fees", "Worked fee build-up"], ["L", "pcm-fees", "Top-down checks, and why they can mislead"], ["D", "pcm-fees", "Writing the scope so the fee holds"], ["E", "pcm-firm"], ["E", "pcm-fees"]],
  "pcm-3.2": [["L", "pcm-delivery", "Two decisions, not one"], ["L", "pcm-delivery", "How the architect is paid"], ["L", "pcm-fees", "Compensation methods (B101 Article 11)"], ["L", "pcm-delivery", "From salary to a billing rate"], ["L", "pcm-fees", "When a compensation method does not fit"], ["L", "pcm-delivery", "How the project is delivered"], ["L", "pcm-delivery", "How the builder is paid"], ["L", "pcm-delivery", "Choosing: reading the owner's priorities"], ["L", "pcm-delivery", "Limits, exceptions and Canadian practice"], ["E", "pcm-delivery"]],
  "pcm-3.3": [["L", "pcm-delivery", "Who carries which risk"], ["D", "pcm-risk", "Managing risk day to day"]],
  "pcm-4.1": [["L", "pcm-risk", "Business entities"], ["D", "pcm-firm", "How firms organize their staff"], ["D", "pcm-firm", "Ownership transition and succession"]],
  "pcm-4.2": [["L", "pcm-firm", "How the process changes with the project type"], ["N", "tx-pcm-42-quality"]]
};

/* items that test a new section: the knowledge check and the feedback link use this */
const ITEM_SEC = { "q-pcm-27": "tx-pcm-42-quality", "q-pcm-28": "tx-pcm-42-quality", "q-pcm-x24": "tx-pcm-42-quality", "q-pcm-y20": "tx-pcm-42-quality", "q-pcm-w22": "tx-pcm-42-quality", "q-pcm-v29": "tx-pcm-42-quality",
  "q-pcm-y06": "tx-pcm-14-dispute", "q-pcm-w21": "tx-pcm-14-dispute", "q-pcm-17": "tx-pcm-11-people" };

ARE.TEXT = ARE.TEXT || {};
ARE.TEXT.pcm = { div: "pcm", title: "Practice Management", status: "In development. Chapters bring together the PcM lessons; new sections are added as they are written and checked against sources.", NEW, CH, ITEM_SEC };
})();
