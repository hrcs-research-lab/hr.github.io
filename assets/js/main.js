/**
 * Main Portfolio Interaction Controller
 * Mounts shared back-to-top/toast UI, initializes image error fallbacks,
 * scroll progress/back-to-top, mobile drawer, timeline & publication filters,
 * and native <dialog> BibTeX & Certificate previews.
 */
(function () {
    'use strict';

    function mountSharedControls() {
        if (!document.getElementById('back-to-top-btn')) {
            document.body.insertAdjacentHTML(
                'beforeend',
                '<aside class="floating-nav-widget no-print" aria-label="Quick navigation">' +
                    '<div class="floating-btn-row">' +
                    '<button type="button" id="back-to-top-btn" class="float-pill-btn back-to-top-btn" aria-label="Back to Top" title="Back to Top">↑</button>' +
                    '</div>' +
                    '</aside>'
            );
        }

        if (!document.getElementById('toast')) {
            document.body.insertAdjacentHTML(
                'beforeend',
                '<div id="toast" class="toast" role="status" aria-live="polite"></div>'
            );
        }
    }

    function initPortfolio() {
        mountSharedControls();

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

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    const focusInDrawer = mobileDrawer.contains(document.activeElement);
                    closeMobileDrawer(focusInDrawer);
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
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPortfolio);
    } else {
        initPortfolio();
    }
})();
