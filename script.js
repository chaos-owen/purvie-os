// --- Elements ---
const bootScreen = document.getElementById('boot-screen');
const bootStatus = document.getElementById('boot-status');
const lockScreen = document.getElementById('lock-screen');
const appLayer = document.getElementById('app-layer');
const unlockBtn = document.getElementById('unlock-btn');
const backBtn = document.getElementById('back-btn');
const appTitle = document.getElementById('app-title');
const appContent = document.getElementById('app-content');

// BACKGROUND AUDIO (Lofi)
const bgMusic = document.getElementById('bg-music');
if (bgMusic) { 
  bgMusic.volume = 0.4; 
  bgMusic.load(); 
}

// LOFI WIDGET LOGIC
const lofiWidget = document.getElementById('lofi-widget');
const lofiText = document.getElementById('lofi-text');

function updateLofiWidget() {
  if(!lofiWidget || !bgMusic) return;
  if(bgMusic.paused) {
    lofiText.innerText = "Lofi: Paused";
    lofiWidget.classList.add('paused');
  } else {
    lofiText.innerText = "Lofi: Playing";
    lofiWidget.classList.remove('paused');
  }
}

if(lofiWidget && bgMusic) {
  lofiWidget.addEventListener('click', () => {
    if(bgMusic.paused) {
      bgMusic.play().then(updateLofiWidget).catch(e => console.log(e));
    } else {
      bgMusic.pause();
      updateLofiWidget();
    }
  });
}

// --- 1. Emotional Boot Sequence & Quotes ---
function updateGreeting() {
  const hour = new Date().getHours();
  let greeting = "";
  if (hour >= 5 && hour < 12) {
    greeting = "Good morning, beautiful. ☀️";
  } else if (hour >= 12 && hour < 18) {
    greeting = "Good afternoon, my love. 🌷";
  } else if (hour >= 18 && hour < 22) {
    greeting = "Good evening, gorgeous. ✨";
  } else {
    greeting = "Good night, princess. 🌙";
  }
  const quoteEl = document.getElementById('lock-quote');
  if (quoteEl) quoteEl.innerText = greeting;
}
updateGreeting();

const lockQuoteEl = document.getElementById('lock-quote');
if(lockQuoteEl) {
  lockQuoteEl.style.opacity = '0';
  lockQuoteEl.style.transition = 'opacity 1.5s ease';
}

const bootSteps = [
  { text: "loading memories........", time: 2000 },
  { text: "loading smile.........", time: 4000 },
  { text: "loading love.........", time: 6000 },
  { text: "welcome home,<br>purvie.", time: 8000 }
];

bootSteps.forEach(step => {
  setTimeout(() => {
    bootStatus.style.opacity = 0;
    setTimeout(() => {
      bootStatus.innerHTML = step.text;
      bootStatus.style.opacity = 1;
    }, 400);
  }, step.time);
});

setTimeout(() => {
  bootScreen.style.opacity = '0';
  setTimeout(() => {
    bootScreen.remove();
    if(lockQuoteEl) lockQuoteEl.style.opacity = '1';
  }, 800);
}, 10500); 

// --- INITIALIZE BADGES ---
setTimeout(() => {
  const mailIcon = document.querySelector('.app-icon[data-app="mail"]');
  const iconGraphic = mailIcon ? mailIcon.querySelector('.icon-graphic') : null;
  if (iconGraphic && !iconGraphic.querySelector('.app-badge')) {
    const badge = document.createElement('div');
    badge.className = 'app-badge';
    badge.innerText = '10';
    iconGraphic.appendChild(badge);
  }
}, 100);

// --- 2. Clock Logic ---
function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12; 
  minutes = minutes < 10 ? '0' + minutes : minutes;
  
  const clockEl = document.getElementById('clock');
  if (clockEl) {
    clockEl.innerHTML = `${hours}:${minutes} <span style="font-size: 24px; font-weight: 400; opacity: 0.8;">${ampm}</span>`;
  }
  
  const options = { weekday: 'long', month: 'long', day: 'numeric' };
  const dateEl = document.getElementById('date');
  if (dateEl) dateEl.innerText = now.toLocaleDateString('en-US', options);
}
setInterval(updateClock, 1000);
updateClock();

// --- 4. Unlock Logic ---
unlockBtn.addEventListener('click', () => {
  lockScreen.style.transform = 'translateY(-100%)';
  lockScreen.style.opacity = '0';
  lockScreen.style.pointerEvents = 'none';
  
  if(bgMusic) { 
    bgMusic.play().then(updateLofiWidget).catch(e => {
      console.log("Autoplay blocked. User can start it with the widget.", e);
      updateLofiWidget();
    }); 
  }
  
  setTimeout(() => { sendNotification("Purvie OS", "Welcome back, my love 🌷"); }, 800);
});

// --- GLOBAL MAIL ARRAY (10 EMAILS) ---
const mailDatabase = [
  { from: "vansh", to: "inhubgry2@gmail.com", date: "11th july 2025", subject: "met someone weird but fun...", body: "soo i met this girl who is super weird but surprisingly fun and its nice being around her although i imagined her to be dating this random ches guy crazy stuff but it is what it is happen so this girl almost ghosted me btw but had to reply cuz aarav somehow ended up inviting me to the party , all of it seems so funny and random bro idk whats going on with my life anymore seems something out of some tv show and yes ig ill end up loving this girl by the end of it \n\nyour princess,\nvansh", unread: true },
  { from: "vansh", to: "inhubgry2@gmail.com", date: "28th july 2025", subject: "the first 'i love you'...", body: "it was her birthday random honestly i fell asleep before i could wish her and ig i ended up wishing her like at 1;44am i randomly called her cuz idk i wanted to wish her right at the moment so i just called her , seems funny right like i know her for less than 2 weeks and we already exchanged numbers thats some crazy stuff and it was also the first day when i said i love you to her randomly out of nowhere when she asked me to stay a while more to play with her and it would be her birthday gift . thats probably one of the best thing ive ever heard \n\nyour princess \nvansh", unread: true },
  { from: "vansh", to: "inhubgry2@gmail.com", date: "2nd aug 2025", subject: "drunk calling you...", body: "who knew id end up drunk calling a person ive known for less than a month and I somehow end up doing it well I don't even have a single memory of what happened that day and yes that's natural but I do remember not even falling asleep and hopping on the game to play with you and stay on call with you for funsies and it was nice it was fun and the random memories we built along the way during this whole team is probably the best year ive had of my life with you and I loved being with you and spending time with you every single day \n\nyour princess,\nvansh", unread: true },
  { from: "vansh", to: "inhubgry2@gmail.com", date: "18th aug 2025", subject: "going to hostel...", body: "i was going out for my hostels somewhere i didn't wanna go but had to cuz of my parents and yes its alright but it was also the day when everything actually started me being scared to lose you just because i was at hostel and 1 year a lot and a person can easily lose feelings for the other one in that mean time and yes i finally told you i love you and want to get together with you even if i made that decision in a hurry no preparation it was random but i was sure i want you so yes \n\nyour princess,\nvansh", unread: true },
  { from: "vansh", to: "inhubgry2@gmail.com", date: "12th oct 2025", subject: "6:36...", body: "6:36 the day finally came when we both started dating each other even if we knew how different we both were something which i hope was similar better both of us was how much we love each other and yes that was enough to over come the differences well not soon enough but i always hope that we slowly do cuz i wanna get married to you and spend my life together with you i love you a lot like crazy i didn't say i love you in the above emails cuz yes ill be saying it a lot like every single day and i want this one to be a bit different and not always just me spamming that i love you.\n\nyour princess,\nvansh", unread: true },
  { from: "vansh", to: "inhubgry2@gmail.com", date: "movie nights", subject: "movie nights <3", body: "welp movie night even if online i love having movie nights with you its so fun and yes when we talk all night its the best thing and also get cozy and tell each other that we love each other and watching a lot of stuff like we were liars and 50 shades of grey and also 365 days and when life gives you tangerine and there a lot of stuff we started watching but never finished and i wish we do hehe i love watching stuff with you and getting cozy and also watching some freaky stuff and getting freaky even if its reading manhwa and a lot of it all of it is just the best things ever i love it all \n\nyour princess,\nvansh", unread: true },
  { from: "vansh", to: "inhubgry2@gmail.com", date: "30th oct 2025", subject: "our first Halloween", body: "our first Halloween together also it wasn't the best memory because of all the arguments and you not wanting to spend it with me its also something i enjoyed when we watched that movie with a random brest feeding monster it was some crazy shit and we laughed and had fun and i came home especially for Halloween tehe \n\nyour princess,\nvansh", unread: true },
  { from: "vansh", to: "inhubgry2@gmail.com", date: "Christmas", subject: "christmas movies & hot cocoa", body: "Christmas well we were barely able to watch to watch all the Christmas themed movies and i really hope we watch a lot of them this Christmas and it would be fun with you maybe ill also buy you hot chocolates and some snack and we can enjoy and feast upon them like a lot cuz i wanna do all of it with you i wanna add upto your happiness and not always be a burden to you my love i love you like crazy baby i love you a lot and its always gonna be the best part of mine and spending all your fav festivals with you obv i know Christmas is your fav and Halloween being your 2nd fav hehe. i love you i love you a lot purvie \n\nyour princess, \nvansh", unread: true },
  { from: "vansh", to: "inhubgry2@gmail.com", date: "1st jan 2026", subject: "matching necklaces", body: "1st jan well i really wanted to get the matching necklace i still do and its gonna be aug in a few days and i was really sad we couldn't get it and well yes i still do i still want to match the initial necklace with you and idk matching is something i always dreamed of something i always wanna do with you purvie so i hope we both can do it someday and your gold fish brain atleast remembers something 😡 . i love you hehe\n\nyour princess, \nvansh", unread: true },
  { from: "vansh", to: "inhubgry2@gmail.com", date: "always you", subject: "what love means", body: "love a word which kinda didnt mean much to me but the meaning of the word itself changed as soon as i met you somewhere between feeling so hopeless through our the entire relation to us being everything for each other. scared and yes maybe i have a lot of issues but i still was willing to get over all og it because at the end of the day i only want you and its okay however long it takes i am willing to go though it all to have you because losing you is losing a part of me itself like my arm and i wont be the person i was before because me being happy and talking a lot is just because of you. i could never thank you more and be so happy and grateful for you being in my life purvie i really am very very grateful for it all i love you purvie my princess my everything i love you a lot \n\nyour princess, \nvansh", unread: true }
];

