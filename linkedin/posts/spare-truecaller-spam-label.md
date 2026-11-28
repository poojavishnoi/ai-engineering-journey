# Spare post: How does a number you never saved show up as "Spam · Loan offer"?

**Status:** spare draft (renumber when used) · **Topic:** everyday AI · **Image:** `images/spare-truecaller-spam-label.png`

---

Copy from the box below (GitHub has a copy button at its top right). Line breaks stay exactly as they are.

```text
Everyday Engineering #NN

How does your phone know a number is spam when you've never saved it?

Yesterday, an unknown number called me. Before I could even pick up, the screen said "Spam · Loan offer · reported by 4,800 people". I had never seen that number in my life. So how did my phone know who it was, and what they wanted, within one ring?

I looked into how caller ID apps like Truecaller do it. It's a mix of crowdsourcing and machine learning.

Here's how it works, in 5 steps:

1. A phonebook made from everyone's phonebook
• Many people who install the app let it read their contacts.
• If 300 people saved a number as "Ravi Plumber", that becomes the name you see.
• Names are voted on. The most common one wins, and odd ones like "Don't pick" or "Mummy" get filtered out.

2. People report spam
• Every time someone marks a number as spam and picks a reason (loan, insurance, fraud), it gets counted.
• Thousands of reports with the same reason turn into the label "Loan offer".

3. Patterns catch new spam numbers before anyone reports them
• A brand-new spam number has zero reports, but its behaviour gives it away.
• It calls hundreds of strangers in an hour, most calls get cut within a few seconds, and almost nobody has it saved.
• A normal person calls the same few people again and again, and many of them have that person saved.
• A model learns these patterns from millions of calls and flags numbers that look like spammers, even with no reports.

4. The answer has to arrive before the second ring
• When your phone rings, the app sends the number to a server and gets the name and label back in a fraction of a second.
• The most reported spam numbers are also stored on your phone, so the warning works even without internet.

5. It keeps correcting itself
• If many people pick up a flagged number and mark it "not spam", the label fades.
• This matters because real people get flagged too, like a delivery agent who calls 40 strangers a day.

The trade-off is hard. If the system is too strict, your doctor's clinic or a delivery agent gets labelled spam and you miss an important call. If it is too relaxed, scam calls get through.

There's a privacy side too. Your name is probably in this phonebook even if you never installed the app, because someone who saved your number did.

So that "Spam" label isn't one company's opinion. It's thousands of strangers pressing "reject", added up.

What's the strangest name a caller ID app has shown for your own number?

#EverydayEngineering #AI #MachineLearning #SystemDesign #LearningInPublic
```

---

## Behind the post (for you, not for posting)
- **Honesty check:** Truecaller has publicly described its crowdsourced phonebook (contact uploads from users), community spam reports with categories, and AI-based spam detection (its "Max" protection, launched in 2023, says it uses AI to block spam numbers that haven't been reported yet). The exact signals and model are not public. Step 3 describes the kind of call-pattern signals spam detection generally uses, not Truecaller's actual feature list. "4,800 people" is an illustrative number.
- **The "your name is in there anyway" point:** this has been the main privacy criticism of Truecaller for years. Anyone can unlist their number on Truecaller's unlisting page. If someone asks, say that.
- **Offline spam list:** Truecaller keeps a regularly updated list of top spam numbers on the device, so identification works without data. The full name lookup needs internet.
- **How the name gets chosen:** if 300 people saved "Ravi Plumber", 20 saved "Ravi", and 1 saved "Don't pick", the common, clean name wins. A user can also set their own profile name, which takes priority. That's why some people show up with their real full name.
- **The AI angle (link to your roadmap):** step 3 is classification, which is supervised learning. The labelled examples are numbers people reported (spam) and numbers lots of people have saved (not spam). Features like "calls per hour", "share of calls under 5 seconds" and "how many people saved it" go in, and a spam probability comes out. Step 5 is the feedback loop that keeps fixing wrong labels.
- **If someone brings up CNAP:** India's TRAI recommended Calling Name Presentation (CNAP), where the telecom operator shows the caller's KYC-registered name, and operators have been rolling it out. That's a different approach: the name comes from SIM registration, not from crowdsourcing. Good to mention in replies, not in the post.
- **Why "within one ring" is hard:** the lookup has to finish in well under a second or the label shows up after you've already picked up. That's why the most common spammers are cached on the phone.
