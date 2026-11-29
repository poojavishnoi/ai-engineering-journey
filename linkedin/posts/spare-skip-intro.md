# Spare post: How does "Skip Intro" know exactly where the intro ends?

**Status:** spare draft (renumber when used) · **Topic:** everyday AI (audio fingerprinting + ML) · **Image:** `images/spare-skip-intro.png`

---

Copy from the box below (GitHub has a copy button at its top right). Line breaks stay exactly as they are.

```text
Everyday Engineering #NN

How does "Skip Intro" know exactly where the intro ends?

Last night I was binge-watching a series, pressing "Skip Intro" every episode without thinking. Then I noticed something. In one episode the intro started at 0:40, and in the next it started at 2:15, after a short scene. The button still appeared at the right second, and it disappeared exactly when the story started again.

Nobody is sitting and marking this for thousands of episodes on every app. So how does the app know?

Here's how it works, in 5 steps:

1. Sound is turned into a fingerprint
• The app doesn't listen to audio the way we do.
• It cuts the sound into tiny slices, a fraction of a second each, and notes the strongest notes in each slice.
• The result is like a barcode for the sound. It's the same idea Shazam uses to recognise a song.

2. Episodes of the same season are compared
• The intro is the one part that sounds exactly the same in episode 1, episode 2 and episode 3.
• The system lines up the fingerprints of two episodes and looks for a long stretch that matches.
• If episode 1 from 0:40 to 1:35 matches episode 2 from 2:15 to 3:10, that's the intro. It doesn't matter that it starts at a different time.

3. Sound works better than video here
• Comparing audio is far cheaper than comparing every video frame.
• The visuals in an intro can change, like different names in the credits, but the theme song stays the same.

4. The tricky cases need extra rules
• A song that plays twice inside the same show could look like an intro, so the match has to be long and near the start.
• If the intro is different in every episode, there's nothing to match. Then the system looks for other clues, like music with no dialogue or the show's title on screen. If it still isn't sure, it simply shows no button.
• "Previously on…" recaps are different every episode, so they need a different trick: the system checks for scenes that already appeared in earlier episodes.

5. Machines do the bulk, people check the big shows
• When Netflix launched the button in 2017, people tagged the intros by hand.
• Today, most of this is detected automatically, and popular titles still get a human check.

The trade-off is about timing. If the button skips a few seconds too far, you miss the first line of the episode. If it shows up in the wrong place, it breaks a scene. So these systems prefer to show no button at all rather than a wrong one.

So the app doesn't really know what an intro is. It just finds the one minute that never changes.

Which show's intro do you never skip?

#EverydayEngineering #AI #MachineLearning #ProductEngineering #LearningInPublic
```

---

## Behind the post (for you, not for posting)
- **Honesty check:** Netflix launched Skip Intro in 2017. Netflix has said the intro timings were originally tagged manually. How Netflix does it today isn't fully public. Plex and the open-source Jellyfin "Intro Skipper" plugin publicly describe the exact method in steps 1 and 2: compare audio fingerprints (Jellyfin uses Chromaprint) across episodes of the same season. Amazon has written about using machine learning to detect intros, recaps and end credits on Prime Video. So the post describes the well-known general method, not any one company's exact pipeline. The 0:40 and 2:15 timings are illustrative.
- **What "strongest notes" means:** the audio is turned into a spectrogram (which frequencies are loud at each moment). The fingerprint keeps only the peaks, which makes it robust to small volume or quality changes. Shazam's 2003 paper describes this peak-pairing approach.
- **Why a season and not one episode:** you can't find a repeating part from one episode alone. With two or more episodes, the intro is the longest stretch that matches across them. A "cold open" (the scene before the intro) is why the intro rarely starts at 0:00.
- **Recaps:** a recap reuses clips from earlier episodes, so it can be found by matching against previous episodes instead of the same position in the next one.
- **The AI angle (link to your roadmap):** fingerprint matching is classic signal processing, not AI. The ML part is classifying segments (intro, recap, credits, story) and handling the messy cases. It's similar to what you saw with embeddings: turn something (here, sound) into numbers, then measure how similar two pieces are.
- **"Skip Credits" / "Next Episode":** this uses the same idea. Credits roll over a black or still background with scrolling text, which a vision model detects easily, and that's when the "Next Episode" countdown appears.
