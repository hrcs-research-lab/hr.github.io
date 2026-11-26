/**
 * Shared Site Shell Injector
 * Mounts the reusable 2-page Executive A4 CV Studio overlay, Back-to-Top
 * floating control, and toast region once per page across the 5-page dossier.
 */
(function () {
    'use strict';

    window.HRCS_MOUNT_SHELL = function mountSiteShell() {
        if (document.getElementById('cv-studio-modal')) return;

        const shellMarkup = `
    <!-- BACK-TO-TOP FLOATING WIDGET -->
    <aside class="floating-nav-widget no-print" aria-label="Quick navigation">
        <div class="floating-btn-row">
            <button type="button" id="back-to-top-btn" class="float-pill-btn back-to-top-btn" aria-label="Back to Top" title="Back to Top">
                ↑
            </button>
        </div>
    </aside>

    <!-- EXECUTIVE ACADEMIC CV STUDIO MODAL (A4 TYPESETTING & PDF PRINT) -->
    <div id="cv-studio-modal" class="cv-studio-overlay" role="dialog" aria-modal="true" aria-labelledby="cv-studio-heading">
        <div class="cv-toolbar no-print">
            <div class="cv-toolbar-left">
                <span id="cv-studio-heading" class="cv-studio-badge">EXECUTIVE A4 CV STUDIO</span>
            </div>

            <div class="cv-toolbar-controls">
                <button type="button" id="toggle-cv-font" class="studio-ctrl-btn active-toggle">
                    <span id="cv-font-label">Font: LaTeX Academic Serif</span>
                </button>

                <button type="button" id="toggle-cv-photo" class="studio-ctrl-btn active-toggle">
                    <span id="cv-photo-label">Photo: Visible</span>
                </button>

                <button type="button" id="toggle-cv-badges" class="studio-ctrl-btn active-toggle">
                    <span id="cv-badges-label">Tags: Visible</span>
                </button>

                <button type="button" id="share-cv-btn" class="studio-ctrl-btn">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <circle cx="18" cy="5" r="3"></circle>
                        <circle cx="6" cy="12" r="3"></circle>
                        <circle cx="18" cy="19" r="3"></circle>
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                    </svg>
                    <span>Share CV</span>
                </button>

                <button type="button" id="print-cv-btn" class="studio-print-btn">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polyline points="6 9 6 2 18 2 18 9"></polyline>
                        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
                        <rect x="6" y="14" width="12" height="8"></rect>
                    </svg>
                    <span>Print / Save as PDF (A4)</span>
                </button>

                <button type="button" id="close-cv-btn" class="studio-close-btn" aria-label="Close CV Studio" title="Close (Esc)">
                    ✕
                </button>
            </div>
        </div>

        <div class="cv-scroll-area" id="cv-scroll-backdrop">
            <div class="cv-page-indicator no-print">Page 1 of 2 · Faculty Profile, Appointments, Education &amp; Teaching</div>

            <!-- A4 SHEET 1 OF 2 -->
            <article class="a4-paper theme-latex" data-cv-sheet>
                <div>
                    <div class="cv-doc-header">
                        <div>
                            <h1 class="cv-doc-title">Haranath Rakshit</h1>
                            <div class="cv-doc-role">Ph.D Scholar (Computer Science) · UGC-NET SRF · Assistant Professor Candidate</div>
                            <div class="cv-doc-affil">Department of Computer &amp; System Sciences, Visva-Bharati University, Santiniketan – 731235, West Bengal, India</div>
                            <div class="cv-doc-meta">
                                haranathrakshit@gmail.com &nbsp;|&nbsp; haranathrakshit.com &nbsp;|&nbsp; Santiniketan, WB, India<br>
                                ORCID: 0009-0008-1571-4440 &nbsp;|&nbsp; Scopus: 59714848700 &nbsp;|&nbsp; WoS: LZI-1933-2025 &nbsp;|&nbsp; Vidwan/IRINS: 618362 &nbsp;|&nbsp; IEEE: 286510739510663
                            </div>
                            <div id="cv-doc-tags" class="cv-doc-tags">
                                <span class="cv-doc-tag">[UGC-NET SRF]</span>
                                <span class="cv-doc-tag">[Edge AI &amp; Systems]</span>
                                <span class="cv-doc-tag">[Scopus &amp; IEEE]</span>
                                <span class="cv-doc-tag">[arXiv &amp; DataPort]</span>
                            </div>
                        </div>

                        <img
                            id="cv-doc-photo"
                            src="Haranath_Rakshit.jpeg"
                            alt="Haranath Rakshit"
                            width="1254"
                            height="1254"
                            class="cv-doc-photo"
                        />
                    </div>

                    <div class="cv-block">
                        <h2 class="cv-block-heading">Academic &amp; Faculty Statement</h2>
                        <p class="cv-summary-text">
                            Computer Science researcher and UGC-NET Senior Research Fellow (SRF) at Visva-Bharati University, with thesis focus in <strong>Edge Computing &amp; Edge AI Systems</strong> (TinyML/TinyOL, zero-downtime Docker–Kubernetes orchestration, and lightweight edge cryptography). Brings five years of undergraduate and college teaching, laboratory mentorship, student project supervision, and examination duties—preparing for a faculty role combining rigorous instruction with independent research mentorship.
                        </p>
                    </div>

                    <div class="cv-block">
                        <h2 class="cv-block-heading">Academic &amp; Teaching Appointments</h2>
                        <table class="cv-table">
                            <tbody>
                                <tr>
                                    <td class="cv-year">2024–Present</td>
                                    <td><strong>Senior Research Fellow (UGC-NET SRF)</strong> — Dept. of Computer &amp; System Sciences, Visva-Bharati University <em>(Thesis Areas: Edge Computing &amp; Edge AI Systems)</em></td>
                                </tr>
                                <tr>
                                    <td class="cv-year">2022–2024</td>
                                    <td><strong>Junior Research Fellow (UGC-NET JRF)</strong> — Dept. of Computer &amp; System Sciences, Visva-Bharati University</td>
                                </tr>
                                <tr>
                                    <td class="cv-year">2021–2022</td>
                                    <td><strong>Assistant Teacher (BCA Faculty)</strong> — ICIS College, Bankura University · <em>BCA Final-Year Project Guidance &amp; Final Exam Question Setter</em></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="cv-block">
                        <h2 class="cv-block-heading">Education &amp; National Qualifications</h2>
                        <table class="cv-table">
                            <tbody>
                                <tr>
                                    <td class="cv-year">2019–2021</td>
                                    <td><strong>B.Ed (Mathematics &amp; Computer Science)</strong> — Vivekananda College, Burdwan University</td>
                                </tr>
                                <tr>
                                    <td class="cv-year">2017–2019</td>
                                    <td><strong>M.Sc in Computer Science</strong> — Visva-Bharati University, Santiniketan · <em>Master's Project: "Providing Security on Web Content Using Hybrid Cryptographic Techniques (Affine Cipher and Knapsack Cryptosystem)"</em></td>
                                </tr>
                                <tr>
                                    <td class="cv-year">2014–2017</td>
                                    <td><strong>B.Sc (Hons) in Computer Science</strong> — Sonamukhi College, Burdwan University · <strong>1st Rank Holder (2017)</strong></td>
                                </tr>
                                <tr>
                                    <td class="cv-year">2011–2014</td>
                                    <td><strong>10th (WBBSE) &amp; 12th (WBCHSE)</strong> — Bankura Goenka Vidyalaya (2012 &amp; 2014)</td>
                                </tr>
                                <tr>
                                    <td class="cv-year">2020 &amp; 2021</td>
                                    <td><strong>UGC-NET Qualified:</strong> Lectureship / Assistant Professor Eligibility (2020) &amp; Junior Research Fellowship — JRF (2021), Computer Science &amp; Applications</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="cv-block">
                        <h2 class="cv-block-heading">Teaching, Mentorship &amp; Academic Service</h2>
                        <ul class="cv-list">
                            <li><strong>Visva-Bharati (2023–2026):</strong> Theory &amp; Lab instruction across B.Sc. Computer Science — <em>Programming in Python</em> [GE-2(T/P), SECC-21(T)], <em>Internet Technologies</em> [CC-11(T/P)], <em>Cloud Computing</em> [DSE-4(T/P)], <em>Introduction to Programming Lab</em> [MJCS-11(P)], and <em>Programming in Java</em> [MNCS-03(T)]; <strong>M.Sc. Final-Year Project Guidance (2025–2026)</strong>.</li>
                            <li><strong>ICIS College, BCA (2021–2022):</strong> Taught <em>DBMS, SQL Lab, Microprocessor &amp; Microcontroller, Networking, Cisco Packet Tracer Lab, Web Programming, OOP,</em> and <em>Python Programming</em>; supervised <strong>BCA Final-Year Projects</strong> and served as <strong>Final Examination Question Setter</strong>.</li>
                            <li><strong>Institutional Service (Visva-Bharati):</strong> <em>Advance Computing Laboratory (Sem–VIII)</em> exam/lab assistance at <strong>ISERC</strong> (2023 &amp; 2025); invited instruction in <em>Elements of Computer Science (Vocational)</em> for Class XII Pre-Degree batch at <strong>Patha-Bhavana</strong> (2025, on request).</li>
                        </ul>
                    </div>
                </div>

                <div class="cv-doc-footer">
                    <span>Haranath Rakshit · Academic Curriculum Vitae</span>
                    <span>Page 1 of 2</span>
                </div>
            </article>

            <div class="cv-page-indicator no-print">Page 2 of 2 · Research Focus, Systems, Publications, Technical Scope &amp; Declaration</div>

            <!-- A4 SHEET 2 OF 2 -->
            <article class="a4-paper theme-latex" data-cv-sheet>
                <div>
                    <div class="cv-running-header">
                        <strong>Haranath Rakshit — Curriculum Vitae</strong>
                        <span>Research, Publications &amp; Technical Scope</span>
                    </div>

                    <div class="cv-block">
                        <h2 class="cv-block-heading">Core Research Focus</h2>
                        <div class="cv-two-col">
                            <div><strong>• Edge Computing &amp; Edge AI:</strong> Low-latency edge inference, TinyML &amp; TinyOL</div>
                            <div><strong>• Cloud-Native Orchestration:</strong> Docker &amp; zero-downtime Kubernetes/K3s</div>
                            <div><strong>• Applied Cryptography:</strong> Lightweight session-key rekeying &amp; hybrid cryptosystems</div>
                            <div><strong>• Continuum:</strong> Domain → Workload → Deploy → Manage → Secure</div>
                        </div>
                    </div>

                    <div class="cv-block">
                        <h2 class="cv-block-heading">Publications, Preprints &amp; Datasets</h2>
                        <ol class="cv-list">
                            <li><strong>[IEEE ISACC 2025 · Scopus]</strong> H. Rakshit et al., <em>"Optimizing the Efficiency of Computational Platforms: Traditional vs. Containerized Setups,"</em> IEEE ISACC, Assam University, 2025.</li>
                            <li><strong>[IEEE CALCON 2024 · Scopus]</strong> H. Rakshit et al., <em>"Scalability Evaluation on Zero Downtime Deployment in Kubernetes Cluster,"</em> IEEE CALCON, Jadavpur University, 2024.</li>
                            <li><strong>[arXiv Preprint]</strong> H. Rakshit et al., <em>"Lightweight Session-Key Rekeying Framework for Secure IoT-Edge Communication,"</em> arXiv:2511.02924, 2025.</li>
                            <li><strong>[Research Square Preprint]</strong> H. Rakshit et al., <em>"Flexible Hybrid Cryptosystem HRSE for Education, Experimentation and Innovation,"</em> DOI: 10.21203/rs.3.rs-6498550/v1, 2025.</li>
                            <li><strong>[Preprint]</strong> H. Rakshit et al., <em>"Hybrid Resilience (H/R) Testing Model: AI-Driven Zero Downtime Deployment for Kubernetes,"</em> 2025.</li>
                            <li><strong>[IEEE DataPort · 2025]</strong> H. Rakshit, <em>"PSK Baseline Encrypted–Decrypted IoT–Edge Dataset"</em> and <em>"DSEKP Encrypted–Decrypted IoT–Edge Dataset."</em></li>
                        </ol>
                    </div>

                    <div class="cv-block">
                        <h2 class="cv-block-heading">Conferences &amp; Faculty Development</h2>
                        <ul class="cv-list">
                            <li><strong>Conferences:</strong> IEEE ISACC 2025 (Assam University, Feb 2025); IEEE CALCON 2024 (Jadavpur University, Dec 2024); ICICS 2024 (The University of Burdwan, Dec 2024); 6th Regional Science &amp; Technology Congress (2023–24).</li>
                            <li><strong>Workshop / FDP:</strong> <em>AI &amp; High-Performance Computing (HPC) in Healthcare</em> — Visva-Bharati University &amp; IIT Kharagpur (NSM), Feb 2025.</li>
                        </ul>
                    </div>

                    <div class="cv-block">
                        <h2 class="cv-block-heading">Teaching Subjects, Systems &amp; Certifications</h2>
                        <div class="cv-summary-text" style="margin-bottom:0.35rem;">
                            <strong>Subjects:</strong> C, C++, Java, Python, Data Structures &amp; Algorithms, DBMS &amp; SQL Lab, Computer Networking &amp; Cisco Packet Tracer, Microprocessor &amp; Microcontroller, OOP, Distributed Systems &amp; Edge Computing, Cloud Computing &amp; Private Cloud, Internet &amp; Web Technologies, Applied Cryptography.
                        </div>
                        <div class="cv-summary-text" style="margin-bottom:0.35rem;">
                            <strong>Systems &amp; Tools:</strong> Edge AI / TinyML / TinyOL, ESP32 &amp; Raspberry Pi IoT, Docker, Kubernetes &amp; K3s.
                        </div>
                        <div class="cv-summary-text">
                            <strong>Certifications:</strong> Linux Administration; Docker &amp; Kubernetes; Google Cloud Platform (GCP); Docker for Machine Learning; Real World IoT Project with ESP32.
                        </div>
                    </div>

                    <div class="cv-block">
                        <h2 class="cv-block-heading">Profiles, Languages &amp; Declaration</h2>
                        <div class="cv-summary-text" style="margin-bottom:0.35rem;">
                            <strong>Profiles:</strong> ORCID (0009-0008-1571-4440), Google Scholar (cX0sN8kAAAAJ), Scopus (59714848700), Web of Science (LZI-1933-2025), IEEE Xplore, Vidwan/IRINS (618362), ResearchGate, GitHub (HaranathRakshit / hrcslabs), LinkedIn, Medium (@haranathrakshit).
                        </div>
                        <div class="cv-summary-text" style="margin-bottom:0.55rem;">
                            <strong>Languages:</strong> Bengali, English, Hindi &nbsp;|&nbsp; <strong>Telegram:</strong> t.me/HaranathRakshit
                        </div>
                        <div class="cv-declaration">
                            I declare that the information provided in this curriculum vitae is true and complete to the best of my knowledge.
                        </div>
                    </div>
                </div>

                <div class="cv-doc-footer">
                    <span>Haranath Rakshit · Santiniketan, West Bengal, India</span>
                    <span>Page 2 of 2</span>
                </div>
            </article>
        </div>
    </div>

    <div id="toast" class="toast" role="status" aria-live="polite"></div>`;

        document.body.insertAdjacentHTML('beforeend', shellMarkup);
    };
})();
