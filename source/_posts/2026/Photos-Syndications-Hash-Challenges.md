---
hasLocale: true
#--------------------------------------------------
slug: Photos-Syndications-Hash-Challenges
title: Photos, Syndications, Hash Challenges
subtitle: A little history about the photos here
date: 2026-12-01 18:58:07
photograph:
  file: 26-07-Potsdam-0167-D50.jpg
  name: St.Nikolai Dome I
  socialmedia: /static/images/social-media/Photos-Syndications-Hash-Challenges.jpg
categories:
  - Misc
tags:
  - Photography
  - Publishing
  - Syndication
related:
  - Mentions-United-3-2-1-go
  - Exploit-the-feedback-potential-with-syndication-links
  - Knowember-2026
bandcamp:
  artist: Sons of Arrakis
  album: Volume I|2739230125
  track: Omniscient Messiah|2403672688
syndication:
  - site: Bubbles
    url: https://bubbles.town/entry/44832060
  - site: Mastodon
    url: https://indieweb.social/@kiko/117716411679857343
---

I think I'm a little bit obsessed with my photos these days and spend almost every free minute on them. For me, there are more aspects to this than you might think at first. Not only have I just finished editing the photos from my summer vacation in Poland, but years ago I started gradually turning this website into a platform to present my photos, and I'm constantly tinkering with new features. The latest addition is [Fotovorschlag](/photos/fotovorschlag), and with this post, I'd like to take a moment to recap how everything has developed with the photos on kiko.io.

<!-- more -->

---

## Photos

It all starts with the photo itself. Whenever I'm travelling, I always carry my Nikon D500 with me, and if I don't have it to hand, I use my smartphone, although the quality of those photos always leaves something to be desired for my taste. Back home, the RAW images end up in a dedicated folder labelled with the date and destination on a large, double-backed-up hard drive, from where I import them into Lightroom and edit them, sometimes for weeks on end, until I'm satisfied. White balance, saturation, contrast, vignetting, a lot using masks, captions and, not to forget, the geocoordinates. Then I rate them using a star system and export the ones rated 3 to 5 stars as JPEGs for further use.

For years, I published my photos exclusively on platforms such as Flickr, 500px and others, turned them into photo albums, or had them printed on canvas to give away as gifts. Then, in 2019, I launched my blog on tech topics and thought to myself: it would be nice to use one of my own photos as the header image. The first and initially only one, called [Sea Wall](/photos/$19-05-Israel-0228/), can still be seen on the [homepage](/). Shortly afterwards, however, every page ended up with its own header image, and I began to include a unique photo with every post as well. When creating a new post, a script randomly grabbed an image file from a pool folder, copied it over and saved the reference to it in the post's Markdown.

As I all too often already had a suitable photo in mind for certain posts, I eventually started to influence the randomisation algorithm and now rarely use it at all. Instead, I created a separate page called [/photos](/photos), which not only lists the images I've already used, but also the photos in the pool, to make it easier to choose a header image for new posts, and those with the special status 'Reserved', which I already know where I want them to be used.

Now, each of my photos contains a lot of information in the form of EXIF and IPTC data, and at some point I thought it would be a shame to leave this unused; besides, having individual photo pages for the images would be nice too. So at some point I wrote a script to add new pool photos, which reads the metadata and saves it in a JSON file alongside the photo for further processing.

The metadata contains the photo's coordinates, and I've added an interactive map based on OpenStreetMap to the individual photo page. Furthermore, Nicolas's [Map of photo locations](https://nicolas-hoizey.photo/map/) inspired me to create something similar: my [/photos/map](https://kiko.io/photos/map), which shows the locations of all the photos on a world map and invites you to browse through them.

---

## Syndication

With every new scandal involving an internet platform in recent years, I've become increasingly drawn to the principles of the [IndieWeb](https://indieweb.org/). Let the money- and power-hungry bosses of these platforms go to hell. My website is my castle … and when it comes to my content, I consistently follow the [POSSE](https://indieweb.org/POSSE) principle (_**P**ublish on your **O**wn **S**ite, **S**yndicate **E**lsewhere_), and that also applies to my photos. Everything I produce is first published online on kiko.io and, if I feel like it, shared elsewhere with a link to the original. Consistently.

I had already published many of the header and pool images somewhere in the past, and I introduced a custom section in the meta files to collect the existing links from the [web syndication](https://en.wikipedia.org/wiki/Web_syndication), even though the necessary link to my photo page was missing there – a link I now always include when publishing new content. Where that wasn't possible, I simply left the platform. Best regards and a heartfelt 'FU' to 500px, amongst others.

The client-side mechanism for retrieving the likes and comments on my text posts – for example, on Mastodon – back to my website via the JavaScript solution [Mentions United](https://github.com/kristofzerbe/Mentions-United) was then extended to my photo pages, and I wrote plugins for [Pixelfed](https://github.com/ kristofzerbe/Mentions-United#provider-pixelfed) and [Vernissage](https://github.com/kristofzerbe/Mentions-United#provider-vernissage). I manually add each new syndication to the list of links in the metadata file, and it then appears on the photo page along with the interactions collected for it.

At some point, however, I found myself faced with the problem of wanting to publish a photo that wasn't necessarily suitable as a header image. So, as well as the 'Photos' section and the pool, I needed a new space for pictures that I could use to create photo pages, but which weren't assigned as assets to a specific post and used there. Where do you keep things you don't need all the time? Obviously, in a [shed](/photos/shed/) …

Three years ago, I started publishing special photo posts under the heading [New Photos](/series/new-photos), in which I showcase pictures from my various travels and other activities, and there are now no fewer than 35 articles of this kind. In addition, I love hanging out in our neighbour's garden with my camera during the summer, as he's a gifted gardener, and I turn these visits into monthly photo features of his beautiful plants under the series [Thomas Garden](/series/thomas-garden).

As of today, I have 344 photos in use as header images, 311 in the pool, 17 in reserve and 821 in the shed. A further 1,413 photos are assigned as asset images to the respective posts. I have carried out 1,796 syndications across all of them, having published some images on up to six different platforms.

---

## Hash Challenges

The last figure is rising steadily, partly because in August 2026 I discovered the #Fotovorschlag Hash Challenge on Mastodon, where a bot posts the topic of the day every morning at 08:00 and calls on users to post a suitable photo. Since I first took part on 10 August 2026, I've only had to give it a miss five times, because I genuinely couldn't find anything to fit the topic, as opposed to the other 108 times. I've now integrated the challenge into my morning routine and aim to keep the number of misses below 10 by the end of the year. It's a bit of a challenge, but doable. To keep track of things, I've set up a dedicated page for it: [/photos/fotovorschlag](https://kiko.io/photos/fotovorschlag/), where all the posts are listed chronologically by date.

---

It's great fun to combine my two passions in this way, even if it does involve quite a bit of 'work' and I'm currently having to find a different hosting provider because IHm about to hit the 1GB limit on GitHub Pages, where kiko.io is currently hosted. But such limits have always meant that I've had to optimise storage management and thus the website itself. Over the last three years, however, my photo posts have become increasingly extensive, so it's now time for me to free up a bit more space, also to bring many more old photos, which are currently just lying around on various hard drives, out into the public.
