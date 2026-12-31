import { appIdentity, appRef } from './app';

const question = (name: string, text: string) => ({
  '@type': 'Question',
  name,
  acceptedAnswer: { '@type': 'Answer', text },
});

export default {
  '@context': 'https://schema.org',
  '@graph': [
    appIdentity,
    {
      '@type': 'Article',
      headline: 'Apps for Ramadan 2027: prayer times, Quran and athkar',
      description:
        'Eleven apps for Ramadan 2027, sorted by what each one is for. Fasting and prayer times, the Quran, and athkar, with the price, ads and source code of each, read on its own store page on 30 December 2026. Written by Nedaa, which is on the list.',
      about: [
        { '@type': 'Thing', name: 'Ramadan' },
        { '@type': 'Thing', name: 'Islamic apps' },
      ],
      mentions: appRef,
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        question(
          'Which apps show suhoor and iftar times?',
          "A fast runs from Fajr to Maghrib, so every prayer-times app on this list gives you both ends of it. Four do more for the month. Athan's Google Play page lists a Ramadan 2027 timetable with suhoor and iftar times. Mawaqit shows Imsak and iftar times in Ramadan and can alert you for suhoor and iftar. Nedaa lists Imsak with the day's times and has a suhoor and iftar widget for the home screen. Sadiq's store pages list suhoor and iftar times.",
        ),
        question(
          'Which apps keep track of your fasts?',
          'Three of them. Muslim Pro has a "Prayer & Fasting Tracker" where you log your fasting days. Nedaa\'s Qada tracker counts the fasts you owe and reminds you to make them up. Pillars has a fasting tracker where you log each missed fast with its reason, then tick it off when you make it up.',
        ),
        question(
          'Which Ramadan apps are free with no ads?',
          'Six of the eleven are free in every store that carries them, list no in-app purchases, and carry no "Contains ads" label on Google Play: Al-Azan, Hisn Elmoslem, Mawaqit, Nedaa, the Quran.com apps and Sadiq.',
        ),
        question(
          'Which of these apps are open source?',
          "Four publish the code of the app itself: Al-Azan under AGPL-3.0, Hisn Elmoslem under GPL-3.0, Nedaa under GPL-3.0, and the Quran.com apps, with Quran for Android under GPL-3.0 and the engine of the iPhone app under Apache-2.0.",
        ),
        question(
          'Which app is for the Quran in Ramadan?',
          'The Quran.com apps are for reading. Tarteel is for memorising: you recite with the verses hidden, and the app listens and flags your mistakes. Nedaa has a Quran reader next to its prayer times. Athan, Mawaqit, Muslim Pro and Sadiq include the Quran too.',
        ),
        question(
          'Which app has athkar?',
          'Hisn Elmoslem has the whole book, with an index you can search and a counter. Nedaa has athkar for the morning, the evening and other occasions, drawn from Hisn al-Muslim. The store pages of Athan, Mawaqit and Muslim Pro name athkar or duas as well.',
        ),
        question(
          'Which of these apps work on iPhone, Android and Huawei?',
          'Nine are on both the App Store and Google Play: Athan, Mawaqit, Muslim Pro, Nedaa, Pillars, the Quran.com apps, Sadiq, Salatuk and Tarteel. We found Al-Azan and Hisn Elmoslem on Google Play and F-Droid only. Nedaa is on Huawei AppGallery as well. We did not check AppGallery for the other ten.',
        ),
      ],
    },
  ],
};
