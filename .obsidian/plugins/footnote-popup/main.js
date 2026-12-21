const { Plugin, MarkdownRenderer, Platform } = require('obsidian');

module.exports = class FootnotePopupPlugin extends Plugin {
    onload() {
        // ল্যাপটপ/ডেস্কটপে এই কোডটি চলবেই না, তাই কোনো সমস্যা হবে না
        if (!Platform.isMobile) return;

        this.popupEl = null;

        this.closePopup = () => {
            if (this.popupEl) {
                this.popupEl.remove();
                this.popupEl = null;
            }
        };

        this.showPopup = async (anchorEl, fnId, content, sourcePath) => {
            this.closePopup();

            const popup = document.createElement('div');
            popup.className = 'mobile-footnote-popover';
            Object.assign(popup.style, {
                position: 'fixed',
                zIndex: '9999',
                maxWidth: 'min(90vw, 340px)',
                maxHeight: '45vh',
                overflowY: 'auto',
                padding: '10px 14px',
                borderRadius: '10px',
                backgroundColor: 'var(--background-primary)',
                border: '1px solid var(--background-modifier-border)',
                boxShadow: '0 6px 24px rgba(0, 0, 0, 0.35)',
                color: 'var(--text-normal)',
                fontSize: '0.92em',
                lineHeight: '1.5',
            });

            const header = document.createElement('div');
            header.textContent = `[^${fnId}]`;
            Object.assign(header.style, {
                fontSize: '0.8em',
                fontWeight: '600',
                color: 'var(--text-muted)',
                marginBottom: '4px',
            });
            popup.appendChild(header);

            const body = document.createElement('div');
            await MarkdownRenderer.render(this.app, content, body, sourcePath, this);
            popup.appendChild(body);

            // পপআপের ভেতরে ট্যাপ করলে যেন বন্ধ না হয়
            popup.addEventListener('click', (ev) => ev.stopPropagation());

            document.body.appendChild(popup);
            this.popupEl = popup;

            // ফুটনোটের ঠিক উপরে বা নিচে স্মার্টভাবে পজিশন সেট করা
            const rect = anchorEl.getBoundingClientRect();
            const popupRect = popup.getBoundingClientRect();
            const margin = 10;

            let left = rect.left + rect.width / 2 - popupRect.width / 2;
            left = Math.max(margin, Math.min(left, window.innerWidth - popupRect.width - margin));

            let top = rect.bottom + 8;
            if (top + popupRect.height > window.innerHeight - margin) {
                top = Math.max(margin, rect.top - popupRect.height - 8);
            }

            popup.style.left = `${left}px`;
            popup.style.top = `${top}px`;
        };

        this.onClick = async (e) => {
            if (this.popupEl && !this.popupEl.contains(e.target)) {
                const insideFn = e.target.closest('.footnote-link, .cm-footref');
                if (!insideFn) {
                    this.closePopup();
                    return;
                }
            }

            const fnLink = e.target.closest('.footnote-link, .cm-footref');
            if (!fnLink) return;

            const activeFile = this.app.workspace.getActiveFile();
            if (!activeFile) return;

            let fnId = fnLink.getAttribute('data-href') || fnLink.innerText || '';
            fnId = fnId.replace(/^#?fn-/, '').replace(/[\[\]^]/g, '').trim();
            if (!fnId) return;

            const text = await this.app.vault.read(activeFile);
            const escapedId = fnId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(`^\\[\\^${escapedId}\\]:\\s*([\\s\\S]*?)(?=\\n\\[\\^|\\n\\n|$)`, 'm');
            const match = text.match(regex);

            if (match && match[1]) {
                e.preventDefault();
                e.stopPropagation();
                await this.showPopup(fnLink, fnId, match[1].trim(), activeFile.path);
            }
        };

        this.onScroll = () => this.closePopup();

        document.addEventListener('click', this.onClick, true);
        window.addEventListener('scroll', this.onScroll, true);
    }

    onunload() {
        if (!Platform.isMobile) return;
        this.closePopup();
        document.removeEventListener('click', this.onClick, true);
        window.removeEventListener('scroll', this.onScroll, true);
    }
};
