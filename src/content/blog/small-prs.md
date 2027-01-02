---
title: Would you rather review one 20,000-line PR or 40 small ones?
description: Why I find small PRs much more manageable, for both humans and agents, and worth the effort.
date: 2027-01-01
---

If you work in software, it's probably been a while since you wrote most of your code by hand, unless you work on something sensitive or confidential. AI agents write it now, and they write a lot of it.

You've probably seen the result: pull requests with 10,000 or 20,000 lines of changes. Maybe you're okay reviewing those. Most people I've seen find it hard. If you do take one on, expect a lot of back and forth.

Honestly, I think people usually just accept them. Bugs get missed, and nobody really knows what went in.

Now imagine many teams working this way. It quickly gets out of hand, and not only for humans. Whatever gets merged becomes the pattern the next agent copies, including the mistakes.

Some people are against small PRs, but I find them much more manageable, for both humans and agents. Split those 20,000 lines into 40 PRs and each one is about 500 lines. You can read that properly, and if something is wrong, you can revert just that part.

Yes, that can mean tens of PRs each day. I believe it's worth the effort.

So which is more productive? I know my answer. What's yours?