// --- 5. App Opening Logic ---
document.querySelectorAll('.app-icon').forEach(icon => {
  icon.addEventListener('click', () => {
    
    if (icon.classList.contains('locked') && icon.getAttribute('data-app') !== 'secret') {
      sendNotification("System 🔒", "Unlock this app by exploring her world first!");
      return; 
    }

    if(bgMusic && !bgMusic.paused) {
      bgMusic.pause();
      updateLofiWidget();
    }

    const appType = icon.getAttribute('data-app');
    const title = icon.getAttribute('data-title');
    if (appTitle) { appTitle.innerText = title; }
    
    // --- DYNAMIC HEADER THEME ENGINE ---
    const appHeader = document.querySelector('.app-header');
    const appTitleEl = document.getElementById('app-title');
    const backBtnEl = document.getElementById('back-btn');

    if (appHeader) {
      if (appType === 'music' || appType === 'secret' || appType === 'birthday') {
          appHeader.style.background = 'rgba(10, 10, 10, 0.95)';
          appHeader.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
          appTitleEl.style.color = '#ffffff';
          backBtnEl.style.color = '#ffb3c1';
      } else if (appType === 'gallery' || appType === 'mail' || appType === 'calendar' || appType === 'calculator') {
          appHeader.style.background = 'rgba(255, 255, 255, 0.6)';
          appHeader.style.borderBottom = '1px solid rgba(255, 255, 255, 0.4)';
          appTitleEl.style.color = '#5B445A';
          backBtnEl.style.color = '#ff758f';
      } else {
          appHeader.style.background = 'rgba(255, 255, 255, 0.85)';
          appHeader.style.borderBottom = '1px solid rgba(255, 255, 255, 0.8)';
          appTitleEl.style.color = '#000000';
          backBtnEl.style.color = '#ff758f';
      }
    }

    switch(appType) {
      // --- ROYAL LETTERS APP ---
      case 'letters': 
        appContent.innerHTML = `
          <div id="letters-home-view" class="letters-container">
            <h3 style="font-size: 34px; color: var(--text-primary); margin-bottom: 5px;">For My Princess 💌</h3>
            <p style="font-size: 16px; color: #888; margin-bottom: 10px;">3 handwritten letters for you...</p>
            
            <div class="envelope-wrapper" data-letter="1">
              <div class="envelope">
                <div class="envelope-flap"></div>
                <div class="envelope-seal">💖</div>
                <div class="envelope-label">28th July (Part 1)</div>
              </div>
            </div>
            
            <div class="envelope-wrapper" data-letter="2">
              <div class="envelope" style="background: linear-gradient(135deg, #ffccd5, #ffb3c1);">
                <div class="envelope-flap"></div>
                <div class="envelope-seal" style="background: #ff758f; border-color: #ff4d6d;">🌸</div>
                <div class="envelope-label" style="opacity:0.9; color: #fff;">How We Met</div>
              </div>
            </div>
            
            <div class="envelope-wrapper" data-letter="3">
              <div class="envelope" style="background: linear-gradient(135deg, #fbe3e8, #ffccd5);">
                <div class="envelope-flap"></div>
                <div class="envelope-seal" style="background: #ff99ac; border-color: #ff758f;">🎀</div>
                <div class="envelope-label" style="opacity:0.9; color: #fff;">28 Languages</div>
              </div>
            </div>
          </div>

          <div id="letter-reader-view" class="letter-reader">
            <div class="letter-top-bar">
              <button class="letter-back-btn" id="letter-back-btn">❮ Back to Envelopes</button>
            </div>
            <div class="letter-paper-wrapper">
              <div class="letter-paper">
                <div class="letter-content" id="letter-text-content"></div>
              </div>
            </div>
          </div>
        `;
        
        setTimeout(() => {
          const lHome = document.getElementById('letters-home-view');
          const lReader = document.getElementById('letter-reader-view');
          const lBack = document.getElementById('letter-back-btn');
          const lText = document.getElementById('letter-text-content');
          
          const letter1Text = `cant wait anymore to show you what I build for your birthday even if its not good enough or its like ugly and yes I still wanted to make this for you an proper operating system for you and I gave my all to make this even if its not good enough or some parts are ugly and incomplete but yes I gave it my all because I will always give my all when it comes to giving efforts for you \n\nI wont leave even one spot and give my everything every single time because my puvie deserves it all. it has been more than a year since we met and yes every single day I kept on falling more and more and more and more and more in love with you I wanna meet you do everything with you hold your hands kiss you I really wish I was born in banglore that we could do all of it . even if im not there for your birthday I still wanted to make it very special for you because this day is very special and means a lot to me . Even tho at the starting of our relationship everything was rough I still woke up every single day with the same thought to text you reply to all of your reels wish you good morning tell you that I love you and all of it . there came a point where you asked me would I be the same would I love you the same and even more and I would never change I did promise you that and yes purvie\n\ni love you still the same and even more \n\nand its never gonna change because i dedicated my life being together with you. I love you you i wanna be with you forever clinge to you and be by your side i love you like crazy purvie.\n\ni might be like a allot but i still do know none of it is enough to put my actual feelings into would because yes im just like that but ive been waiting for your birthday for sooooooooooooooooooooooooooooooooooooooooooo longgggggggggggggggggggggggggggggg man this day is making me so excited so now finally \n\nHAPPPPPPPPPPPPPPPPPPPYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY BIRTHDAYYYYYYYYYYYYYYYYYYYYYYYYYYYYY MYYYYYYYYYYYYYYYYYYYYYYY LOVEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE MY BABY BOO MY PUVIE POO MY WALLY BEAR MY EVERYTHING MY PRINCESS I LOVE YOUUUUUUUUUUU SOOOOOOOOOOOOOOOO MUCHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH \n\nsomething funny i know is all the pics here or some of the songs idk i will accidently not accidently but its so hard for me to keep secrets i would end up showing you them because man idk why i love it so much when you have a reaction and you love something that i do and i seek your validation and become such a pic me uwu kitten but yes thats me for you jsut for u and tehe i love you so much . 11th July then 28th July then 2nd aug then 18th aug then 12of oct then 30th of oct 25th of dec and there are so many important dates ive marked all of them in the calander ive made for u and i really hope u use this os in your day to day life well the opening animation and every might make it like super annoying for you to use it like daily but purvie ykw\n\nive never loved a person as much as you like imagine meeting a person yesterday and finding out he lives in banglore so the first thing i do is check the distance from your house to his house cuz idk i always have the thought of being there and always meeting you and yes thats my first thought i always wanna meet you and idk i just love you so much like there are so many promise we made and also our bucket list which consist of a lot \n\nlike biting your lips \nbeing on top of you\nyou wear and try like 1000 dresses and walk up the red carpet and i clap and cheer and bark because yes you jsut look so pretty and amazing and i love you so much sheesh sometimes i wonder how did i end u bagging such a baddie like you like you are literally a diva man i love you so much and again \nHAPPPPPPPYYYYYYYYYYYYYY BIRTHDAYYYYYYYYYYYYYYYYYYYYYYYY PURVIEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE\n\nthere are like so many things i wanna do with you \nmovie dates \nwalking dates\nice cream date \nshopping date \neating out \ngaming nights \nmovies at night \ngoing to chase Atlantic concert\nmusic date \neven taylor swifts concert \n\nthere are so many things i wanna do with you and only with you i just want you forever and ever after purvie i love you so much you mean the world to me every single thing we do together is the best part of my life and i love it soooooo muchhhhhhh i just want you forever and use this app and explore other things and yes i love you so much againa nd happy birthday baby i love you tehe`;
          
          const letter2Text = `One word....\n5 words...........\n10 words ..........\n50 words ..........\n100 words ........\n300 words ........\nAny amount of words I write for you can never really be enough to frame what you mean to me \n\nA few days back there was a post you sent me regarding " put your clothes back on and tell me out of every single person out there why did you choose for it to be me "\n\nTracing back to the days when everything started honestly i wasnt really looking forward to a relationship neither a person or anything at all i played valorant sometimes went out played badminton just moving along the day \n\nThen finally during July I played with someone where you watched me play through his screen \nI never really knew you existed but you did which itself is something unique \nI think i played with him for 2 days or 3\nI stopped playing again until 11th \nWhen finally i invited you thinking it was your friend \nBut whom would've known \nI met you purvie \nPlaying with ches and random people and how one person leaves another one join and I'm just sitting in the corner playing barely talked said hi at max \nAt first I thought ches and you were dating idk why but how you were sticking to ches the whole time following him just \nMade me think you and ches were dating \nBut yes we finally talked exchanged insta's \nYou asked me if this was my main account and i went like yes it is and you said it can't be \nBecause it wasn't my main account I gave you my alt account i kinda lied but yes that's how it all started \nThats how I met the love of my life which is you purvie. \n\nWelp non of this answers why did i chose you over so many girl even chose to have a long distance relationship over 1800km away when I could've just dated someone near me \n\nA short answer \n\nThey weren't you \n\nWe talked we slowly from a person to talk you became my daily routine you were a part without which my days felt empty where all i did was miss you until i can finally text you \n\nEven if I'm tired on the brink of passing out like last night i \nGeniunely can't sleep without talking to you and hearing you anymore \n\nOh my what kind of cruse have you put upon me \n\nI enjoyed talking to you even if I barely laughed or barely spoke probably the driest person you've ever met more drier than sun \n\nI slowly enjoyed every moment with you \n\nWe argued we fixed and there was something which i really liked about you or if you may say that's where it actually all started \n\nWhere you basically said you didn't wanna end on and terms and let's fix this \n\nNot many people have the strength to fix something ykw ,  almost every person knows how to break something but no body knows how to talk and try to fix something \n\nFrom where i came all i ever did was ask for reasons got the silent treatment never really got any reasons and then finally to end it all \n" You made me do it " \n\nHonestly even after our few arguments i thought it would be the same the usual silence the usual ending things and i never had the strength to do anything anymore beside letting it happen \n\nBut when you said you wanted to fix something thats the first thing I ended up liking about you \n\nSlowly we talked and i ended up liking you more \n\n" All of the small things that you do remind me why I fell for you " \n\nYou were fun to be , how you give up like 10 times in 10 minutes and still be complaining and still doing things \n\nHow you always laughed how you sometimes get mad at me and oh my \nWhat can I do if not adore this girl of mine \n\nIt's funny how fast we came into conclusion that we love each other when we knew nothing about each other how fast everything was going \n\nBut when I knew i was gonna lose you when I was going to the hostels something switched in me \n\nWas i scared to lose someone\nDid i want something \nCan I say that I want this person \nCan I have her ?.\n..\n.\n.\n.\n.\nAnd endless amount of questions flooded my mind and even if we had barely any chance if it meant \nTo change myself slowly to get out of who i turned out to be \n\nYou were the one I wanted to do it all for \n\nYou changed something in me \n\nAnd i loved that it was you \n\nI wanted to because it was you \n\nBeing a person who is lazy as hell i still wanna work hard and get a job just \nBecause I want to move in with you \n\nYou were never an option to me \n\nBecause you were the only one I wanted and to give it all for \n\nAny day any moment drunk or not drunk even on the verge of death \n\nSomething which would never change is \n\nHow much I love you \n\nI love you baby i love you sooooooo muchhhhhhhhh my love \n\nAnd and end i wish that you name is always \nCalled before mine \n\nslowly i ended up remembering the small things about you like you hate ketchup and tomatoes or your fav number being twennytwo or 2 cuz of the way its said and its just so cute and funny or like new jeans and le sserafim or being your fav or like anti fragile which you used to dance on like wayyyyyyy back like 4 years now ig its 5 now but yes or one of your fav being California burrito \n\neven as after as yo going to imagine an ideal first date with you where we go to arcades and also eat at some Italian restro cuz my princess loves Italian food and also after like ykw the lunch we can go for movies during the evening and order a big ass bucket of pop corn ( but we js ate ? who cares we will eat till our bellies burst ) and then after we are done watching the movies and hold hands and walk out of the movie hall we can go on a night walk together in a park and get some ice cream and also ride some slides you can ride it and ill give you pushes and yes enjoy our best date ever and get home and shower together and cuddle a lot in bed and sleep with you being in my arms man i love it all i wanna do it all with you just you and only you \n\nmmmm there are more things like your comfort searies being the summer i turned pretty or 2gether or Gilmore girls or your fav go to crash out song being illicit affairs or mmmmm your fav choreos being pink hooded or dirty work or whiplash or your fav books being verity and the inheritance games or twisted series \n\nand also that you love radish \n\nthere are a lot of things i learned about you along the way and i always wanna know more about you keep on exploring everything that you have and man i love it all\n\ni love you so much purvie ive never loved a person as much as you ive changed my social or normal passwords to your name and yes i just cant remember anything anymore other than u i just love you i love you a lot my purvie i just love you \n\ni love you \ni love you \ni love you \ni love you \ni love you \ni love you \ni love you \ni love you \ni love you \ni love you \ni love you\ni love you \ni love you \ni love you \ni love you \ni love you \ni love you  \ni love you \ni love you \ni love you \ni love you \ni love you \ni love you \ni love you \ni love you \ni love you \ni love you \ni love you`;

          const t = `<span style="display:inline-block; font-size:12px; font-weight:600; color:#fff; background:#ffb3c1; padding:2px 10px; border-radius:12px; margin-left:10px; box-shadow:0 2px 5px rgba(255,179,193,0.5); vertical-align:middle; cursor:pointer;" onclick="alert('Translation: i love you purvie')">🔄 translate: i love you purvie</span>`;
          
          const letter3Text = `
<div style="line-height: 2.5; font-size: 18px;">
1. Je t'aime (French) ${t}<br>
2. Te amo (Spanish) ${t}<br>
3. Ti amo (Italian) ${t}<br>
4. Ich liebe dich (German) ${t}<br>
5. Eu te amo (Portuguese) ${t}<br>
6. Ik hou van jou (Dutch) ${t}<br>
7. Я тебя люблю (Russian) ${t}<br>
8. 愛してる / Aishiteru (Japanese) ${t}<br>
9. 사랑해 / Saranghae (Korean) ${t}<br>
10. 我爱你 / Wǒ ài nǐ (Mandarin) ${t}<br>
11. मैं तुमसे प्यार करता हूँ (Hindi) ${t}<br>
12. أحبك / Uhibbuka (Arabic) ${t}<br>
13. Seni seviyorum (Turkish) ${t}<br>
14. Σ' αγαπώ (Greek) ${t}<br>
15. Kocham Cię (Polish) ${t}<br>
16. Jag älskar dig (Swedish) ${t}<br>
17. Jeg elsker dig (Danish) ${t}<br>
18. Jeg elsker deg (Norwegian) ${t}<br>
19. Rakastan sinua (Finnish) ${t}<br>
20. Miluji tě (Czech) ${t}<br>
21. Szeretlek (Hungarian) ${t}<br>
22. Te iubesc (Romanian) ${t}<br>
23. ฉันรักคุณ (Thai) ${t}<br>
24. Anh yêu em (Vietnamese) ${t}<br>
25. Aku cinta kamu (Indonesian) ${t}<br>
26. Saya cintakan awak (Malay) ${t}<br>
27. Mahal kita (Tagalog) ${t}<br>
28. Nakupenda (Swahili) ${t}
</div>`;

          document.querySelectorAll('.envelope-wrapper').forEach(env => {
            env.addEventListener('click', () => {
              const lId = env.getAttribute('data-letter');
              if(lId === "1") {
                lText.innerHTML = letter1Text;
              } else if (lId === "2") {
                lText.innerHTML = letter2Text;
              } else if (lId === "3") {
                lText.innerHTML = letter3Text;
              }
              lHome.style.display = 'none';
              lReader.classList.add('active');
            });
          });
          
          lBack.addEventListener('click', () => {
            lReader.classList.remove('active');
            setTimeout(() => { lHome.style.display = 'flex'; }, 300);
          });
        }, 50);
        break;

      // --- GALLERY APP ---
      case 'gallery':
        appContent.innerHTML = `
          <div class="gallery-app">
            <div class="gallery-text">
              i know we havent met yet but i still wanted to do something so i ended up using ai to generate pics of us together but soon enough when we meet we will add more of our actual pics together and a lot more because why not , i love you so much tehe please marry me
            </div>
            <div class="polaroid-container">
              <div class="polaroid p-left"><img src="c1.png" alt="us"></div>
              <div class="polaroid p-center"><img src="c2.png" alt="us"></div>
              <div class="polaroid p-right"><img src="c3.png" alt="us"></div>
              <div class="polaroid p-left"><img src="c4.png" alt="baby us"></div>
              <div class="polaroid p-center"><img src="c5.png" alt="baby us"></div>
            </div>
          </div>
        `;
        break;

      // --- SETTINGS APP ---
      case 'settings':
        appContent.innerHTML = `
          <div class="settings-app">
            <div class="settings-header">Settings</div>
            <div class="settings-profile">
              <div class="profile-pic">👑</div>
              <div class="profile-info"><h3>Purvie</h3><p>Status: Locked in with Vansh ❤️</p><p>Since: October 12, 2025</p></div>
            </div>
            <div class="settings-group">
              <div class="settings-row"><div class="row-label"><div class="row-icon icon-red">😡</div> Grumpy Mode</div><div class="toggle-switch" id="grumpy-toggle"></div></div>
              <div class="settings-row"><div class="row-label"><div class="row-icon icon-pink">✨</div> Cuteness Overload</div><div class="toggle-switch on" id="cute-toggle"></div></div>
              <div class="settings-row"><div class="row-label"><div class="row-icon icon-blue">📷</div> Forehead Cam on VC</div><div class="toggle-switch on"></div></div>
            </div>
            <div class="settings-group">
              <div class="settings-row"><div class="row-label"><div class="row-icon icon-grey">⚙️</div> System Update</div><div class="update-badge">1 Pending</div></div>
              <div style="padding: 15px; font-size: 13px; color: #666; border-top: 1px solid #eee;"><strong>OS 1.4.3 is ready to install.</strong><br><br><em>Release Notes:</em><br>- Fixed bugs where we argue over nothing.<br>- Preparing framework for "Matching Initial Necklaces" patch.<br>- Increased storage for Movie Nights.</div>
            </div>
            <div class="settings-group">
              <div class="settings-row" style="border-bottom:none;"><div class="row-label">System Storage (99% Full)</div></div>
              <div class="storage-container">
                <div class="storage-bar-wrapper">
                  <div class="storage-bar" style="width: 85%; background: #ff2d55;"></div>
                  <div class="storage-bar" style="width: 10%; background: #34c759;"></div>
                  <div class="storage-bar" style="width: 4%; background: #007aff;"></div>
                  <div class="storage-bar" style="width: 1%; background: #8e8e93;"></div>
                </div>
                <div class="storage-legend">
                  <div class="legend-item"><div class="legend-dot" style="background:#ff2d55;"></div> 85% Memories with Vansh</div>
                  <div class="legend-item"><div class="legend-dot" style="background:#34c759;"></div> 10% Pics of you looking incredibly pretty</div>
                  <div class="legend-item"><div class="legend-dot" style="background:#007aff;"></div> 4% Movie Night Data</div>
                  <div class="legend-item"><div class="legend-dot" style="background:#8e8e93;"></div> 1% Actual OS Files</div>
                </div>
              </div>
            </div>
          </div>
        `;
        setTimeout(initSettingsApp, 50);
        break;

      // --- SECRET VAULT APP ---
      case 'secret':
        if(appTitle) appTitle.innerText = "Encrypted Vault";
        appContent.innerHTML = `
          <div class="vault-container">
            <div id="vault-keypad" class="vault-keypad-view">
              <h2>ENTER CODE</h2>
              <div id="vault-display" class="vault-display"></div>
              <div class="vault-keys">
                <button class="v-key">1</button><button class="v-key">2</button><button class="v-key">3</button>
                <button class="v-key">4</button><button class="v-key">5</button><button class="v-key">6</button>
                <button class="v-key">7</button><button class="v-key">8</button><button class="v-key">9</button>
                <button class="v-key" style="visibility:hidden;"></button><button class="v-key">0</button><button class="v-key" id="v-clear">C</button>
              </div>
            </div>
            <div id="vault-dashboard" class="vault-dashboard">
              <div class="vault-tabs"><button class="v-tab-btn active" id="tab-tapes">The Tapes</button><button class="v-tab-btn" id="tab-lever">The Reasons</button></div>
              <div id="v-tapes-view" class="v-tapes-view">
                <div class="v-tape" data-src="tape 1x-x.mp3"><div class="v-tape-icon">📼</div><div class="v-tape-info"><div class="v-tape-title">Voice Note #1</div><div class="v-tape-date">Just a reminder...</div></div><button class="v-play-btn">▶</button></div>
                <div class="v-tape" data-src="tape 2x-x.mp3"><div class="v-tape-icon">📼</div><div class="v-tape-info"><div class="v-tape-title">Voice Note #2</div><div class="v-tape-date">Missing you.</div></div><button class="v-play-btn">▶</button></div>
                <div class="v-tape" data-src="tape 3x-x.mp3"><div class="v-tape-icon">📼</div><div class="v-tape-info"><div class="v-tape-title">Voice Note #3</div><div class="v-tape-date">Goodnight.</div></div><button class="v-play-btn">▶</button></div>
                <audio id="vault-audio"></audio>
              </div>
              <div id="v-lever-view" class="v-lever-view">
                <div id="reason-box" class="reason-box">Pull the lever...</div>
                <div class="lever-container" id="lever-container"><div class="lever-base"></div><div class="lever-handle"></div><div class="lever-ball" id="lever-ball"></div></div>
              </div>
            </div>
          </div>
        `;
        setTimeout(initSecretVault, 50);
        break;

      // --- GARDEN APP ---
      case 'garden':
        appContent.innerHTML = `
          <div class="garden-app">
            <div class="garden-sky"><div class="garden-sun"></div><div class="garden-text" id="garden-title">Tap anywhere to grow your tulips 🌷</div></div>
            <div class="garden-ground" id="garden-ground">
              <div class="garden-fence-line">
                <div class="fence-post-top"><div class="fence-light-top"></div></div><div class="fence-post-top"><div class="fence-light-top"></div></div>
                <div class="fence-post-top"><div class="fence-light-top"></div></div><div class="fence-post-top"><div class="fence-light-top"></div></div>
                <div class="fence-post-top"><div class="fence-light-top"></div></div><div class="fence-post-top"><div class="fence-light-top"></div></div>
                <div class="fence-post-top"><div class="fence-light-top"></div></div><div class="fence-post-top"><div class="fence-light-top"></div></div>
              </div>
              <div class="garden-path"></div>
            </div>
            
            <div id="flower-overlay" style="display:none; position:absolute; top:0; left:0; width:100%; height:100%; background: url('flowerok.png') no-repeat center center / cover; z-index:100; flex-direction:column; align-items:center; justify-content:center; padding: 20px; text-align: center; animation: fadeIn 0.5s ease;">
              <div style="background: rgba(255,255,255,0.75); backdrop-filter: blur(12px); padding: 25px 20px; border-radius: 20px; color: #5B445A; font-weight: 700; font-size: 16px; border: 1px solid rgba(255,255,255,0.9); box-shadow: 0 10px 40px rgba(0,0,0,0.15); line-height: 1.6; max-width: 90%;">
                7 cats are matching towards my princess presenting her 7 bouquets of flowers and a lot of kisses
              </div>
              <button id="close-flower-overlay" style="margin-top: 20px; padding: 10px 20px; background: rgba(255,255,255,0.6); border: 1px solid rgba(255,255,255,0.9); border-radius: 20px; color: #5B445A; cursor: pointer; font-weight: 700; backdrop-filter: blur(5px); box-shadow: 0 5px 15px rgba(0,0,0,0.1);">❮ Back</button>
            </div>

          </div>
        `;
        setTimeout(initGardenApp, 50);
        break;

      // --- MAIL APP ---
      case 'mail':
        appContent.innerHTML = `
          <div class="mail-app-container">
            <div id="mail-list-view" class="mail-list"></div>
            <div id="mail-read-view" class="mail-read-view">
              <div class="mail-toolbar"><button class="mail-back-btn" id="mail-back-btn">❮ Inbox</button></div>
              <div class="mail-read-content">
                <div class="mail-read-subject" id="read-subject">Subject</div>
                <div class="mail-read-meta">
                  <div class="meta-row"><span class="meta-label">From:</span> <span id="read-from">vansh</span></div>
                  <div class="meta-row"><span class="meta-label">To:</span> <span id="read-to">inhubgry2@gmail.com</span></div>
                  <div class="meta-row"><span class="meta-label">Date:</span> <span id="read-date">Date</span></div>
                </div>
                <div class="mail-read-body" id="read-body">Body</div>
              </div>
            </div>
          </div>
        `;
        setTimeout(initMailApp, 50);
        break;

      // --- SPOTIFY APP (FIXED BG-IMAGE INSIDE JS) ---
      case 'music':
        appContent.innerHTML = `
          <div class="spotify-app-wrapper">
            <div id="spotify-home" class="spotify-home-view">
              <h2>Good evening</h2>
              <div class="spotify-grid">
                <div class="playlist-card" data-playlist="mix1"><div class="spotify-cover cover-mix1"></div><h4>for you my love</h4></div>
                <div class="playlist-card" data-playlist="mix2"><div class="spotify-cover cover-mix2"></div><h4>chase atlantic</h4></div>
                <div class="playlist-card" data-playlist="mix3"><div class="spotify-cover cover-mix3"></div><h4>taylor swift</h4></div>
                <div class="playlist-card" data-playlist="mix4"><div class="spotify-cover cover-mix4"></div><h4>random ahh mashup</h4></div>
              </div>
            </div>
            
            <div id="spotify-playlist-view" class="spotify-playlist-view">
              <button id="sp-back-btn" class="sp-back-btn">❮</button>
              <div class="spotify-header">
                <div id="playlist-header-cover" class="header-cover"></div>
                <div>
                  <div class="spotify-title" id="playlist-title">Playlist Name</div>
                  <div class="spotify-desc" id="playlist-desc">Description</div>
                  <button id="sp-special-note-btn" class="sp-note-btn hidden">💌 Note from Vansh</button>
                </div>
              </div>
              <div id="sp-special-note-content" class="sp-secret-note">
                i know you love listening to songs and the other playlists are made up of the albums that you love but this one is only based on my love of you every song inside this play list is picked by me to tell my love for you , tehe enjoy and i love you so much maybe id put spotify out of business for you soon , i love you purvie enjoy your time here
              </div>
              <div class="spotify-tracklist" id="tracklist-container"></div>
            </div>
            
            <div class="spotify-player">
              <div class="player-top-row">
                <div class="player-now-playing" id="sp-current-name">Select a song...</div>
                <div class="volume-control">
                  🔈 <input type="range" id="sp-volume" class="volume-slider" min="0" max="1" step="0.05" value="0.7"> 🔊
                </div>
              </div>
              <div class="progress-container"><span id="sp-current-time">0:00</span><div class="progress-bar"><div class="progress-fill" id="sp-progress"></div></div><span id="sp-total-time">0:00</span></div>
              <div class="player-controls"><button class="sp-btn" id="sp-prev">⏮</button><button class="sp-btn sp-play-main" id="sp-play">▶</button><button class="sp-btn" id="sp-next">⏭</button></div>
              <audio id="sp-audio"></audio>
            </div>
          </div>
        `;
        setTimeout(initSpotifyApp, 50);
        break;

      // --- BIRTHDAY CAKE APP ---
      case 'birthday':
        appContent.innerHTML = `
          <div class="birthday-app dark-room">
            <audio id="bday-audio" src="Taylor Swift- The Moment I Knew.mp3" loop></audio>
            <h3 class="bday-title" id="bday-title">Make a Wish ✨</h3>
            <p class="cake-instructions" id="cake-instructions">Tap the cake to blow out the candle...</p>
            <div id="bday-message" class="bday-message">
              HAPPPYYYYYY BIRTHDAYYYYYYYYYY BABYYYYYYYYYYYY 🎉<br>
              <span class="sub-msg" style="font-size: 15px; line-height: 1.5; padding-top: 10px;">
                i chose this song specially for you and i love you a lot and again a very happy birthday to the love of my life a tiny birthday cake for u tehe i love you so much purvie and once again HAPPY BIRTHDAY ❤️
              </span>
            </div>
            <div class="bday-scene"><div id="cake" class="cake-container"><div id="flame" class="flame">🔥</div>🎂</div></div>
            <canvas id="confetti-canvas" class="confetti-canvas"></canvas>
            <div id="music-player" class="music-player"><div class="track-info"><span class="track-name">The Moment I Knew</span><span class="track-artist">Taylor Swift</span></div><button id="play-pause-btn" class="play-pause-btn">▶</button></div>
          </div>
        `;
        setTimeout(initBirthdayApp, 50); 
        break;

      // --- DINO RUN GAME APP ---
      case 'dino':
        appContent.innerHTML = `
          <div class="dino-container">
            <div class="dino-score">Score: <span id="scoreVal">0</span></div>
            <div class="dino-instructions">Tap the game to jump! Beat 28 to unlock a surprise.</div>
            <canvas id="dino-game" width="300" height="150"></canvas>
            <div id="coupon-overlay" class="coupon-overlay hidden"><img src="ChatGPT Image Jul 24, 2026, 02_24_03 AM.png" alt="Movie Night Coupon"><p class="coupon-text">Score 28 Reached! 💖<br><span style="font-size:14px; opacity:0.8;">Screenshot to redeem!</span></p></div>
          </div>
        `;
        setTimeout(initDinoGame, 50);
        break;

      // --- CALENDAR APP ---
      case 'calendar':
        appContent.innerHTML = `
          <div class="calendar-app">
            <div class="calendar-header"><button id="prev-month">❮</button><h3 id="month-year">Month Year</h3><button id="next-month">❯</button></div>
            <div class="calendar-days-grid"><div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div></div>
            <div id="calendar-grid" class="calendar-grid"></div>
            <div id="calendar-memory" class="calendar-memory hidden"></div>
          </div>
        `;
        setTimeout(initCalendar, 50);
        break;

      // --- CALCULATOR APP ---
      case 'calculator': 
        appContent.innerHTML = `
          <div class="calculator-app">
            <div id="calc-main">
              <div id="calc-display"></div>
              <div class="calc-grid">
                <button class="calc-btn op" data-val="C">C</button><button class="calc-btn op" data-val="(">(</button><button class="calc-btn op" data-val=")">)</button><button class="calc-btn op" data-val="/">÷</button>
                <button class="calc-btn" data-val="7">7</button><button class="calc-btn" data-val="8">8</button><button class="calc-btn" data-val="9">9</button><button class="calc-btn op" data-val="*">×</button>
                <button class="calc-btn" data-val="4">4</button><button class="calc-btn" data-val="5">5</button><button class="calc-btn" data-val="6">6</button><button class="calc-btn op" data-val="-">-</button>
                <button class="calc-btn" data-val="1">1</button><button class="calc-btn" data-val="2">2</button><button class="calc-btn" data-val="3">3</button><button class="calc-btn op" data-val="+">+</button>
                <button class="calc-btn" data-val="0">0</button><button class="calc-btn" data-val=".">.</button><button class="calc-btn calc-equals" data-val="=">=</button>
              </div>
            </div>
            <div id="calc-secret-screen" class="hidden">
              <p class="secret-text">
                we met on 11th of july and every single day i cant stop myself from loving you even more purvie my princess . I love you so lets get married and be those grumpy grand parents well ig i wouldve written a lot in those 17 letters the whole duration of us being together but something which would never change is how much i love you purvie . i love you a lot i build this tiny os for you well i know its nothing like an actual phone and you dont have to use it but yes i built it with all my heart and everything i had in me . I love you purvie my baby boo
              </p>
            </div>
          </div>
        `;
        const calcDisplay = document.getElementById('calc-display');
        const calcMain = document.getElementById('calc-main');
        const secretScreen = document.getElementById('calc-secret-screen');
        let currentVal = '';

        document.querySelectorAll('.calc-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const val = btn.getAttribute('data-val');
            if (val === 'C') { currentVal = ''; calcDisplay.innerText = ''; calcDisplay.style.fontSize = "32px"; } 
            else if (val === '=') {
              if (currentVal === '143') { calcDisplay.innerText = "i love you purvie"; calcDisplay.style.fontSize = "18px"; sendNotification("Secret Unlocked 🌷", "You found a hidden message!"); } 
              else if (currentVal === '831') { calcDisplay.innerText = "marry me -from vansh"; calcDisplay.style.fontSize = "18px"; sendNotification("Question Unlocked 💍", "Vansh has something to ask you..."); } 
              else if (currentVal === '28072009') { calcMain.style.display = 'none'; secretScreen.classList.remove('hidden'); sendNotification("Heart Unlocked 🔐", "A special memory opened."); } 
              else { try { const result = eval(currentVal); calcDisplay.innerText = result; currentVal = result.toString(); } catch (error) { calcDisplay.innerText = "Error"; currentVal = ''; } }
            } else { currentVal += val; calcDisplay.innerText = currentVal.replace(/\*/g, '×').replace(/\//g, '÷'); calcDisplay.style.fontSize = "32px"; }
          });
        });
        break;

      default: appContent.innerHTML = `<p>App opening...</p>`;
    }
    if (appLayer) {
        appLayer.classList.add('active');
    }
  });
});

