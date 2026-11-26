/**
 * Main Portfolio Interaction Controller
 * Mounts shared CV Studio/toast shell, initializes image fallbacks,
 * scroll progress/back-to-top, mobile drawer, timeline & publication filters,
 * native <dialog> BibTeX/Certificate previews, and CV Studio controls.
 */
(function () {
    'use strict';

    function initPortfolio() {
        if (typeof window.HRCS_MOUNT_SHELL === 'function') {
            window.HRCS_MOUNT_SHELL();
        }

        const BIBTEX_ENTRIES = window.HRCS_BIBTEX || {};
        const toastEl = document.getElementById('toast');
        let toastTimer = null;

        function showToast(message) {
            if (!toastEl) return;
            toastEl.textContent = message;
            toastEl.classList.add('visible');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {
                toastEl.classList.remove('visible');
            }, 2600);
        }

        function fallbackCopy(text) {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
            } catch (err) {}
            document.body.removeChild(textarea);
        }

        function copyTextToClipboard(text) {
            if (navigator.clipboard && window.isSecureContext) {
                return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
            }
            return Promise.resolve(fallbackCopy(text));
        }

        /* =========================================================
           0. IMAGE ERROR FALLBACKS (NO INLINE HANDLERS)
           ========================================================= */
        const heroPortraitImg = document.querySelector('.portrait-img');
        if (heroPortraitImg) {
            const applyPortraitFallback = () => {
                if (heroPortraitImg.dataset.fallbackApplied) return;
                heroPortraitImg.dataset.fallbackApplied = 'true';
                heroPortraitImg.src = 'https://placehold.co/300x300/F1F5F9/1E3A8A?text=HR';
            };
            heroPortraitImg.addEventListener('error', applyPortraitFallback);
            if (heroPortraitImg.complete && heroPortraitImg.naturalWidth === 0) {
                applyPortraitFallback();
            }
        }

        const cvPhotoImg = document.getElementById('cv-doc-photo');
        if (cvPhotoImg) {
            const hideBrokenCvPhoto = () => {
                cvPhotoImg.style.display = 'none';
            };
            cvPhotoImg.addEventListener('error', hideBrokenCvPhoto);
            if (cvPhotoImg.complete && cvPhotoImg.naturalWidth === 0) {
                hideBrokenCvPhoto();
            }
        }

        /* =========================================================
           1. SCROLL PROGRESS HAIRLINE, HEADER ELEVATION & BACK-TO-TOP
           ========================================================= */
        const siteHeader = document.getElementById('site-header');
        const progressBar = document.getElementById('scroll-progress-bar');
        const backToTopBtn = document.getElementById('back-to-top-btn');

        function handleScroll() {
            const scrollTop = window.scrollY;
            if (siteHeader) {
                siteHeader.classList.toggle('is-scrolled', scrollTop > 12);
            }
            if (progressBar) {
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
                progressBar.style.width = `${pct}%`;
            }
            if (backToTopBtn) {
                backToTopBtn.classList.toggle('visible', scrollTop > 260);
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        if (backToTopBtn) {
            backToTopBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        /* =========================================================
           2. MOBILE NAVIGATION DRAWER
           ========================================================= */
        const mobileToggle = document.getElementById('mobile-menu-toggle');
        const mobileDrawer = document.getElementById('mobile-drawer');

        function closeMobileDrawer(restoreFocus = false) {
            if (!mobileDrawer || !mobileToggle) return;
            const wasOpen = mobileDrawer.classList.contains('open');
            mobileDrawer.classList.remove('open');
            mobileToggle.setAttribute('aria-expanded', 'false');
            if (wasOpen && restoreFocus) {
                mobileToggle.focus();
            }
        }

        if (mobileToggle && mobileDrawer) {
            mobileToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                const isOpen = mobileDrawer.classList.toggle('open');
                mobileToggle.setAttribute('aria-expanded', String(isOpen));
            });

            document.querySelectorAll('.mobile-nav-link').forEach((link) => {
                link.addEventListener('click', () => closeMobileDrawer(false));
            });

            document.addEventListener('click', (e) => {
                if (
                    mobileDrawer.classList.contains('open') &&
                    !mobileDrawer.contains(e.target) &&
                    !mobileToggle.contains(e.target)
                ) {
                    closeMobileDrawer(false);
                }
            });
        }

        /* =========================================================
           3. COPY EMAIL ACTIONS
           ========================================================= */
        const emailAddress = 'haranathrakshit@gmail.com';
        ['copy-email-hero', 'copy-email-contact'].forEach((btnId) => {
            const btn = document.getElementById(btnId);
            if (btn) {
                btn.addEventListener('click', () => {
                    copyTextToClipboard(emailAddress).then(() => {
                        showToast('Copied email: haranathrakshit@gmail.com');
                    });
                });
            }
        });

        /* =========================================================
           4. JOURNEY TIMELINE FILTERING
           ========================================================= */
        const journeyTabs = document.querySelectorAll('[data-journey-filter]');
        const journeyRows = document.querySelectorAll('#journey-list .journey-row');

        journeyTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const filter = tab.getAttribute('data-journey-filter');
                journeyTabs.forEach((t) => {
                    t.classList.remove('active');
                    t.setAttribute('aria-pressed', 'false');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-pressed', 'true');

                journeyRows.forEach((row) => {
                    const category = row.getAttribute('data-category');
                    row.classList.toggle('hidden-item', filter !== 'all' && category !== filter);
                });
            });
        });

        /* =========================================================
           5. SCHOLARLY CONTRIBUTIONS FILTERING
           ========================================================= */
        const pubTabs = document.querySelectorAll('[data-pub-filter]');
        const pubGroups = document.querySelectorAll('[data-pub-group]');

        pubTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const activePubCategory = tab.getAttribute('data-pub-filter');
                pubTabs.forEach((t) => {
                    t.classList.remove('active');
                    t.setAttribute('aria-pressed', 'false');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-pressed', 'true');

                pubGroups.forEach((group) => {
                    const groupType = group.getAttribute('data-pub-group');
                    const matchesCategory = activePubCategory === 'all' || groupType === activePubCategory;
                    group.classList.toggle('hidden-group', !matchesCategory);
                });
            });
        });

        /* =========================================================
           6. BIBTEX & CERTIFICATE NATIVE DIALOG PREVIEWS
           ========================================================= */
        function openNativeDialog(dialogEl) {
            if (!dialogEl) return;
            if (typeof dialogEl.showModal === 'function') {
                dialogEl.showModal();
            } else {
                dialogEl.setAttribute('open', '');
            }
        }

        function enableDialogLightDismiss(dialogEl) {
            if (!dialogEl || 'closedBy' in HTMLDialogElement.prototype) return;
            const isOutsideDialog = (e) => {
                const rect = dialogEl.getBoundingClientRect();
                return (
                    e.clientX < rect.left ||
                    e.clientX > rect.right ||
                    e.clientY < rect.top ||
                    e.clientY > rect.bottom
                );
            };
            let pressedOutside = false;
            dialogEl.addEventListener('pointerdown', (e) => {
                pressedOutside = isOutsideDialog(e);
            });
            dialogEl.addEventListener('pointerup', (e) => {
                if (pressedOutside && isOutsideDialog(e)) {
                    dialogEl.close();
                }
                pressedOutside = false;
            });
        }

        const bibtexModal = document.getElementById('bibtex-modal');
        const bibtexModalCode = document.getElementById('bibtex-modal-code');
        const copyBibtexModalBtn = document.getElementById('copy-bibtex-modal-btn');
        let currentModalBibtex = '';

        enableDialogLightDismiss(bibtexModal);

        document.querySelectorAll('[data-bibtex-key]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-bibtex-key');
                const entry = BIBTEX_ENTRIES[key];
                if (!entry) return;

                copyTextToClipboard(entry).then(() => {
                    const originalText = btn.textContent;
                    btn.textContent = 'Copied ✓';
                    btn.classList.add('copied');
                    showToast('BibTeX citation copied to clipboard');

                    setTimeout(() => {
                        btn.textContent = originalText;
                        btn.classList.remove('copied');
                    }, 2000);
                });
            });
        });

        document.querySelectorAll('[data-view-bibtex]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-view-bibtex');
                const entry = BIBTEX_ENTRIES[key];
                if (!entry || !bibtexModal || !bibtexModalCode) return;

                currentModalBibtex = entry;
                bibtexModalCode.textContent = entry;
                openNativeDialog(bibtexModal);
            });
        });

        if (copyBibtexModalBtn) {
            copyBibtexModalBtn.addEventListener('click', () => {
                if (!currentModalBibtex) return;
                copyTextToClipboard(currentModalBibtex).then(() => {
                    showToast('BibTeX citation copied to clipboard');
                });
            });
        }

        const certModal = document.getElementById('cert-modal');
        const certModalTitle = document.getElementById('cert-modal-title');
        const certModalImg = document.getElementById('cert-modal-img');
        const certModalCaption = document.getElementById('cert-modal-caption');

        enableDialogLightDismiss(certModal);

        if (certModalImg) {
            certModalImg.addEventListener('error', () => {
                if (certModal && certModal.open) {
                    showToast('Certificate preview could not be loaded');
                }
            });
        }

        document.querySelectorAll('[data-cert-src]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const src = btn.getAttribute('data-cert-src');
                const title = btn.getAttribute('data-cert-title') || 'Certificate Preview';
                const meta = btn.getAttribute('data-cert-meta') || '';
                const width = Number(btn.getAttribute('data-cert-w')) || 1400;
                const height = Number(btn.getAttribute('data-cert-h')) || 980;
                if (!src || !certModal || !certModalImg) return;

                if (certModalTitle) certModalTitle.textContent = title;
                if (certModalCaption) certModalCaption.textContent = meta;
                certModalImg.width = width;
                certModalImg.height = height;
                certModalImg.alt = title;
                certModalImg.src = src;
                openNativeDialog(certModal);
            });
        });

        /* =========================================================
           7. EXECUTIVE A4 CV STUDIO MODAL (PREVIEW / PRINT / SHARE)
           ========================================================= */
        const cvModal = document.getElementById('cv-studio-modal');
        const a4Sheets = document.querySelectorAll('[data-cv-sheet]');
        const cvDocPhoto = document.getElementById('cv-doc-photo');
        const cvDocTags = document.getElementById('cv-doc-tags');
        const backgroundRegions = document.querySelectorAll(
            '.skip-link, #site-header, main, .site-footer, .floating-nav-widget'
        );

        const toggleFontBtn = document.getElementById('toggle-cv-font');
        const cvFontLabel = document.getElementById('cv-font-label');
        const togglePhotoBtn = document.getElementById('toggle-cv-photo');
        const cvPhotoLabel = document.getElementById('cv-photo-label');
        const toggleBadgesBtn = document.getElementById('toggle-cv-badges');
        const cvBadgesLabel = document.getElementById('cv-badges-label');
        const shareCvBtn = document.getElementById('share-cv-btn');
        const printCvBtn = document.getElementById('print-cv-btn');
        const closeCvBtn = document.getElementById('close-cv-btn');
        const cvScrollBackdrop = document.getElementById('cv-scroll-backdrop');

        let isLatexFont = true;
        let showPhoto = true;
        let showBadges = true;
        let lastCvInvoker = null;

        function setBackgroundInert(isInert) {
            backgroundRegions.forEach((el) => {
                if (isInert) {
                    el.setAttribute('inert', '');
                } else {
                    el.removeAttribute('inert');
                }
            });
        }

        function openCvStudio(invokerEl) {
            if (!cvModal) return;
            lastCvInvoker = invokerEl || document.activeElement;
            closeMobileDrawer(false);
            cvModal.classList.add('open');
            document.body.classList.add('modal-open');
            setBackgroundInert(true);
            if (cvScrollBackdrop) {
                cvScrollBackdrop.scrollTop = 0;
            }
            if (closeCvBtn) {
                closeCvBtn.focus();
            }
        }

        function closeCvStudio() {
            if (!cvModal) return;
            cvModal.classList.remove('open');
            document.body.classList.remove('modal-open');
            setBackgroundInert(false);
            if (lastCvInvoker && typeof lastCvInvoker.focus === 'function') {
                lastCvInvoker.focus();
            }
            lastCvInvoker = null;
        }

        document.querySelectorAll('[data-open-cv]').forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                openCvStudio(btn);
            });
        });

        if (closeCvBtn) {
            closeCvBtn.addEventListener('click', closeCvStudio);
        }

        if (cvScrollBackdrop) {
            cvScrollBackdrop.addEventListener('click', (e) => {
                if (e.target === cvScrollBackdrop) {
                    closeCvStudio();
                }
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                const focusInDrawer = mobileDrawer && mobileDrawer.contains(document.activeElement);
                closeMobileDrawer(focusInDrawer);
                if (cvModal && cvModal.classList.contains('open')) {
                    closeCvStudio();
                }
            }
        });

        if (toggleFontBtn && a4Sheets.length > 0) {
            toggleFontBtn.addEventListener('click', () => {
                isLatexFont = !isLatexFont;
                a4Sheets.forEach((sheet) => {
                    sheet.classList.toggle('theme-latex', isLatexFont);
                    sheet.classList.toggle('theme-sans', !isLatexFont);
                });
                if (cvFontLabel) {
                    cvFontLabel.textContent = isLatexFont
                        ? 'Font: LaTeX Academic Serif'
                        : 'Font: Modern Faculty Sans';
                }
            });
        }

        if (togglePhotoBtn && cvDocPhoto) {
            togglePhotoBtn.addEventListener('click', () => {
                showPhoto = !showPhoto;
                cvDocPhoto.style.display = showPhoto ? 'block' : 'none';
                if (cvPhotoLabel) {
                    cvPhotoLabel.textContent = showPhoto ? 'Photo: Visible' : 'Photo: Hidden';
                }
                togglePhotoBtn.classList.toggle('active-toggle', showPhoto);
            });
        }

        if (toggleBadgesBtn && cvDocTags) {
            toggleBadgesBtn.addEventListener('click', () => {
                showBadges = !showBadges;
                cvDocTags.style.display = showBadges ? 'flex' : 'none';
                if (cvBadgesLabel) {
                    cvBadgesLabel.textContent = showBadges ? 'Tags: Visible' : 'Tags: Hidden';
                }
                toggleBadgesBtn.classList.toggle('active-toggle', showBadges);
            });
        }

        if (shareCvBtn) {
            shareCvBtn.addEventListener('click', () => {
                const shareSummary = [
                    'Haranath Rakshit — Ph.D. Scholar (Computer Science) & UGC-NET Senior Research Fellow (SRF)',
                    'Department of Computer & System Sciences, Visva-Bharati University, Santiniketan – 731235, West Bengal, India',
                    'ORCID: https://orcid.org/0009-0008-1571-4440 | Scopus: 59714848700 | Vidwan/IRINS: 618362',
                    'Portfolio & CV: https://www.haranathrakshit.com/'
                ].join('\n');

                if (navigator.share) {
                    navigator
                        .share({
                            title: 'Curriculum Vitae — Haranath Rakshit',
                            text: shareSummary,
                            url: 'https://www.haranathrakshit.com/'
                        })
                        .catch(() => {});
                } else {
                    copyTextToClipboard(shareSummary).then(() => {
                        showToast('Formatted CV summary & canonical link copied to clipboard');
                    });
                }
            });
        }

        if (printCvBtn) {
            printCvBtn.addEventListener('click', () => {
                window.print();
            });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPortfolio);
    } else {
        initPortfolio();
    }
})();
