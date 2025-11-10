import { defineContentScript } from 'wxt/utils/define-content-script';

export default defineContentScript({
	matches: ['<all_urls>'],
	main() {
		if (typeof window !== 'undefined') {
			console.log('WXT content script loaded on', window.location.href);
		}
	},
});