// --- 6. Back Button ---
backBtn.addEventListener('click', () => { 
  if (appLayer) {
      appLayer.classList.remove('active'); 
  }
  
  const bdayAudio = document.getElementById('bday-audio');
  if (bdayAudio) { bdayAudio.pause(); bdayAudio.currentTime = 0; }

  const spAudio = document.getElementById('sp-audio');
  if (spAudio) { spAudio.pause(); }
  
  const vaultAudio = document.getElementById('vault-audio');
  if (vaultAudio) { vaultAudio.pause(); }

  if(bgMusic && bgMusic.paused) { 
    bgMusic.play().then(updateLofiWidget).catch(e => console.log(e)); 
  } 
});

// --- 7. Notifications ---
function sendNotification(title, message) {
  const container = document.getElementById('notification-container');
  const notif = document.createElement('div');
  notif.className = 'notification';
  notif.innerHTML = `<strong>${title}</strong><br><span style="font-size:13px; opacity: 0.85">${message}</span>`;
  container.appendChild(notif);
  setTimeout(() => notif.classList.add('show'), 10);
  setTimeout(() => { notif.classList.remove('show'); setTimeout(() => notif.remove(), 400); }, 4000);
}

// --- SETTINGS APP ENGINE ---
function initSettingsApp() {
  const grumpyToggle = document.getElementById('grumpy-toggle');
  const cuteToggle = document.getElementById('cute-toggle');

  grumpyToggle.addEventListener('click', () => {
    grumpyToggle.classList.add('on');
    setTimeout(() => {
      grumpyToggle.classList.remove('on');
      sendNotification("Error ❌", "Grumpy mode is strictly disabled today. Only kisses allowed.");
    }, 400);
  });

  cuteToggle.addEventListener('click', () => {
    cuteToggle.classList.remove('on');
    setTimeout(() => {
      cuteToggle.classList.add('on');
      sendNotification("Warning ⚠️", "Cuteness Overload cannot be disabled. You are too pretty.");
    }, 300);
  });
}

