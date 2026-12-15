const { Plugin, Platform } = require('obsidian');

module.exports = class ChromePinchZoom extends Plugin {
    onload() {
        if (Platform.isDesktop) {
            try {
                const { webFrame } = require('electron');
                webFrame.setVisualZoomLevelLimits(1, 5);
            } catch (e) {}
            return;
        }

        this.scale = 1;
        this.posX = 0;
        this.posY = 0;
        this.initialDistance = 0;
        this.initialScale = 1;
        this.isPanning = false;
        this.startX = 0;
        this.startY = 0;

        const getTarget = () => document.querySelector('.workspace-leaf.mod-active .view-content');

        const applyTransform = (el) => {
            if (!el) return;
            el.style.transformOrigin = '0 0';
            el.style.transform = `translate(${this.posX}px, ${this.posY}px) scale(${this.scale})`;
        };

        this.onTouchStart = (e) => {
            const el = getTarget();
            if (!el) return;

            if (e.touches.length === 2) {
                this.isPanning = false;
                this.initialDistance = Math.hypot(
                    e.touches[0].pageX - e.touches[1].pageX,
                    e.touches[0].pageY - e.touches[1].pageY
                );
                this.initialScale = this.scale;
            } else if (e.touches.length === 1 && this.scale > 1) {
                this.isPanning = true;
                this.startX = e.touches[0].pageX - this.posX;
                this.startY = e.touches[0].pageY - this.posY;
            }
        };

        this.onTouchMove = (e) => {
            const el = getTarget();
            if (!el) return;

            if (e.touches.length === 2 && this.initialDistance > 0) {
                e.preventDefault();
                const currentDistance = Math.hypot(
                    e.touches[0].pageX - e.touches[1].pageX,
                    e.touches[0].pageY - e.touches[1].pageY
                );
                const ratio = currentDistance / this.initialDistance;
                const newScale = Math.min(Math.max(1, this.initialScale * ratio), 4);

                // Pinch-er majhkhan (center) dhore zoom korar hisheb
                const midX = (e.touches[0].pageX + e.touches[1].pageX) / 2;
                const midY = (e.touches[0].pageY + e.touches[1].pageY) / 2;

                this.posX = midX - (midX - this.posX) * (newScale / this.scale);
                this.posY = midY - (midY - this.posY) * (newScale / this.scale);
                this.scale = newScale;

                if (this.scale === 1) {
                    this.posX = 0;
                    this.posY = 0;
                }
                applyTransform(el);
            } else if (e.touches.length === 1 && this.isPanning && this.scale > 1) {
                e.preventDefault();
                this.posX = e.touches[0].pageX - this.startX;
                this.posY = e.touches[0].pageY - this.startY;
                applyTransform(el);
            }
        };

        this.onTouchEnd = () => {
            this.initialDistance = 0;
            this.isPanning = false;
        };

        document.addEventListener('touchstart', this.onTouchStart, { passive: true });
        document.addEventListener('touchmove', this.onTouchMove, { passive: false });
        document.addEventListener('touchend', this.onTouchEnd, { passive: true });
    }

    onunload() {
        if (Platform.isDesktop) {
            try {
                const { webFrame } = require('electron');
                webFrame.setVisualZoomLevelLimits(1, 1);
            } catch (e) {}
            return;
        }

        document.removeEventListener('touchstart', this.onTouchStart);
        document.removeEventListener('touchmove', this.onTouchMove);
        document.removeEventListener('touchend', this.onTouchEnd);
        document.querySelectorAll('.view-content').forEach((el) => {
            el.style.transform = '';
            el.style.transformOrigin = '';
        });
    }
};
