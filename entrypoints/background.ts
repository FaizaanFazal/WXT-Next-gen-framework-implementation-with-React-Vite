import { defineBackground } from 'wxt/utils/define-background';

export default defineBackground(() => {
  chrome.runtime.onInstalled.addListener(() => {
    console.log('WXT background installed (root entrypoint)');
  });
});