// --- SECRET VAULT ENGINE ---
function initSecretVault() {
  const keypad = document.getElementById('vault-keypad');
  const dashboard = document.getElementById('vault-dashboard');
  const display = document.getElementById('vault-display');
  const clearBtn = document.getElementById('v-clear');
  let currentCode = '';
  
  const tabTapes = document.getElementById('tab-tapes');
  const tabLever = document.getElementById('tab-lever');
  const viewTapes = document.getElementById('v-tapes-view');
  const viewLever = document.getElementById('v-lever-view');

  document.querySelectorAll('.v-key').forEach(btn => {
    if(btn.id === 'v-clear' || btn.style.visibility === 'hidden') return;
    btn.addEventListener('click', () => {
      if(currentCode.length < 4) {
        currentCode += btn.innerText;
        display.innerText = '*'.repeat(currentCode.length);
        
        if(currentCode.length === 4) {
          if(currentCode === '0711') {
            display.style.color = '#7bc05b';
            display.style.borderColor = '#7bc05b';
            setTimeout(() => {
              keypad.style.display = 'none';
              dashboard.style.display = 'flex';
              document.querySelector('.app-icon[data-app="secret"]').classList.remove('locked');
              if (appTitle) { appTitle.innerText = "Vault Unlocked 🔐"; }
            }, 600);
          } else {
            display.classList.add('error');
            setTimeout(() => {
              display.classList.remove('error');
              currentCode = '';
              display.innerText = '';
              display.style.color = '#fff';
            }, 500);
          }
        }
      }
    });
  });
  
  clearBtn.addEventListener('click', () => { currentCode = ''; display.innerText = ''; });

  tabTapes.addEventListener('click', () => { tabTapes.classList.add('active'); tabLever.classList.remove('active'); viewTapes.style.display = 'flex'; viewLever.style.display = 'none'; });
  tabLever.addEventListener('click', () => { tabLever.classList.add('active'); tabTapes.classList.remove('active'); viewLever.style.display = 'flex'; viewTapes.style.display = 'none'; });

  const audio = document.getElementById('vault-audio');
  document.querySelectorAll('.v-tape').forEach(tape => {
    const playBtn = tape.querySelector('.v-play-btn');
    tape.addEventListener('click', () => {
      const src = tape.getAttribute('data-src');
      if(audio.src.includes(src) && !audio.paused) { 
        audio.pause(); 
        playBtn.innerText = '▶'; 
      } else { 
        document.querySelectorAll('.v-play-btn').forEach(b => b.innerText = '▶'); 
        audio.src = src; 
        audio.play().catch(e => alert("Please add the audio file named " + src + " to your folder!")); 
        playBtn.innerText = '⏸'; 
      }
    });
  });

  const reasons = [
    "I love the way your nose scrunches when you laugh.",
    "I love how safe I feel when I'm talking to you.",
    "I love your weirdly specific obsession with everything.",
    "I love that you are the first thing I think about in the morning.",
    "I love how we can talk about absolutely nothing for hours.",
    "I love that you tolerate my grumpy moods.",
    "I love your voice when you are sleepy.",
    "I love how much you care about the little things.",
    "I love how you somehow make everything feel like a movie.",
    "I love that out of everyone in the world, you chose me.",
    "im so proud of you for always being strong",
    "i love staying on calls with you",
    "i love playing games all night with you",
    "i love falling asleep while talking to you",
    "you are the best part of my life purvie",
    "everything is fun with you around",
    "i love you randomly closing up your face on video call to make me look at your forehead",
    "i love your eyes something i fell in love with on the day i saw them",
    "i love your random outburst to dance out of nowhere",
    "you are always loved by me no matter how tired you are or even if you pop me like crazy",
    "you look amazing and pretty my princess so wear those clothes and rock it bbg",
    "if you ever forget i always love you"
  ];
  
  const leverContainer = document.getElementById('lever-container');
  const reasonBox = document.getElementById('reason-box');
  
  leverContainer.addEventListener('click', () => {
    if(!leverContainer.classList.contains('pulled')) {
      leverContainer.classList.add('pulled');
      reasonBox.style.opacity = '0';
      setTimeout(() => { const randomReason = reasons[Math.floor(Math.random() * reasons.length)]; reasonBox.innerText = randomReason; reasonBox.style.opacity = '1'; leverContainer.classList.remove('pulled'); }, 500);
    }
  });
}

