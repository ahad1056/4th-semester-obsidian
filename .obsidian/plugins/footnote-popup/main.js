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
        contentEl.style.maxHeight = '60vh';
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

        this.onClick = async (e) => {
            const target = e.target;
            // Reading view (.footnote-link) অথবা Live Preview (.cm-footref) চেক করা
            const fnLink = target.closest('.footnote-link, .cm-footref');
            if (!fnLink) return;

            const activeFile = this.app.workspace.getActiveFile();
            if (!activeFile) return;

            // ফুটনোটের নাম/নম্বর বের করা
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
                new FootnoteModal(
                    this.app,
                    `[^${fnId}]`,
                    match[1].trim(),
                    activeFile.path,
                    this
                ).open();
            }
        };

        document.addEventListener('click', this.onClick, true);
    }

    onunload() {
        document.removeEventListener('click', this.onClick, true);
    }
};
