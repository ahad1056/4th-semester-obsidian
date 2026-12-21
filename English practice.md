# first lession 
london to edenburg , three people , one hundrade pound , 5 dayes, im in edenburg , he is in london , this is the london to edenburg challange , three people from hi , iam fran, iam 25 , and iam from cambridege, bob, hello , iam bob , i am 20 , and iam from newyork . hello hi , iam fran , nice to meet you , howla , hi iam powla , nice to meet you ,  my name is bob , nice to meet you , hi , hello , iam fran , iam powla , nice to meet you , and you , powla bob fran , nice to meet you and you ? welcome to london at bbc here are your phones , here is your money , 100 pound , ten , twenty , therty , fourty , fifty , sixty , seventy , eighty , ninty , hundrade ,. and here are your maps ,
london to edinburg . you have one hundrade pound , and you have five days . [^1]

[^1]: const { Plugin, Modal, MarkdownRenderer, Platform, Notice } = require('obsidian');
	
	class FootnoteModal extends Modal {
	    constructor(app, title, content, sourcePath, plugin) {
	        super(app);
	        this.fnTitle = title;
	        this.fnContent = content;
	        this.sourcePath = sourcePath;
	        this.plugin = plugin;
	    }
	
	    onOpen() {
	        const { modalEl, contentEl, titleEl } = this;
	
	        // পপআপ বক্সের উচ্চতা ঠিক রাখা এবং টাইটেলকে উপরে স্থির রাখা
	        Object.assign(modalEl.style, {
	            display: 'flex',
	            flexDirection: 'column',
	            maxHeight: '80vh',
	            overflow: 'hidden',
	        });
	
	        titleEl.setText(`ফুটনোট ${this.fnTitle}`);
	        titleEl.style.flexShrink = '0';
	
	        // শুধু ভেতরের লেখার অংশটি আঙুল দিয়ে স্মুথভাবে স্ক্রল করার জন্য
	        Object.assign(contentEl.style, {
	            flex: '1 1 auto',
	            minHeight: '0',
	            overflowY: 'auto',
	            overflowX: 'hidden',
	            webkitOverflowScrolling: 'touch',
	            overscrollBehavior: 'contain',
	            touchAction: 'pan-y',
	            paddingRight: '6px',
	            lineHeight: '1.6',
	        });
	
	        // অন্য কোনো টাচ/জুম প্লাগইন যেন পপআপের স্ক্রল না আটকায়
	        this.stopTouchBubble = (ev) => {
	            if (ev.touches && ev.touches.length === 1) {
	                ev.stopPropagation();
	            }
	        };
	        contentEl.addEventListener('touchstart', this.stopTouchBubble, { passive: true });
	        contentEl.addEventListener('touchmove', this.stopTouchBubble, { passive: true });
	
	        MarkdownRenderer.render(
	            this.app,
	            this.fnContent,
	            contentEl,
	            this.sourcePath,
	            this.plugin
	        );
	    }
	
	    onClose() {
	        if (this.stopTouchBubble) {
	            this.contentEl.removeEventListener('touchstart', this.stopTouchBubble);
	            this.contentEl.removeEventListener('touchmove', this.stopTouchBubble);
	        }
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
	
	            let rawText = (fnLink.innerText || '').replace(/[\[\]^]/g, '').trim();
	            let rawHref = fnLink.getAttribute('href') || fnLink.getAttribute('data-href') || '';
	            let fnId = rawText || rawHref.replace(/^#?fn-/, '').split('-')[0].replace(/[\[\]^]/g, '').trim();
	            if (!fnId) return;
	
	            e.preventDefault();
	            e.stopPropagation();
	            e.stopImmediatePropagation();
	
	            this.openFootnote(fnId, activeFile);
	        };
	
	        document.addEventListener('click', this.onClick, true);
	    }
	
	    async openFootnote(fnId, activeFile) {
	        try {
	            const text = (await this.app.vault.read(activeFile)).replace(/\r\n/g, '\n');
	            const lines = text.split('\n');
	            const targetPrefix = `[^${fnId}]:`;
	            const nextFootnoteRegex = /^\s*\[\^[^\]]+\]:/;
	
	            let startIndex = -1;
	            for (let i = 0; i < lines.length; i++) {
	                if (lines[i].trimStart().startsWith(targetPrefix)) {
	                    startIndex = i;
	                    break;
	                }
	            }
	
	            if (startIndex === -1) {
	                new Notice(`ফুটনোট [^${fnId}] খুঁজে পাওয়া যায়নি।`);
	                return;
	            }
	
	            const collected = [];
	            collected.push(lines[startIndex].trimStart().slice(targetPrefix.length).trim());
	
	            for (let i = startIndex + 1; i < lines.length; i++) {
	                if (nextFootnoteRegex.test(lines[i])) break;
	                collected.push(lines[i].replace(/^(?:\t| {1,4})/, ''));
	            }
	
	            const fullContent = collected.join('\n').trim();
	            new FootnoteModal(
	                this.app,
	                `[^${fnId}]`,
	                fullContent,
	                activeFile.path,
	                this
	            ).open();
	        } catch (err) {
	            new Notice('ফুটনোট খুলতে সমস্যা হয়েছে।');
	        }
	    }
	
	    onunload() {
	        document.removeEventListener('click', this.onClick, true);
	    }
	};
	