// --- GARDEN APP ENGINE ---
function initGardenApp() {
  const ground = document.getElementById('garden-ground');
  const title = document.getElementById('garden-title');
  const appContainer = document.querySelector('.garden-app');
  if (!ground || !appContainer) return;

  let hasBloomed = false;
  const totalTulips = 24; 
  const totalBB = 35; 
  
  const colors = ['#ff758f', '#ff4d6d', '#ffb3c1', '#f72585', '#ff99ac'];
  
  for(let i=0; i<totalBB; i++) {
    const bb = document.createElement('div');
    bb.className = 'babys-breath';
    bb.innerHTML = `<div class="bb-flower bb-f1"></div><div class="bb-flower bb-f2"></div><div class="bb-flower bb-f3"></div><div class="bb-flower bb-f4"></div><div class="bb-flower bb-f5"></div><div class="bb-stem"></div>`;
    const isLeft = i % 2 === 0; const xPos = isLeft ? (Math.random() * 35 + 2) : (Math.random() * 35 + 63); const yPos = Math.random() * 85 + 5; 
    bb.style.left = xPos + '%'; bb.style.bottom = yPos + '%'; const scale = 0.3 + ((100 - yPos) / 100) * 0.5; bb.style.transform = `scale(${scale})`; bb.style.zIndex = Math.floor(100 - yPos) + 3; ground.appendChild(bb);
  }

  for(let i = 0; i < totalTulips; i++) {
    const plant = document.createElement('div');
    plant.className = 'tulip-plant';
    plant.innerHTML = `<div class="tulip-flower"><div class="petal left"></div><div class="petal center"></div><div class="petal right"></div></div><div class="tulip-leaf left"></div><div class="tulip-leaf right"></div><div class="tulip-stem"></div>`;
    const isLeft = i % 2 === 0; const xPos = isLeft ? (Math.random() * 30 + 5) : (Math.random() * 30 + 65); const yPos = Math.random() * 85 + 5; 
    plant.style.left = xPos + '%'; plant.style.bottom = yPos + '%'; const scale = 0.4 + ((100 - yPos) / 100) * 0.6; plant.style.transform = `scale(${scale})`; plant.style.zIndex = Math.floor(100 - yPos) + 5;
    const centerPetal = plant.querySelector('.petal.center'); centerPetal.style.background = colors[Math.floor(Math.random() * colors.length)]; ground.appendChild(plant);
  }

  appContainer.addEventListener('click', (e) => {
    
    if (e.target.id === 'flower-btn') {
      document.getElementById('flower-overlay').style.display = 'flex';
      return;
    }
    if (e.target.id === 'close-flower-overlay') {
      document.getElementById('flower-overlay').style.display = 'none';
      return;
    }

    if(!hasBloomed) {
      hasBloomed = true; 
      title.innerHTML = `everything starts to bloom when my princess is around , tehe 🌷<br><button id="flower-btn" style="margin-top: 15px; padding: 10px 20px; background: rgba(255,255,255,0.3); border: 1px solid rgba(255,255,255,0.8); border-radius: 20px; color: #fff; cursor: pointer; font-weight: 700; font-size: 14px; box-shadow: 0 4px 15px rgba(0,0,0,0.2); backdrop-filter: blur(5px); z-index: 50; position: relative;">Surprise 🎁</button>`; 
      sendNotification("Garden Bloomed! 🌷", "A beautiful space just for you.");
      const allTulips = document.querySelectorAll('.tulip-plant');
      allTulips.forEach((tulip, index) => { setTimeout(() => { tulip.classList.add('bloomed'); }, index * 80); });
    }
  });
}

