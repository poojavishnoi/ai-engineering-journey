# Post 09: How does Spotify know a song you've never heard is your type?

**Status:** draft (for 2026-11-29) · **Topic:** everyday AI (recommendations, embeddings) · **Image:** `images/09-discover-weekly.png`

---

Copy from the box below (GitHub has a copy button at its top right). Line breaks stay exactly as they are.

```text
Everyday Engineering #9

How does Spotify know a song you've never heard is your type?

Last Monday, my Discover Weekly had a song by an artist I had never heard of. By Wednesday, I had played it 14 times. I hadn't searched for anything like it, and no friend had sent it to me. So how did an app pick a song I didn't know existed, and get it right?

I looked into it. It turns out the app isn't really guessing your taste. It's borrowing the taste of millions of people who listen like you.

Here's how it works, in 5 steps:

1. Every song becomes a set of numbers
• Spotify looks at the billions of playlists people have made.
• If thousands of playlists have the same two songs together, those songs must have something in common, even if they're in different languages.
• Each song gets a list of numbers, and songs that are often played together end up with similar numbers.

2. You become a set of numbers too
• Your list is built from what you play, replay, save and add to playlists.
• What you skip in the first 30 seconds counts too. A quick skip says a lot about what you don't like.

3. It finds songs close to you that you haven't heard
• The system looks for songs whose numbers are close to yours.
• In simple words: "People with taste like yours love this song, and you've never played it."
• Songs you already know are removed, so the whole playlist is new to you.

4. Brand-new songs get a different trick
• A song released yesterday has no plays and isn't in any playlist yet, so step 1 can't place it.
• So a model listens to the audio itself, like tempo, mood and instruments, and places it near songs that sound similar.
• It also reads what blogs and articles write about the artist.

5. Your reaction trains next Monday's list
• Every save, replay and skip goes back into your numbers.
• That's why the playlist slowly gets better the more you use it.

The trade-off is between safe and surprising. If every song is too close to what you already like, the playlist gets boring. If it takes too many risks, you stop trusting it. A good list is mostly safe picks with a few brave ones.

So Discover Weekly isn't reading your mind. It's reading the playlists of millions of people who listen like you.

Has an app ever found you a song you now can't stop playing?

#EverydayEngineering #AI #MachineLearning #Recommendations #LearningInPublic
```

---

## Behind the post (for you, not for posting)
- **Honesty check:** Discover Weekly launched in 2015 and refreshes every Monday with 30 songs. Spotify engineers have publicly described the three ingredients used in steps 1–4: collaborative filtering on listening data and user playlists, natural language processing on text written about music across the web, and audio models (convolutional neural networks on the raw audio; Sander Dieleman's 2014 blog post from his Spotify internship is the famous one). Today's exact system isn't public and has surely changed since then. The "14 times" story is illustrative.
- **"A set of numbers" = an embedding.** This is the same idea as your embeddings lesson (`weeks/week-01/04-embeddings.ts`): chai and coffee were close because they appeared near the same words. Here, two songs are close because they appear in the same playlists. "Close" is measured with the same cosine similarity.
- **Step 1 is collaborative filtering.** It doesn't need to know anything about the music itself, only who listened to what together. Its weakness is the "cold start" problem: a new song or a new user has no data yet. Step 4 exists to solve exactly that.
- **Why skips matter:** most people never "like" a song, but everyone skips. These are called implicit signals (behaviour) as opposed to explicit signals (ratings). Spotify has said the 30-second mark matters, because that's also when a play counts as a stream for royalties.
- **Safe vs. surprising is called exploration vs. exploitation.** Exploitation means giving you more of what's known to work. Exploration means trying something new to learn more about you. The same trade-off shows up in ads, Instagram reels and the YouTube home page.
- **If someone brings up the "filter bubble":** a fair point. Recommendation systems can trap people in a narrow taste. The exploration part is partly there to counter that.
