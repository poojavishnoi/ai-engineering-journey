# Everyday Engineering: post ideas

**Series idea:** everyday things we see but never stop to ask *how* or *why* they work that way.
**Schedule:** every day (write a few ahead on weekends so the series keeps going on busy days). Roughly 1 in 3 posts should be about AI, which builds credibility for the AI-engineer story.

**How each post is built:** a hook question → the naive answer → the real answer (the engineering) → the clever trade-off → a question for readers.

## 🛵 Apps & daily life
- [x] Why is the Rapido/Uber OTP only 4 digits, and what if two riders nearby have the same one? → `posts/01-rapido-otp.md`
- [ ] How does Swiggy/Zomato show "arriving in 12 min", and why does it sometimes jump?
- [ ] Why does UPI ask for your PIN but never your OTP for small payments?
- [ ] How does Google Pay know a payment "is pending" — who decides?
- [x] Why does the Uber/Rapido car on the map sometimes drive through buildings? → `posts/03-map-bike-buildings.md`
- [ ] How does the IRCTC Tatkal system survive 10 AM?
- [x] Why does WhatsApp show 2 grey ticks, then blue? → `posts/02-whatsapp-ticks.md`
- [ ] Why do OTP SMS messages auto-fill on Android but not always on iOS?
- [ ] How does Instagram show a blurred image before the real one loads? (blurhash)
- [ ] How does an OTP SMS fill itself in without the app reading your messages? (SMS Retriever, RN work)
- [ ] Why does "Pay ₹1 to verify" exist on so many apps?
- [x] How does BookMyShow stop two people booking the same seat? → `posts/05-bookmyshow-same-seat.md`
- [x] Why does the cab price almost double when it rains? (surge pricing, hexagon zones) → `posts/08-surge-pricing-rain.md`
- [ ] Why does Spotify start playing instantly, while some videos buffer?
- [ ] Why does "Resend OTP" make you wait 30 seconds? → drafted in `posts/06-resend-otp-timer.md`, renumber when used

## 🤖 Everyday AI
- [ ] Why can't ChatGPT count the r's in "strawberry"? (tokens) → drafted in `posts/06-strawberry-tokens.md`, renumber when used
- [ ] How does Google Photos find every photo of your mom? (embeddings)
- [ ] Why does your phone keyboard guess the next word, and why is it weirdly personal?
- [ ] How does Instagram know which reel to show you next?
- [x] Why does ChatGPT sometimes confidently make things up? → `posts/04-tiny-ai-made-things-up.md`
- [x] How do shopping apps understand "kurthi", "kurtee" and "कुर्ती"? (search, embeddings) → `posts/06-kurti-search.md`
- [x] You talked about it, now you see ads: is your phone listening? (ad systems, embeddings) → `posts/07-is-my-phone-listening.md`
- [ ] How does "Hey Siri" work without your phone listening to everything?
- [ ] Why do AI answers come word by word instead of all at once? (streaming)
- [x] How does Spotify know a song you've never heard is your type? (embeddings, collaborative filtering) → `posts/10-discover-weekly.md`
- [ ] How does "Skip Intro" know exactly where the intro ends? (audio fingerprinting + ML) → drafted in `posts/spare-skip-intro.md`, renumber when used
- [ ] How does a number you never saved show up as "Spam · Loan offer"? (crowdsourcing + spam classifier) → drafted in `posts/spare-truecaller-spam-label.md`, renumber when used
- [ ] Why does Swiggy's "arriving in 12 min" jump to 18? (ETA prediction)
- [ ] How does your bank block a fraud payment in under a second? (fraud scoring)
- [ ] Your keyboard learned your Hinglish but chats never left the phone (federated learning)

## 📱 From my own work (stories that build credibility)
- [ ] Why do payment apps have a "pending" state at all? (state machines)
- [ ] How can an app change its screens without an app-store update? (server-driven UI)
- [ ] Why your alarm app sometimes doesn't ring (Android battery optimisation)
- [ ] Kill switches: how apps turn features off for millions of users in seconds

## 💬 WhatsApp system design
- [x] How does "last seen" stay accurate for 3 billion people? (presence, heartbeats, subscribe-on-view) → `posts/11-whatsapp-last-seen.md`
- [ ] Your phone was off for 3 days. How did every message still arrive, in order? (offline queues)
- [ ] How does "Delete for everyone" work, and why the time limit?
- [ ] How does WhatsApp Web work when your phone is off? (multi-device)
- [ ] Forward a video to 500 people: uploaded 500 times? (upload once, share the key)
- [ ] How does WhatsApp know a message was "Forwarded many times" if it can't read it?
