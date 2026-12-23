import type { BlogPost } from "../blogs";

export const post: BlogPost = {
  "slug": "fafo-learning",
  "title": "Everyone Told You to FAFO. Nobody Told You How to Fuck Around Properly.",
  "subtitle": "Everyone told you to FAFO. Nobody told you how to fuck around properly.",
  "date": "November 24, 2026",
  "dateISO": "2026-11-24",
  "year": "2026",
  "readTime": 8,
  "tags": [
    "learning",
    "programming",
    "software-development"
  ],
  "coverImage": null,
  "coverAlt": "Everyone Told You to FAFO. Nobody Told You How to Fuck Around Properly.",
  "mediumUrl": "https://medium.com/@rahulxcode/everyone-told-you-to-fafo-nobody-told-you-how-to-fuck-around-properly-74763239ee49",
  "headings": [
    {
      "id": "2-5-years-of-breaking-shit-getting-cooked-and-learning-more-from",
      "text": "2.5 years of breaking shit, getting cooked, and learning more from my own mess than from every course combined.",
      "level": 3
    },
    {
      "id": "first-what-fafo-is-not",
      "text": "First, what FAFO is NOT",
      "level": 2
    },
    {
      "id": "part-1-choose-the-fight",
      "text": "Part 1: Choose the Fight",
      "level": 2
    },
    {
      "id": "tip-1-fuck-around-with-a-real-problem-not-a-portfolio-project",
      "text": "Tip 1: Fuck around with a real problem, not a “portfolio project”",
      "level": 3
    },
    {
      "id": "tip-2-break-things-on-purpose-in-a-place-youre-allowed-to-break-",
      "text": "Tip 2: Break things on purpose, in a place you’re allowed to break them",
      "level": 3
    },
    {
      "id": "tip-3-follow-the-error-not-the-tutorial",
      "text": "Tip 3: Follow the error, not the tutorial",
      "level": 3
    },
    {
      "id": "part-2-break-debug-understand",
      "text": "Part 2: Break, Debug, Understand",
      "level": 2
    },
    {
      "id": "tip-4-read-the-source-code-of-the-libraries-you-use",
      "text": "Tip 4: Read the source code of the libraries you use",
      "level": 3
    },
    {
      "id": "tip-5-ship-the-broken-version",
      "text": "Tip 5: Ship the broken version",
      "level": 3
    },
    {
      "id": "tip-6-keep-a-graveyard-and-actually-write-in-it",
      "text": "Tip 6: Keep a graveyard, and actually write in it",
      "level": 3
    },
    {
      "id": "part-3-ship-and-compound",
      "text": "Part 3: Ship and Compound",
      "level": 2
    },
    {
      "id": "tip-7-use-ai-as-a-sparring-partner-not-a-crutch",
      "text": "Tip 7: Use AI as a sparring partner, not a crutch",
      "level": 3
    },
    {
      "id": "tip-8-steal-workflows-from-real-developers",
      "text": "Tip 8: Steal workflows from real developers",
      "level": 3
    },
    {
      "id": "tip-9-timebox-the-chaos",
      "text": "Tip 9: Timebox the chaos",
      "level": 3
    },
    {
      "id": "the-honest-part",
      "text": "The honest part",
      "level": 3
    }
  ],
  "html": "<h3 id=\"2-5-years-of-breaking-shit-getting-cooked-and-learning-more-from\">2.5 years of breaking shit, getting cooked, and learning more from my own mess than from every course combined.</h3><figure><img alt=\"Minimal wireframe illustration of an open laptop on grid paper with floating cube fragments.\" src=\"/blogs/fafo-learning/img-1.png\" /><figcaption>The whole method: open the thing, break it, ship it. No course required.</figcaption></figure><p>Every “how to learn in 2026” post says the same thing.</p><p>“Just fuck around and find out bro.”</p><p><em>Cool. Great advice. Very helpful.</em> Except nobody tells you the actual part, which is HOW to fuck around so that you find something valuable instead of just wasting six months and coming out the other side with 47 half-finished repos and a mild depression.</p><p>I’m a third year CS student, and I’ll be honest with you: the degree is not where I learned to build. The classroom gave me the vocabulary. The mess gave me the skill. No bootcamp, no roadmap, no senior holding my hand. Just me, a laptop, and a habit of breaking things and then having to fix them. Some of it worked. A lot of it was me being dumb at 2am. But I came out of it actually knowing how to build, and that’s the part nobody hands you.</p><p>So this is the guide I wish someone gave me. Not a list of tutorials. Not a roadmap with 900 checkboxes. Just how to actually fuck around and come out the other side with something real.</p><h2 id=\"first-what-fafo-is-not\">First, what FAFO is NOT</h2><p>Let’s kill the misunderstanding early.</p><p>FAFO is not “I opened 12 tabs of docs and read for a week.”<br>FAFO is not “I watched a 10 hour course at 2x speed and copied the code.”<br>FAFO is not “I asked ChatGPT to build me an app and now I don’t know why it works.”</p><p>That’s not fucking around. That’s hiding. You’re protecting yourself from the discomfort of not knowing, and the discomfort is literally where the learning happens.</p><p>Real fucking around looks like this: you have a thing you want to exist, you have no clue how to make it exist, and you start poking at it until it either works or explodes. Then you deal with the explosion. Repeat until you understand.</p><p>The “find out” part only means something if you actually put yourself in a position to get wrecked.</p><h2 id=\"part-1-choose-the-fight\">Part 1: Choose the Fight</h2><h3 id=\"tip-1-fuck-around-with-a-real-problem-not-a-portfolio-project\">Tip 1: Fuck around with a real problem, not a “portfolio project”</h3><p>The fastest way to learn nothing is to build a to-do app for the 14th time.</p><p>Nobody gives a shit about your to-do app, and honestly neither do you. That’s why you abandon it at 60%. There’s no friction, no real stakes, no reason to push through the ugly middle part.</p><p>Pick something that genuinely annoys you. A script that renames your downloaded files because the naming is chaos. A tiny tool that tracks which companies you applied to so you stop forgetting follow-ups. A bot that pulls job listings every evening so you’re not scrolling five sites like a maniac.</p><p>When the problem is yours, you actually want it to work. And want is the whole engine. A project you care about at 2am beats a perfect tutorial project you don’t give a fuck about.</p><h3 id=\"tip-2-break-things-on-purpose-in-a-place-youre-allowed-to-break-\">Tip 2: Break things on purpose, in a place you’re allowed to break them</h3><p>Early on I was terrified of touching anything. One wrong command and my whole setup dies, right?</p><p>So I made a rule. Every new tool gets a sandbox first. A throwaway repo, a Docker container, a scratch folder I can nuke without crying. In there I do the dumbest possible experiments. Delete the database. Corrupt the config. Rip out a dependency and see what screams.</p><p>This is the actual fucking around. You’re building intuition for how the thing fails. And here’s the truth nobody tells beginners: <strong>knowing how something breaks is worth more than knowing how it works.</strong> The second one you can Google. The first one you can only earn.</p><h3 id=\"tip-3-follow-the-error-not-the-tutorial\">Tip 3: Follow the error, not the tutorial</h3><p>When something breaks, most people do this:</p><ol><li>Copy error</li><li>Paste into ChatGPT</li><li>Copy fix</li><li>Move on</li><li>Learn absolutely nothing</li></ol><p>I did this for months and wondered why I felt like I knew nothing even though my apps “worked.”</p><p>The fix is embarrassingly simple. Before you paste the error anywhere, read it. Actually read the whole thing. Then go look at the line it points to. Then ask yourself, out loud if needed, <em>“why the hell is this happening.”</em></p><blockquote>Nine times out of ten you’ll find it yourself, and that ten minutes of being confused is the entire lesson. The AI answer feels good because it’s fast, but <strong>fast answers leave no scar.</strong> And learning is basically scars.</blockquote><p>When you do finally ask for help, ask “why does this happen” instead of “fix this.” One builds a brain. The other builds a dependency.</p><figure><img alt=\"Terminal screenshot showing a Node EADDRINUSE error with call stack on grid background.\" src=\"/blogs/fafo-learning/img-2.png\" /><figcaption><em>The first line told you everything. Read before you paste.</em></figcaption></figure><h2 id=\"part-2-break-debug-understand\">Part 2: Break, Debug, Understand</h2><h3 id=\"tip-4-read-the-source-code-of-the-libraries-you-use\">Tip 4: Read the source code of the libraries you use</h3><p>This one sounds insane until you do it once.</p><p>You use a library, it does something weird, and you have no idea why. Most devs just accept it as magic. The FAFO move is to open the actual source, the real files, and find where that behavior lives.</p><p>The first time I did this I was scared shitless. It was some auth library and the code looked like alien symbols. But I kept scrolling, found the function, traced it, and suddenly I understood what was happening. Not all of it. But enough to stop being scared of it.</p><p>You don’t need to understand everything. You just need to see that it’s code written by a human being, probably tired, probably on a Tuesday. Once you see that, the magic dies and the confidence starts.</p><h3 id=\"tip-5-ship-the-broken-version\">Tip 5: Ship the broken version</h3><p><strong>Perfectionism is just fear wearing a nice outfit.</strong></p><p>I used to refuse to deploy anything until it was “ready.” Result: nothing ever shipped. Then I forced myself to put a genuinely ugly, half-working thing on the internet, and something clicked.</p><p>Real people touched it. Real people broke it in ways I never imagined. Someone typed emoji into a field that expected letters. Someone double-clicked a button and created two records. Someone opened it on a 4 year old phone and the whole layout fell apart.</p><p>Every one of those was a lesson I could never have gotten from a tutorial, because tutorials assume a perfect user and a perfect world. Production doesn’t. Ship the ugly thing. Let reality punch you in the face. It’s the fastest teacher you’ll ever have.</p><h3 id=\"tip-6-keep-a-graveyard-and-actually-write-in-it\">Tip 6: Keep a graveyard, and actually write in it</h3><p>I have a folder called graveyard. It&#39;s full of dead projects, weird experiments, and bugs that took me out for entire days.</p><p>More important than the code is the notes. For every disaster I write three lines: what broke, why it broke, what I’d do differently. Takes two minutes. Saves hours later, because future me has the memory of a goldfish and will absolutely make the same mistake again.</p><p>Nobody does this because it’s boring. Which is exactly why it works. The people who do the boring reflection part are the ones who actually compound.</p><figure><img alt=\"Terminal window listing dead projects in a graveyard folder with post-mortem notes.\" src=\"/blogs/fafo-learning/img-3.png\" /><figcaption><em>The code is the grave. The notes are the lesson.</em></figcaption></figure><h2 id=\"part-3-ship-and-compound\">Part 3: Ship and Compound</h2><h3 id=\"tip-7-use-ai-as-a-sparring-partner-not-a-crutch\">Tip 7: Use AI as a sparring partner, not a crutch</h3><p>AI is the single best FAFO tool we’ve ever had, and also the fastest way to stay a beginner forever. The difference is how you use it.</p><p>Bad use: “build me this feature.” You get code you don’t understand, and the moment it breaks you’re helpless.</p><p>Good use: “here’s what I think is happening and here’s my plan, tear it apart.” Or “explain this function like I’m smart but clueless about this specific concept.” Or “what edge cases am I missing here?”</p><p>You stay the one driving. The AI is the loud friend in the passenger seat who points out the potholes. That’s leverage. Letting it hold the wheel is how you get cooked.</p><p>I use it to speed up the fucking around, not to skip it. Skipping it is the whole mistake.</p><figure><img alt=\"Comparison card between passive code-generation prompt and active architectural sparring prompt.\" src=\"/blogs/fafo-learning/img-4.png\" /><figcaption><em>Same tool, completely different result.</em></figcaption></figure><h3 id=\"tip-8-steal-workflows-from-real-developers\">Tip 8: Steal workflows from real developers</h3><p>The internet is full of people showing off finished work. Way more useful is watching someone actually work, flaws included.</p><p>Find developers who stream or post raw build logs. Read how they structure commits. Look at how they debug, how they name things, how they decide to stop and refactor. You’re not copying their code, you’re copying their instincts.</p><p>This is the part nobody teaches, and it’s the closest thing to a cheat code. Real workflow is invisible until you go looking for it.</p><h3 id=\"tip-9-timebox-the-chaos\">Tip 9: Timebox the chaos</h3><p>Fucking around with no deadline is just vibing, and vibing doesn’t ship.</p><p>I give every experiment a hard stop. Two weeks, one weekend, whatever fits the size. When the clock runs out, I either ship it, kill it, or write down exactly why it died. No infinite <em>“I’ll get back to it.”</em> That phrase is where projects go to be forgotten.</p><p>Chaos is great fuel but a terrible boss. Give it a deadline and it becomes productive.</p><h3 id=\"the-honest-part\">The honest part</h3><p>2.5 years of this did not make me a genius. I still get stuck. I still write dumb bugs. I still Google things I’ve solved before.</p><p>What it did give me is something better than knowledge: <strong>the absence of fear.</strong></p><p>I can open any repo, any docs page, any unfamiliar stack, and not freeze. Because I’ve been lost in the code so many times that being lost stopped feeling like danger and started feeling like the normal first step of figuring it out.</p><p>That’s the real thing FAFO gives you. Not a certificate. Not a portfolio full of clones. Just a nervous system that doesn’t panic when the screen turns red.</p><p>So yeah. Fuck around. But do it on purpose, on your own problems, in a place you’re allowed to break things, and with a deadline breathing down your neck.</p><p><em>Then find out what you’re actually made of.</em></p><p><strong>Go break something this week.</strong></p><p>If this hit, I write about learning, building, and surviving the dev grind. Let’s connect:</p><ul><li>Portfolio: <a href=\"https://rahulxcode.vercel.app/\" target=\"_blank\" rel=\"noopener noreferrer\">rahulxcode.vercel.app</a></li><li>Github: <a href=\"https://github.com/Anos714\" target=\"_blank\" rel=\"noopener noreferrer\">Anos714</a></li><li>Twitter / X: <a href=\"https://x.com/RahulSain714\" target=\"_blank\" rel=\"noopener noreferrer\">@RahulSain714</a></li><li>LinkedIn: <a href=\"https://www.linkedin.com/in/rahulxcode/\" target=\"_blank\" rel=\"noopener noreferrer\">rahulxcode</a></li><li>Medium: <a href=\"https://medium.com/u/291d3a379e73\" target=\"_blank\" rel=\"noopener noreferrer\">Rahul Sain</a></li></ul>"
};
