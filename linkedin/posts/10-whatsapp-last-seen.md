# Post 10: How does WhatsApp "last seen" stay accurate for 3 billion people?

**Status:** draft (for 2026-11-30) · **Topic:** system design · **Image:** `images/10-whatsapp-last-seen.png`

---

Copy from the box below (GitHub has a copy button at its top right). Line breaks stay exactly as they are.

```text
Everyday Engineering #10

How does WhatsApp "last seen" stay accurate for 3 billion people?

Last night a friend messaged me, "You were online at 2 am?" I wasn't. I had closed WhatsApp at 1:50 and gone to sleep. That got me thinking. More than 3 billion people use WhatsApp, and every one of them opens and closes the app many times a day. How does it keep track of all that, and why is it sometimes a little wrong?

Here's how it works, in 5 steps:

1. Your phone keeps a line open
• While WhatsApp is open, your phone holds a constant connection to WhatsApp's servers.
• This is the same connection that makes messages arrive instantly.
• So the server knows a simple thing: if your line is open, you're online.

2. Closing the app saves one number
• When you leave the app, your phone tells the server you're going away.
• The server notes the time. That's your "last seen".
• It's just one small number per person, kept in fast memory, not in a big database.

3. Sometimes the goodbye never arrives
• You walk into a lift and lose network, or your phone's battery dies. The server never hears "I'm leaving".
• So your phone also sends a small "I'm still here" signal every so often.
• When these signals stop, the server waits a little, then marks you offline.
• That short wait is why someone can still show "online" for a bit after they've actually gone.

4. Nobody is told unless they're looking
• The simple design would be to tell all your contacts every time you come online or go offline.
• With 3 billion people, hundreds of contacts each, and dozens of app opens a day, that's far too many updates to send.
• So WhatsApp waits until someone opens your chat. Only then does their phone ask, "Tell me about this person."
• Updates flow only while that chat is open. When they close it, the updates stop.

5. Every answer goes through a privacy check
• Before sharing your status, the server checks your setting: everyone, only your contacts, or nobody.
• It works both ways. If you hide your last seen, you can't see other people's either.

The trade-off is accuracy vs. battery. If your phone sent "I'm still here" every second, your status would be perfect, but your battery and data would drain fast. So WhatsApp sends it less often and accepts that "online" is sometimes a few moments behind.

So "last seen today at 11:42 pm" is just one small number, sent only to the person who happens to be looking at that moment.

Do you keep your last seen on, or off?

#EverydayEngineering #SystemDesign #WhatsApp #BackendEngineering #LearningInPublic
```

---

## Behind the post (for you, not for posting)
- **Honesty check:** WhatsApp has said publicly that it runs on Erlang and a modified version of the XMPP chat protocol (originally based on ejabberd), with each server holding millions of open connections (Rick Reed's talks, 2012 and 2014). Meta said WhatsApp passed 3 billion monthly users in 2025. The exact presence design isn't officially documented. Step 4 (subscribe when you open a chat) is how open-source WhatsApp Web clients built by reverse-engineering the protocol work. For example, the Baileys library has a `presenceSubscribe()` call that you make for one contact to get their online status. The "2 am" story is illustrative.
- **The core system-design idea (step 4) is "pull, not push" or "fan-out on read".** Pushing every status change to every contact is called fan-out on write. With presence, most of those updates would never be looked at, so it's pure waste. It's cheaper to send updates only to people actively watching. Compare this with messages, where you *must* push every one.
- **Why the heartbeat matters (step 3):** a TCP connection can die silently (lift, tunnel, airplane mode). Neither side finds out until it tries to send something. So clients send small keep-alive pings, and the server treats missing pings as "gone". The exact interval isn't public. Mobile apps usually use tens of seconds to a few minutes, to save battery.
- **"Fast memory, not a big database":** presence changes constantly and is fine to lose (if a server restarts, people just reconnect and become "online" again). So it's typically kept in an in-memory store, not written to permanent storage like messages are. This is the general pattern. WhatsApp's exact storage isn't public.
- **"Online" vs. "last seen":** "online" means the app is in the foreground with an open connection. If WhatsApp is only running in the background (for example, to receive a message), you usually don't show as online.
- **The privacy rule in step 5 (if you hide yours, you can't see others')** is in WhatsApp's own help centre. The "Who can see when I'm online" setting was added in 2022.
- **Link to your work:** the same idea applies to any "who's online" or live-status feature you might build in React Native: keep one socket open, send heartbeats, and only subscribe to the users currently on screen.
