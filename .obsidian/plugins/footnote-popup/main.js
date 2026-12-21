const { Plugin, Modal, MarkdownRenderer, Platform } = require('obsidian');

class FootnoteModal extends Modal {
    constructor(app, title, content, sourcePath, plugin) {
        super(app);
        this.fnTitle = title;
        this.fnContent = content;
        this.sourcePath = sourcePath;
        this.plugin = plugin;
    }

    onOpen() {
        const { contentEl, titleEl } = this;
        titleEl.setText(`ফুটনোট ${this.fnTitle}`);
        contentEl.style.maxHeight = '70vh';
        contentEl.style.overflowY = 'auto';
        contentEl.style.lineHeight = '1.6';

        MarkdownRenderer.render(
            this.app,
            this.fnContent,
            contentEl,
            this.sourcePath,
            this.plugin
        );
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

            let fnId = fnLink.getAttribute('data-href') || fnLink.innerText || '';
            fnId = fnId.replace(/^#?fn-/, '').replace(/[\[\]^]/g, '').trim();
            if (!fnId) return;

            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();

            this.openFootnote(fnId, activeFile);
        };

        document.addEventListener('click', this.onClick, true);
    }

    async openFootnote(fnId, activeFile) {
        const text = await this.app.vault.read(activeFile);
        const escapedId = fnId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        // পরবর্তী ফুটনোট (যেমন [^22]:) বা ফাইলের শেষ পর্যন্ত পুরো লেখা নেবে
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