// --- MAIL APP ENGINE ---
function initMailApp() {
  const listView = document.getElementById('mail-list-view');
  const readView = document.getElementById('mail-read-view');
  const backToInboxBtn = document.getElementById('mail-back-btn');

  function renderMailList() {
    listView.innerHTML = '';
    mailDatabase.forEach((email, index) => {
      const item = document.createElement('div');
      item.className = 'mail-item ' + (email.unread ? 'unread' : '');
      item.innerHTML = `
        <div class="mail-sender">${email.from} <span class="mail-date">${email.date}</span></div>
        <div class="mail-subject">${email.subject}</div>
        <div class="mail-preview">${email.body.substring(0, 45)}...</div>
      `;
      
      item.addEventListener('click', () => {
        email.unread = false; 
        openEmail(email);
        renderMailList(); 
        updateHomeBadge(); 
      });
      listView.appendChild(item);
    });
  }

  function openEmail(email) {
    document.getElementById('read-subject').innerText = email.subject;
    document.getElementById('read-from').innerText = email.from;
    document.getElementById('read-to').innerText = email.to;
    document.getElementById('read-date').innerText = email.date;
    document.getElementById('read-body').innerText = email.body;
    
    listView.style.display = 'none';
    readView.classList.add('active');
  }

  backToInboxBtn.addEventListener('click', () => {
    readView.classList.remove('active');
    setTimeout(() => { listView.style.display = 'block'; }, 200);
  });

  function updateHomeBadge() {
    const unreadCount = mailDatabase.filter(e => e.unread).length;
    const badge = document.querySelector('.app-icon[data-app="mail"] .icon-graphic .app-badge');
    if (badge) {
      if (unreadCount > 0) {
        badge.innerText = unreadCount;
      } else {
        badge.remove(); 
      }
    }
  }

  renderMailList();
}

// --- 8. Calendar Engine ---
function initCalendar() { 
  const monthYear = document.getElementById('month-year');
  const calendarGrid = document.getElementById('calendar-grid');
  const memoryBox = document.getElementById('calendar-memory');
  let currentDate = new Date(); 

  const specialDates = {
    "7-11": "when we met ❤️",
    "7-28": "first random i love you and my Purvie's (aka my princess's) birthday 👑",
    "8-18": "told you that i want you forever.",
    "10-12": "our relationship anniversary (at 6:36) 👩‍❤️‍👨",
    "10-31": "first halloween together 🎃",
    "12-25": "christmas where i gave you a cucumber as a gift for funsies 🥒",
    "1-1": "started new year with you ✨",
    "2-24": "Vansh's birthday 🎂"
  };

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  function renderCalendar(date) {
    calendarGrid.innerHTML = '';
    memoryBox.classList.add('hidden');
    const year = date.getFullYear();
    const month = date.getMonth(); 
    monthYear.innerText = `${monthNames[month]} ${year}`;
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) { calendarGrid.appendChild(document.createElement('div')); }

    for (let i = 1; i <= daysInMonth; i++) {
      const dayNode = document.createElement('div');
      dayNode.className = 'calendar-day';
      dayNode.innerText = i;
      const dateKey = `${month + 1}-${i}`;

      if (specialDates[dateKey]) {
        dayNode.classList.add('special-day');
        dayNode.innerHTML = `${i}<br><span class="dot">❤️</span>`;
        dayNode.addEventListener('click', () => {
          document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
          dayNode.classList.add('selected');
          memoryBox.innerHTML = `<strong>${monthNames[month]} ${i}</strong><br><br>${specialDates[dateKey]}`;
          memoryBox.classList.remove('hidden');
        });
      } else {
        dayNode.addEventListener('click', () => {
          document.querySelectorAll('.calendar-day').forEach(d => d.classList.remove('selected'));
          dayNode.classList.add('selected');
          memoryBox.classList.add('hidden');
        });
      }
      calendarGrid.appendChild(dayNode);
    }
  }

  renderCalendar(currentDate);
  document.getElementById('prev-month').addEventListener('click', () => { currentDate.setMonth(currentDate.getMonth() - 1); renderCalendar(currentDate); });
  document.getElementById('next-month').addEventListener('click', () => { currentDate.setMonth(currentDate.getMonth() + 1); renderCalendar(currentDate); });
}

