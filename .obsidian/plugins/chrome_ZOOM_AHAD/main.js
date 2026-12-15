const { Plugin, Platform } = require('obsidian');

module.exports = class ChromePinchZoom extends Plugin {
    onload() {
        // ডেস্কটপ বা ল্যাপটপের জন্য আগের Electron কোড
        if (Platform.isDesktop) {
            try {
                const { webFrame } = require('electron');
                webFrame.setVisualZoomLevelLimits(1, 5);
            } catch (e) {}
            return;
        }

        // মোবাইলের জন্য টাচ পিঞ্চ-টু-জুম কোড
        this.zoomLevel = 1;
        this.initialDistance = 0;
        this.initialZoom = 1;

        this.onTouchStart = (e) => {
            if (e.touches.length === 2) {
                this.initialDistance = Math.hypot(
                    e.touches[0].pageX - e.touches[1].pageX,
                    e.touches[0].pageY - e.touches[1].pageY
                );
                this.initialZoom = this.zoomLevel;
            }
        };

        this.onTouchMove = (e) => {
            if (e.touches.length === 2 && this.initialDistance > 0) {
                e.preventDefault();
                const currentDistance = Math.hypot(
                    e.touches[0].pageX - e.touches[1].pageX,
                    e.touches[0].pageY - e.touches[1].pageY
                );
                const scale = currentDistance / this.initialDistance;
                this.zoomLevel = Math.min(Math.max(0.6, this.initialZoom * scale), 4);

                const activeContent = document.querySelector('.workspace-leaf.mod-active .view-content');
                if (activeContent) {
                    activeContent.style.zoom = this.zoomLevel;
                }
            }
        };

        this.onTouchEnd = () => {
            this.initialDistance = 0;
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
            el.style.zoom = 1;
        });
    }
};
