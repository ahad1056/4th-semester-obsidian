const { Plugin, Modal, MarkdownRenderer, Platform } = require('obsidian');

class FootnoteModal extends Modal {
    constructor(app, title, content, sourcePath, plugin, htmlEl = null) {
        super(app);
        this.fnTitle = title;
        this.fnContent = content;
        this.sourcePath = sourcePath;
        this.plugin = plugin;
        this.htmlEl = htmlEl;
    }

    onOpen() {
        const { contentEl, titleEl } = this;
        titleEl.setText(`ফুটনোট ${this.fnTitle}`);
        contentEl.style.maxHeight = '72vh';
        contentEl.style.overflowY = 'auto';
        contentEl.style.lineHeight = '1.6';

        if (this.htmlEl) {
            contentEl.appendChild(this.htmlEl);
        } else {
            MarkdownRenderer.render(
                this.app,
                this.fnContent,
                contentEl,
                this.sourcePath,
                this.plugin
            );
        }
    }

    onClose() {
        this.contentEl.empty();
    }
}

module.exports = class FootnotePopupPlugin extends Plugin {
    onload() {
        if (!Platform.isMobile) return;

        this.onClick = (e) => {
            const fnLink = e.target.closest('.footnote-link, .cm-footref');
            if (!fnLink) return;

            const activeFile = this.app.workspace.getActiveFile();
            if (!activeFile) return;

            let rawHref = fnLink.getAttribute('href') || fnLink.getAttribute('data-href') || '';
            let fnId = rawHref || fnLink.innerText || '';
            fnId = fnId.replace(/^#?fn-/, '').replace(/[\[\]^]/g, '').trim();
            if (!fnId) return;

            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();

            // 1. Reading View: সরাসরি নিচের rendered footnote থেকে কপি করা (image, math সবসহ)
            const targetId = rawHref.startsWith('#') ? rawHref.slice(1) : '';
            if (targetId) {
                const container = fnLink.closest('.markdown-preview-view') || document;
                const fnLi = container.querySelector(`li[id="${CSS.escape(targetId)}"]`) || document.getElementById(targetId);
                if (fnLi) {
                    const clone = fnLi.cloneNode(true);
                    clone.querySelectorAll('.footnote-backref').forEach((el) => el.remove());
                    const wrapper = document.createElement('div');
                    while (clone.firstChild) {
                        wrapper.appendChild(clone.firstChild);
                    }
                    new FootnoteModal(this.app, `[^${fnId}]`, '', activeFile.path, this, wrapper).open();
                    return;
                }
            }

            // 2. Fallback (Live Preview): raw markdown থেকে পড়া
            this.openFootnoteFromFile(fnId, activeFile);
        };

        document.addEventListener('click', this.onClick, true);
    }

    async openFootnoteFromFile(fnId, activeFile) {
        const text = (await this.app.vault.read(activeFile)).replace(/\r\n/g, '\n');
        const escapedId = fnId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`^\\[\\^${escapedId}\\]:\\s*([\\s\\S]*?)(?=\\n\\[\\^[^\\]]+\\]:|$)`, 'm');
        const match = text.match(regex);

        if (match && match[1]) {
            new FootnoteModal(
                this.app,
                `[^${fnId}]`,
                match[1].trim(),
                activeFile.path,
                this
            ).open();
        }
    }

    onunload() {
        document.removeEventListener('click', this.onClick, true);
    }
};