// --- 9. Dino Game Engine ---
function initDinoGame() { 
  const canvas = document.getElementById('dino-game');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const scoreElement = document.getElementById('scoreVal');
  const overlay = document.getElementById('coupon-overlay');
  
  let dino = { x: 30, y: 110, width: 25, height: 25, dy: 0, gravity: 0.5, jumpPower: -8.5, grounded: false };
  let obstacles = [];
  let score = 0;
  let frame = 0;
  let gameActive = true;
  let couponUnlocked = false;

  function jump() {
    if (dino.grounded && gameActive) { dino.dy = dino.jumpPower; dino.grounded = false; }
    if (!gameActive && !couponUnlocked) { obstacles = []; score = 0; frame = 0; dino.y = 110; dino.dy = 0; gameActive = true; scoreElement.innerText = score; update(); }
  }

  canvas.addEventListener('mousedown', jump);
  canvas.addEventListener('touchstart', (e) => { e.preventDefault(); jump(); });

  function update() {
    if (!gameActive) return;
    requestAnimationFrame(update);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    dino.dy += dino.gravity;
    dino.y += dino.dy;
    if (dino.y + dino.height >= 135) { dino.y = 135 - dino.height; dino.dy = 0; dino.grounded = true; }

    ctx.fillStyle = "#e5e5e5"; ctx.fillRect(0, 135, canvas.width, 15);
    ctx.font = "26px Arial"; ctx.fillText("🦖", dino.x, dino.y + 22);

    if (frame % 130 === 0) { obstacles.push({ x: canvas.width, y: 110, width: 20, height: 25 }); }

    for (let i = 0; i < obstacles.length; i++) {
      let obs = obstacles[i];
      obs.x -= 2.5; 
      ctx.fillText("🌵", obs.x, obs.y + 22);

      if (dino.x + 10 < obs.x + obs.width - 10 && dino.x + dino.width - 15 > obs.x + 10 && dino.y + 10 < obs.y + obs.height && dino.y + dino.height - 10 > obs.y + 15) {     
          gameActive = false; ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.font = "18px Quicksand"; ctx.fillText("Game Over! Tap to retry", 50, 75);
      }
    }

    if (obstacles.length > 0 && obstacles[0].x < -30) {
      obstacles.shift(); score++; scoreElement.innerText = score;
      if (score === 28 && !couponUnlocked) {
        couponUnlocked = true; gameActive = false; overlay.classList.remove('hidden'); sendNotification("Reward Unlocked! 🍿", "You earned a Movie Night!");
      }
    }
    frame++;
  }
  update();
}

// --- 10. Birthday Cake Engine ---
function initBirthdayApp() { 
  const cake = document.getElementById('cake');
  const flame = document.getElementById('flame');
  const message = document.getElementById('bday-message');
  const canvas = document.getElementById('confetti-canvas');
  const bdayAudio = document.getElementById('bday-audio'); 
  const player = document.getElementById('music-player');
  const playPauseBtn = document.getElementById('play-pause-btn');
  const titleEl = document.getElementById('bday-title');
  const instEl = document.getElementById('cake-instructions');
  
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let wishMade = false;
  canvas.width = document.getElementById('app-content').clientWidth;
  canvas.height = document.getElementById('app-content').clientHeight;

  const particles = [];
  const colors = ['#ffea00', '#ff8fa3', '#ffb3c1', '#fbe3e8', '#ffccd5', '#ffffff'];

  player.classList.add('show'); 
  
  if (bdayAudio) {
    bdayAudio.load();
  }

  function createConfetti() {
    for (let i = 0; i < 150; i++) {
      particles.push({
        x: canvas.width / 2, y: canvas.height - 150, r: Math.random() * 6 + 2, dx: Math.random() * 14 - 7, dy: Math.random() * -15 - 5,
        color: colors[Math.floor(Math.random() * colors.length)], tilt: Math.random() * 10 - 10, tiltAngleInc: (Math.random() * 0.07) + 0.05, tiltAngle: 0
      });
    }
  }

  function drawConfetti() {
    requestAnimationFrame(drawConfetti);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, index) => {
      p.tiltAngle += p.tiltAngleInc; p.y += (Math.cos(p.tiltAngle) + 1 + p.r / 2) / 2; p.x += Math.sin(p.tiltAngle) * 2; p.dy += 0.3; p.x += p.dx; p.y += p.dy;
      ctx.beginPath(); ctx.lineWidth = p.r; ctx.strokeStyle = p.color; ctx.moveTo(p.x + p.tilt + p.r, p.y); ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r); ctx.stroke();
      if (p.y > canvas.height) particles.splice(index, 1);
    });
  }

  cake.addEventListener('click', () => {
    if (!wishMade) {
      wishMade = true; flame.classList.add('blown-out'); message.classList.add('show'); titleEl.style.opacity = '0'; instEl.style.opacity = '0';
      sendNotification("Happy Birthday! 🎉", "Your wish came true!");
      createConfetti(); drawConfetti(); 
      
      if (bdayAudio && bdayAudio.paused) {
        bdayAudio.play().catch(e => console.log(e));
        playPauseBtn.innerText = '⏸';
      }
    }
  });

  playPauseBtn.addEventListener('click', () => {
    if (bdayAudio.paused) { 
      bdayAudio.play().catch(e => alert("Could not play! Make sure 'Taylor Swift- The Moment I Knew.mp3' is named perfectly in your folder."));
      playPauseBtn.innerText = '⏸'; 
    } else { 
      bdayAudio.pause(); 
      playPauseBtn.innerText = '▶'; 
    }
  });
}

