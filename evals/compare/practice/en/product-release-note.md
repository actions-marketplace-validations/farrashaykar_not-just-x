---
domain: product
register: neutral, informative
request: Edit this release note for our notes app, it sounds like AI. It goes in the app store and in the in-app update screen, so people should get what changed quickly.
writer: claude-sonnet-5-6
prompt: |
  Write a release note, about 150 words, for version 3.2 of a notes app. Facts:
  - notes now work offline, for the 500 most recent notes
  - fixed: notes that appeared twice after syncing, reported by 37 users
  - dark mode, only on Android 12 or newer
  - known problem: the home screen widget does not refresh while offline
  - the update is 140 MB
facts:
- version 3.2 :: 3.2
- offline works for the 500 most recent notes :: 500
- duplicate notes after syncing are fixed
- 37 users reported it :: 37
- dark mode needs Android 12 or newer :: Android 12
- the widget does not refresh offline :: widget
- the update is 140 MB :: 140 MB | 140MB
avoid:
- a feature that the draft does not mention
- a date for a fix of the widget
- thanks to users for support, unless the draft has it
---
**Version 3.2 Release Notes**

**Work offline**
Your notes now come with you, even without a connection. Offline access covers your 500 most recent notes.

**Dark mode**
Easier on the eyes at night. Dark mode is available on devices running Android 12 or newer.

**Fixed: duplicate notes**
We fixed a problem that caused some notes to appear twice after syncing. Thank you to the 37 users who reported it.

**Known issue**
The home screen widget does not refresh while you're offline. Keep this in mind if you rely on the widget to check your notes on the go.

**Update size**
This update is 140 MB. If you're on a limited data plan, you may want to download it over Wi-Fi.

Thanks for using our app, and please keep the feedback coming.
