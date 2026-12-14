/* ============================================================
   PcM textbook (standalone curriculum program, batches PcM-1 to PcM-3, 2026-12-14)
   One chapter per NCARB objective. Existing lesson sections are included by reference (lesson id + heading),
   so lesson progress, notes and bookmarks are untouched. New sections are original writing; every material
   claim is listed with the source and page it was checked against. Claim classes:
     source    checked against the text of the named document (page given)
     issuer    the publisher's own description of its own documents (web page and date given); not independent
     internal  Claude's judgment, not checked against a source; never used for code, contract or law claims
   Sources: AHPP = The Architect's Handbook of Professional Practice, 15th ed. (AIA/Wiley, 2014), cited by page; AIA B101–2017, cited by section.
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
}
};

/* ---------- chapters: existing lesson sections by reference, then new sections ---------- */
// parts: ["L", lessonId, "h3 heading"] lesson section · ["D", lessonId, "deep heading"] deeper section · ["E", lessonId] the lesson's worked example · ["N", newId] new section
const CH = {
  "pcm-1.1": [["N", "tx-pcm-11-people"], ["D", "pcm-finance", "Budgets and the annual plan"], ["L", "pcm-firm", "From strategy to numbers"]],
  "pcm-1.2": [["L", "pcm-firm", "Employment law the exam expects (US federal, simplified)"], ["L", "pcm-firm", "The firm as a regulated workplace"], ["D", "pcm-ethics", "Licensure and the board's role"], ["L", "pcm-ethics", "Sealing and responsible control"]],
  "pcm-1.3": [["L", "pcm-ethics", "Three layers of rules"], ["L", "pcm-ethics", "The AIA Code's obligations"], ["D", "pcm-ethics", "Situations the exam likes"], ["L", "pcm-risk", "Ethics and conduct"], ["E", "pcm-ethics"]],
  "pcm-1.4": [["L", "pcm-risk", "The standard of care"], ["L", "pcm-ethics", "Standard of care in ethical terms"], ["N", "tx-pcm-14-dispute"], ["E", "pcm-risk"]],
  "pcm-2.1": [["L", "pcm-finance", "Where the money goes"], ["L", "pcm-finance", "The four metrics you must know"], ["L", "pcm-finance", "Why the multiplier has to beat break-even"], ["D", "pcm-finance", "Worked numbers: reading a firm's year"], ["L", "pcm-finance", "Reading the statements"], ["L", "pcm-finance", "Profitable but short of cash"], ["D", "pcm-finance", "Work in progress and backlog"], ["L", "pcm-finance", "The ratios move together"], ["L", "pcm-finance", "Margin is not markup"], ["L", "pcm-finance", "When the ratios mislead"], ["L", "pcm-finance", "Choosing the right fix"], ["N", "tx-pcm-21-financing"], ["N", "tx-pcm-21-projects"], ["E", "pcm-finance"]],
  "pcm-2.2": [["L", "pcm-risk", "Managing practice risk: four strategies and the standard of care"], ["L", "pcm-risk", "Insurance a firm carries"], ["L", "pcm-risk", "How professional liability insurance responds"], ["D", "pcm-risk", "How a professional liability policy works"], ["D", "pcm-risk", "Risk allocation clauses in the agreement"], ["L", "pcm-risk", "Time limits on claims"], ["D", "pcm-risk", "Time limits and termination in B101–2017"], ["D", "pcm-risk", "Copyright and instruments of service"], ["N", "tx-pcm-22-law"], ["L", "pcm-risk", "Dispute resolution under AIA documents"], ["N", "tx-pcm-22-disputes"]],
  "pcm-2.3": [["L", "pcm-firm", "Strategic and business planning"], ["L", "pcm-firm", "From strategy to numbers"]],
  "pcm-3.1": [["L", "pcm-firm", "Winning work"], ["L", "pcm-fees", "Bottom-up: from the work plan"], ["L", "pcm-fees", "What a billing rate has to pay for"], ["D", "pcm-fees", "Worked fee build-up"], ["L", "pcm-fees", "Top-down checks, and why they can mislead"], ["D", "pcm-fees", "Writing the scope so the fee holds"], ["E", "pcm-firm"], ["E", "pcm-fees"]],
  "pcm-3.2": [["L", "pcm-delivery", "Two decisions, not one"], ["L", "pcm-delivery", "How the architect is paid"], ["L", "pcm-fees", "Compensation methods (B101 Article 11)"], ["L", "pcm-delivery", "From salary to a billing rate"], ["L", "pcm-fees", "When a compensation method does not fit"], ["L", "pcm-delivery", "How the project is delivered"], ["L", "pcm-delivery", "How the builder is paid"], ["L", "pcm-delivery", "Choosing: reading the owner's priorities"], ["L", "pcm-delivery", "Limits, exceptions and Canadian practice"], ["N", "tx-pcm-32-variants"], ["N", "tx-pcm-32-documents"], ["E", "pcm-delivery"]],
  "pcm-3.3": [["L", "pcm-delivery", "Who carries which risk"], ["D", "pcm-risk", "Managing risk day to day"]],
  "pcm-4.1": [["L", "pcm-risk", "Business entities"], ["D", "pcm-firm", "How firms organize their staff"], ["D", "pcm-firm", "Ownership transition and succession"]],
  "pcm-4.2": [["L", "pcm-firm", "How the process changes with the project type"], ["N", "tx-pcm-42-quality"]]
};

/* items that test a new section: the knowledge check and the feedback link use this */
const ITEM_SEC = { "q-pcm-27": "tx-pcm-42-quality", "q-pcm-28": "tx-pcm-42-quality", "q-pcm-x24": "tx-pcm-42-quality", "q-pcm-y20": "tx-pcm-42-quality", "q-pcm-w22": "tx-pcm-42-quality", "q-pcm-v29": "tx-pcm-42-quality",
  "q-pcm-y06": "tx-pcm-14-dispute", "q-pcm-w21": "tx-pcm-14-dispute", "q-pcm-17": "tx-pcm-11-people",
  "q-pcm-x10": "tx-pcm-21-financing", "q-pcm-z04": "tx-pcm-21-financing", "q-pcm-v04": "tx-pcm-21-financing", "q-pcm-u03": "tx-pcm-21-financing", "cs-fs-9": "tx-pcm-21-projects",
  "q-pcm-12": "tx-pcm-22-disputes", "q-pcm-v09": "tx-pcm-22-disputes", "q-pcm-v07": "tx-pcm-22-law",
  "q-pcm-v30": "tx-pcm-32-variants", "q-pcm-p08": "tx-pcm-32-documents" };

ARE.TEXT = ARE.TEXT || {};
ARE.TEXT.pcm = { div: "pcm", title: "Practice Management", status: "In development. Chapters bring together the PcM lessons; new sections are added as they are written and checked against sources.", NEW, CH, ITEM_SEC };
})();