// --- 11. SPOTIFY APP ENGINE ---
function initSpotifyApp() { 
  const homeView = document.getElementById('spotify-home');
  const playlistView = document.getElementById('spotify-playlist-view');
  const backToHomeBtn = document.getElementById('sp-back-btn');
  const playlistTitleEl = document.getElementById('playlist-title');
  const playlistDescEl = document.getElementById('playlist-desc');
  const headerCoverEl = document.getElementById('playlist-header-cover');
  const tracklistContainer = document.getElementById('tracklist-container');
  
  const noteBtn = document.getElementById('sp-special-note-btn');
  const noteContent = document.getElementById('sp-special-note-content');

  const audio = document.getElementById('sp-audio');
  const playBtn = document.getElementById('sp-play');
  const prevBtn = document.getElementById('sp-prev');
  const nextBtn = document.getElementById('sp-next');
  const currentNameEl = document.getElementById('sp-current-name');
  const progressFill = document.getElementById('sp-progress');
  const currentTimeEl = document.getElementById('sp-current-time');
  const totalTimeEl = document.getElementById('sp-total-time');
  const volumeSlider = document.getElementById('sp-volume');

  audio.volume = volumeSlider.value;
  volumeSlider.addEventListener('input', (e) => { audio.volume = e.target.value; });

  const playlists = {
    "mix1": {
      name: "for you my love", description: "Dedicated to the love of my life.", coverClass: "cover-mix1", bgImage: "url('flvr.png')",
      tracks: [
        { title: "I Wanna Be Yours", artist: "Arctic Monkeys", file: "for you my love/Arctic Monkeys - I Wanna Be Yours.mp3" },
        { title: "505", artist: "Arctic Monkeys", file: "for you my love/Arctic Monkeys- 505.mp3" },
        { title: "Just the Way You Are", artist: "Bruno Mars", file: "for you my love/Bruno Mars - Just the Way You Are.mp3" },
        { title: "Double Take", artist: "dhruv", file: "for you my love/double take.mp3" },
        { title: "we fell in love in october", artist: "girl in red", file: "for you my love/girl in red - we fell in love in october.mp3" },
        { title: "Lovers Rock", artist: "TV Girl", file: "for you my love/Lovers Rock - TV Girl.mp3" },
        { title: "Make You Mine", artist: "PUBLIC", file: "for you my love/PUBLIC - Make You Mine (Put Your Hand in Mine) [Official Video].mp3" },
        { title: "Stargazing", artist: "Myles Smith", file: "for you my love/Stargazing.mp3" },
        { title: "I Love You So", artist: "The Walters", file: "for you my love/The Walters -- I Love You So.mp3" },
        { title: "This Side of Paradise", artist: "Coyote Theory", file: "for you my love/this_side_of_paradise_-_coyote_theory_(mp3.pm).mp3" },
        { title: "Those Eyes", artist: "New West", file: "for you my love/those eyes.mp3" },
        { title: "Tip Toe", artist: "HYBS", file: "for you my love/Tip Toe - HYBS.mp3" },
        { title: "Out Of My League", artist: "Fitz and The Tantrums", file: "for you my love/you are out of my league.mp3" }
      ]
    },
    "mix2": { 
      name: "chase atlantic", description: "Nothing but Chase Atlantic vibes.", coverClass: "cover-mix2", bgImage: "url('p5.png')",
      tracks: [
        { title: "23", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - 23 (Official Audio).mp3" },
        { title: "AMY", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - AMY (Official Visualizer).mp3" },
        { title: "Angeline", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - Angeline Visualizer.mp3" },
        { title: "Cassie", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - Cassie (Official Audio).mp3" },
        { title: "Consume", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - Consume feat. Goon Des Garcons (Official Audio).mp3" },
        { title: "DEMON TIME", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - DEMON TIME (Official Visualizer).mp3" },
        { title: "DIE FOR ME", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - DIE FOR ME (Official Lyric Video).mp3" },
        { title: "DISCONNECTED", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - DISCONNECTED (Official Visualizer).mp3" },
        { title: "DONT LAUGH", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - DONT LAUGH (Official Visualizer).mp3" },
        { title: "DOUBT IT", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - DOUBT IT (Official Lyric Video).mp3" },
        { title: "Drugs Money", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - Drugs Money (Official Audio).mp3" },
        { title: "FAVELA", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - FAVELA (Official Visualizer).mp3" },
        { title: "Into It", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - Into It (Official Audio).mp3" },
        { title: "Keep It Up", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - Keep It Up (Official Music Video).mp3" },
        { title: "MAMACITA", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - MAMACITA (Official Lyric Video).mp3" },
        { title: "MESS ME UP", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - MESS ME UP (Official Visualizer).mp3" },
        { title: "NIGHT CALLS", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - NIGHT CALLS (Official Visualizer).mp3" },
        { title: "Okay", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - Okay (Official Music Video).mp3" },
        { title: "Ozone", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - Ozone (Official Audio).mp3" },
        { title: "RICOCHET", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - RICOCHET (Official Music Video).mp3" },
        { title: "SWIM", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - SWIM (Official Music Video).mp3" },
        { title: "The Walls", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - The Walls (Official Audio).mp3" },
        { title: "Triggered", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - Triggered (Official Music Video).mp3" },
        { title: "Uncomfortable", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - Uncomfortable (Official Audio).mp3" },
        { title: "YOU", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - YOU (Official Lyric Video).mp3" },
        { title: "Dancer in the Dark", artist: "Chase Atlantic", file: "chase atlantic/Dancer in the Dark.mp3" },
        { title: "GREENGREENGREEN", artist: "Chase Atlantic", file: "chase atlantic/GREENGREENGREEN.mp3" },
        { title: "HEAVEN AND BACK", artist: "Chase Atlantic", file: "chase atlantic/Chase Atlantic - HEAVEN AND BACK.mp3" }
      ] 
    },
    "mix3": { 
      name: "taylor swift", description: "Taylor Swift on repeat.", coverClass: "cover-mix3", bgImage: "url('p6.png')", 
      tracks: [
        { title: "Dress", artist: "Taylor Swift", file: "taylor swift/Dress.mp3" },
        { title: "So It Goes...", artist: "Taylor Swift", file: "taylor swift/So It Goes....mp3" },
        { title: "Stargazing", artist: "Myles Smith", file: "taylor swift/SpotiDown.App - Stargazing - Myles Smith.mp3" },
        { title: "Call It What You Want", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Call It What You Want (Lyric Video).mp3" },
        { title: "cardigan", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - cardigan (1).mp3" },
        { title: "cardigan", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - cardigan.mp3" },
        { title: "Chloe or Sam or Sophia or Marcus", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Chloe or Sam or Sophia or Marcus (Official Lyric Video).mp3" },
        { title: "cowboy like me", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - cowboy like me (Official Lyric Video).mp3" },
        { title: "Daylight", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Daylight (Original Mix).mp3" },
        { title: "Delicate", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Delicate.mp3" },
        { title: "Fearless", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Fearless (Taylors Version) (Lyric Video).mp3" },
        { title: "Fresh Out The Slammer", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Fresh Out The Slammer (Official Lyric Video).mp3" },
        { title: "Glitch", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Glitch (Official Lyric Video).mp3" },
        { title: "Guilty as Sin", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Guilty as Sin (Official Lyric Video).mp3" },
        { title: "Holy Ground", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Holy Ground.mp3" },
        { title: "imgonnagetyouback", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - imgonnagetyouback (Official Lyric Video).mp3" },
        { title: "Lavender Haze", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Lavender Haze (Official Music Video).mp3" },
        { title: "long story short", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - long story short (Official Lyric Video).mp3" },
        { title: "Maroon", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Maroon (Official Lyric Video).mp3" },
        { title: "Message In A Bottle", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Message In A Bottle (Taylors Version) (From The Vault) (Lyric Video).mp3" },
        { title: "Midnight Rain", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Midnight Rain (Official Lyric Video).mp3" },
        { title: "Ruin The Friendship", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Ruin The Friendship (Lyric Video).mp3" },
        { title: "Slut", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Slut (Taylors Version) (From The Vault) (Lyric Video).mp3" },
        { title: "Snow On The Beach", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Snow On The Beach (Lyric Video) ft. Lana Del Rey.mp3" },
        { title: "State Of Grace", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - State Of Grace (Taylors Version) (Lyric Video).mp3" },
        { title: "Sweet Nothing", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Sweet Nothing (Official Lyric Video).mp3" },
        { title: "The Bolter", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - The Bolter (Official Lyric Video).mp3" },
        { title: "The Way I Loved You", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - The Way I Loved You (Taylors Version) (Lyric Video).mp3" },
        { title: "tis the damn season", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - tis the damn season (Official Lyric Video).mp3" },
        { title: "Wildest Dreams", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Wildest Dreams.mp3" },
        { title: "You Are In Love", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - You Are In Love (Taylors Version) (Lyric Video).mp3" },
        { title: "You Belong With Me", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - You Belong With Me.mp3" },
        { title: "Youre On Your Own, Kid", artist: "Taylor Swift", file: "taylor swift/Taylor Swift - Youre On Your Own, Kid (Official Lyric Video).mp3" },
        { title: "illicit affairs", artist: "Taylor Swift", file: "taylor swift/Taylor Swift illicit affairs (Official Lyric Video).mp3" }
      ] 
    },
    "mix4": { name: "random ahh mashup", description: "A random mashup just for fun.", coverClass: "cover-mix4", bgImage: "none", tracks: [{ title: "Song Five", artist: "Artist Name", file: "random ahh mashup/song5.mp3" }] }
  };

  let activePlaylistId = null; let playingPlaylistId = null; let playingTrackIndex = -1;     

  document.querySelectorAll('.playlist-card').forEach(card => {
    card.addEventListener('click', () => {
      activePlaylistId = card.getAttribute('data-playlist');
      playlistTitleEl.innerText = playlists[activePlaylistId].name; 
      
      const songCount = playlists[activePlaylistId].tracks.length;
      playlistDescEl.innerHTML = playlists[activePlaylistId].description + " &bull; " + songCount + " songs";
      
      headerCoverEl.className = "header-cover " + playlists[activePlaylistId].coverClass;
      
      // Apply Custom Backgrounds
      if (playlists[activePlaylistId].bgImage !== "none") {
        playlistView.style.backgroundImage = playlists[activePlaylistId].bgImage;
      } else {
        playlistView.style.backgroundImage = "none";
        playlistView.style.backgroundColor = "#0a0a0a";
      }

      homeView.style.display = 'none'; playlistView.classList.add('active');
      
      if(activePlaylistId === 'mix1') { noteBtn.classList.remove('hidden'); } else { noteBtn.classList.add('hidden'); }
      noteContent.style.display = 'none'; 
      renderTracks();
    });
  });

  noteBtn.addEventListener('click', () => {
    if (noteContent.style.display === 'block') { noteContent.style.display = 'none'; } else { noteContent.style.display = 'block'; }
  });

  backToHomeBtn.addEventListener('click', () => { playlistView.classList.remove('active'); setTimeout(() => { homeView.style.display = 'flex'; }, 150); });

  function renderTracks() {
    tracklistContainer.innerHTML = '';
    const currentTracks = playlists[activePlaylistId].tracks;
    if(currentTracks.length === 0) { tracklistContainer.innerHTML = `<div style="text-align:center; padding:20px; color:#999;">No songs added to this folder yet!</div>`; return; }

    currentTracks.forEach((track, index) => {
      const isThisTrackPlaying = (playingPlaylistId === activePlaylistId && playingTrackIndex === index);
      const isActuallyPlaying = (isThisTrackPlaying && !audio.paused);
      const row = document.createElement('div');
      row.className = 'track-item' + (isThisTrackPlaying ? ' track-playing' : '');
      row.innerHTML = `<div class="track-info-left"><div class="track-title">${track.title}</div><div class="track-artist">${track.artist}</div></div><div class="track-play-icon">${isActuallyPlaying ? '⏸' : '▶'}</div>`;
      row.addEventListener('click', () => { if (isThisTrackPlaying) { togglePlay(); } else { loadTrack(activePlaylistId, index); audio.play().catch(e => alert("Could not play! Make sure '" + track.file + "' exists.")); } });
      tracklistContainer.appendChild(row);
    });
  }

  function loadTrack(playlistId, index) {
    const pList = playlists[playlistId].tracks; if(pList.length === 0) return;
    playingPlaylistId = playlistId; playingTrackIndex = index;
    audio.src = pList[index].file; currentNameEl.innerText = pList[index].title + " - " + pList[index].artist;
    if (activePlaylistId === playingPlaylistId) { renderTracks(); }
  }

  function togglePlay() {
    if (audio.paused) {
      if (!audio.src || playingTrackIndex === -1) { if(!activePlaylistId) activePlaylistId = 'mix1'; loadTrack(activePlaylistId, 0); }
      audio.play().catch(e => console.log("Audio play error:", e));
    } else { audio.pause(); }
  }

  playBtn.addEventListener('click', togglePlay);
  
  nextBtn.addEventListener('click', () => { if(!playingPlaylistId) return; const currentTracks = playlists[playingPlaylistId].tracks; if(currentTracks.length > 0) { loadTrack(playingPlaylistId, (playingTrackIndex + 1) % currentTracks.length); audio.play(); } });
  
  prevBtn.addEventListener('click', () => { if(!playingPlaylistId) return; const currentTracks = playlists[playingPlaylistId].tracks; if(currentTracks.length > 0) { loadTrack(playingPlaylistId, (playingTrackIndex - 1 + currentTracks.length) % currentTracks.length); audio.play(); } });

  audio.addEventListener('play', () => { 
    playBtn.innerText = '⏸'; 
    if(activePlaylistId === playingPlaylistId) renderTracks(); 
  });
  
  audio.addEventListener('pause', () => { 
    playBtn.innerText = '▶'; 
    if(activePlaylistId === playingPlaylistId) renderTracks(); 
  });
  
  audio.addEventListener('ended', () => { nextBtn.click(); });

  audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
      progressFill.style.width = ((audio.currentTime / audio.duration) * 100) + '%';
      let currMins = Math.floor(audio.currentTime / 60); let currSecs = Math.floor(audio.currentTime % 60).toString().padStart(2, '0');
      currentTimeEl.innerText = currMins + ':' + currSecs;
      let totMins = Math.floor(audio.duration / 60); let totSecs = Math.floor(audio.duration % 60).toString().padStart(2, '0');
      totalTimeEl.innerText = totMins + ':' + totSecs;
    }
  });
}