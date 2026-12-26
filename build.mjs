import {writeFileSync as write,mkdirSync} from 'node:fs'
import rounds from './rounds.mjs'
const origin='https://quizcastparty.com', store='https://apps.apple.com/app/apple-store/id6763897054?pt=127555167&ct=quizcastparty&mt=8'
const bannerData=new URL(store).searchParams.toString().replaceAll('&','&amp;')
const quiz='/pub-quiz-questions/', guide='/play-quiz-on-tv/', faq='/#faq'
const svg=path=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`
const down=svg('M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 002 2h12a2 2 0 002-2v-4'), arrow=svg('M4 12h16m-7-7 7 7-7 7')
const brand='<a class="brand" href="/"><img src="/assets/icon.jpg" alt="" width="40" height="40">QuizCast</a>'
const cta=`<a class="button" href="${store}">${down} Download for iPhone</a>`
const foot=`<section class="end"><img src="/assets/icon.jpg" width="78" height="78" alt=""><h2>Bring your friends.<br>We’ll bring the questions.</h2><p>Three free TV games. Join a friend’s game for free.</p>${cta}<button class="scan">Scan a QR code</button></section>`
const urls=[]
function page(path,title,description,content,kind='WebPage',extra={}) {
 const url=origin+path
 const schema={'@context':'https://schema.org','@type':kind,name:kind==='SoftwareApplication'?'QuizCast':title,url,description,...extra}
 const rel=path==='/'?'./':'../'
 const html=`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title>
<meta name="description" content="${description}"><link rel="canonical" href="${url}"><meta name="apple-itunes-app" content="app-id=6763897054, affiliate-data=${bannerData}"><meta name="theme-color" content="#111113"><meta property="og:type" content="website"><meta property="og:site_name" content="QuizCast"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}/assets/share.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/icon.jpg"><link rel="apple-touch-icon" href="/assets/icon.jpg"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">${JSON.stringify(schema)}</script><script defer src="/play.js"></script></head>
<body><header>${brand}<nav><a href="${guide}">How to play</a><a href="${quiz}">Free quizzes</a><a href="${faq}">FAQ</a><a class="small" href="${store}">Get the app</a></nav><button class="menu" aria-label="Menu" aria-expanded="false">${svg('M3 8h18M3 16h18')}</button></header>
<main>${content}${foot}</main><footer>${brand}<div><a href="${guide}">TV setup</a><a href="${quiz}">Quiz questions</a><a href="mailto:nikolay.a.kalchev@gmail.com">Support</a><a href="https://apps.apple.com/app/id6763897054#privacyHeader">App Store privacy details</a><a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Terms</a></div><small>© 2026 Nikolay Kalchev</small></footer>
<dialog aria-labelledby="qrTitle"><button class="close" aria-label="Close">×</button><h2 id="qrTitle">Get QuizCast</h2><img width="220" height="220" src="/assets/store.svg?v=2" alt="QR code for QuizCast on the App Store"><p>Scan with your iPhone or iPad camera.</p><a href="${store}">Open the App Store ↗</a></dialog></body></html>`
 mkdirSync('docs'+path,{recursive:true})
 write('docs'+path+'index.html',html.replaceAll('href="/','href="'+rel).replaceAll('src="/','src="'+rel))
 urls.push(url)
}
const game=(i,hero=false)=>`<section class="game${hero?' stage':''}" data-round="${i}" aria-label="${rounds[i][0]} quiz">
<div class="tv"><div class="screen"><div class="hud"><span><i></i>${rounds[i][0]}</span><span class="progress">Question 1 of 5</span></div>
<div class="playarea"><h2 class="question" aria-live="polite">${rounds[i][1][0][0]}</h2><div class="answers"></div>
<div class="feedback" aria-live="polite"></div><button class="advance" hidden>Next question</button></div>
${hero?'<div class="planet" aria-hidden="true"><div></div></div>':''}</div></div>
${hero?`<div class="handset" aria-hidden="true"><div class="glass"><div class="notch"></div><div class="phonehead">QuizCast</div><div class="meter"></div><strong></strong><div class="buttons"></div><span>Choose your answer</span></div></div>`:''}
<noscript><p>Enable JavaScript to play or <a href="${quiz}#print">read the questions and answers</a>.</p></noscript></section>`
const faqs=[
['What do we need to play on TV?',`An iPhone or iPad running iOS or iPadOS 17 or later for each player, the QuizCast app and a compatible TV. The host can use AirPlay Screen Mirroring or a supported wired video connection. <a href="${guide}">See the setup guide.</a>`],
['Does everyone need to pay?','No. Joining a game is free. The host can finish three built-in TV games for free. A one-time lifetime unlock lets you keep hosting built-in quizzes. Custom AI rounds use separate credits.'],
['Can I try it by myself?','Yes. Try five solo questions on your phone, or start a TV game on your own. A solo phone round keeps all three free TV games available.'],
['Can we make a quiz about our favourite team?','Yes. Enter a topic on the home screen and choose your quiz settings. Each AI-generated round costs one credit. AI questions can contain mistakes, so leave a little room for debate.'],
['Can friends join with Android phones?','QuizCast currently supports iPhone and iPad. Anyone can play the sample quizzes on this website in a browser.'],
['Why can’t I see my friend’s game?',`Keep the host’s lobby open and the devices nearby. Enable Wi-Fi and Bluetooth, allow Local Network access for QuizCast, then refresh Join Game. <a href="${guide}#help">More troubleshooting tips.</a>`]]
page('/','QuizCast – Play a Pub Quiz on TV with iPhone and iPad','Turn your TV into a trivia game. Host with AirPlay, answer on nearby iPhones or iPads and see scores on the big screen. Try a free five-question round.',
`<div class="hero"><h1>Quiz night.<br>On the big screen.</h1><p>Questions on your TV. Everyone answers on their own phone.</p>
<div class="actions">${cta}<a class="try" href="#play">${svg('M7 4L20 12 7 20Z')} Try a round</a></div>
<small>iPhone &amp; iPad · 3 free TV games · No subscription</small></div>
<div id="play">${game(0,true)}</div>
<div class="caption">Interactive preview · Pick an answer to play</div>
<section class="story"><h2>Everyone gets to play.<br>Even the host.</h2>
<div class="steps">${[['01_home','Pick a topic','Choose a ready-made round or spend a credit to create one about a topic your friends love.'],['02_tv','Connect your TV','Open Screen Mirroring and choose your AirPlay display, or plug in a compatible video cable.'],['04_answer','Play together','Friends tap Join Game on their own device. You answer too, while the TV keeps score.']].map(([img,t,d])=>`<article><h3>${t}</h3><p>${d}</p><img loading="lazy" src="/assets/${img}.webp" alt="QuizCast app – ${t}"></article>`).join('')}</div>
<a class="more" href="${guide}">How to set up a TV game ${arrow}</a></section>
<section class="promo"><div><h2>Got five minutes?</h2><p>Play four free rounds here, or read the questions aloud at your next pub quiz.</p><a class="more" href="${quiz}">Play the free quizzes ${arrow}</a></div><div class="stack" aria-hidden="true"><b>?</b><b>?</b><b>?</b></div></section>
<section class="faq" id="faq"><h2>Questions?</h2>${faqs.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`, 'SoftwareApplication',{operatingSystem:'iOS 17 or later, iPadOS 17 or later',applicationCategory:'GameApplication',downloadUrl:store,image:origin+'/assets/icon.jpg',offers:{'@type':'Offer',price:'0',priceCurrency:'USD',description:'Free download with optional in-app purchases'}})
page(quiz,'20 Free Pub Quiz Questions and Answers | QuizCast','Play four free pub quiz rounds about general knowledge, geography, food and animals. Reveal the answers or print the questions for your quiz night.',
`<div class="intro"><h1>Free pub quiz<br>questions &amp; answers.</h1><p>Four rounds. Five questions each. Play here or <a href="#print">jump to the host’s sheet</a>.</p></div>
<div class="rounds"><div class="picks">${rounds.map(([name],i)=>`<button aria-pressed="${i===0}">${name}</button>`).join('')}</div>${rounds.map((_,i)=>game(i)).join('')}</div>
<section id="print" class="article"><button class="print">Print quiz</button><h2>Host’s sheet</h2><p>Read each question aloud. Award one point per correct answer. The highest total out of 20 wins.</p>
${rounds.map(([name,list],i)=>`<h3>Round ${i+1} · ${name}</h3>${list.map(([q,a,c,e],j)=>`<details><summary>${j+1}. ${q}</summary><p><strong>${a[c]}.</strong> ${e}</p></details>`).join('')}`).join('')}
<a class="more" href="${guide}">Let the TV host your next game ${arrow}</a></section>`)
page(guide,'How to Play a Quiz on TV with iPhones and AirPlay | QuizCast','Connect your iPhone to a TV, host a QuizCast trivia game and invite nearby players. Includes AirPlay, HDMI and Local Network troubleshooting.',
`<div class="intro"><h1>How to play a quiz<br>on your TV.</h1><p>Use your iPhone as a quiz host and let everyone answer on their own iPhone or iPad. An AirPlay TV or a compatible HDMI connection is enough.</p></div>
<div class="article guide">
<section class="setup" id="setup">
<h2>Can I play on my TV?</h2>
<p>On the host’s iPhone or iPad, open Control Centre and tap Screen Mirroring. What do you see?</p>
<details name="setup"><summary>My TV is listed</summary><p>Tap the TV name and enter the code if one appears. When you see the iPhone or iPad screen on the TV, open <a href="${store}">QuizCast</a> and host a game. Only the host needs to mirror.</p></details>
<details name="setup"><summary>My TV is missing</summary><p>Check that both devices are on the same Wi-Fi and look for AirPlay in the TV settings. If the TV only supports Chromecast, try a compatible HDMI adapter instead. You can also <a href="${quiz}">play a sample round here</a> while you check.</p></details>
<details name="setup"><summary>I’m using an HDMI cable</summary><p>Switch the TV to the HDMI input you plugged into. Check that the host’s Home Screen appears. If it stays blank, confirm that the adapter supports video. Once connected, open <a href="${store}">QuizCast</a> on the host device.</p></details>
<details name="setup"><summary>The TV works but friends can’t join</summary><p>Keep the host in the lobby. Each friend opens QuizCast and taps Join Game on their own iPhone or iPad. They can leave Screen Mirroring off. <a href="#join">Check Local Network access</a> if the lobby is missing.</p></details>
</section>
<h2>1. Choose a host</h2><p>Have everyone <a href="${store}">download QuizCast</a>. Only the host connects to the TV. Choose a category, tap Host and pick your game settings. Built-in categories let you play without AI credits.</p>
<h2>2. Put the quiz on TV</h2><p>Connect the host device and your AirPlay-compatible TV or Apple TV to the same Wi-Fi network. Open Control Centre, tap <strong>Screen Mirroring</strong> (two overlapping rectangles) and select the display. Enter the code shown on the TV if prompted, then return to QuizCast.</p><p>For a wired setup, use a video adapter or cable compatible with the host device. Select the corresponding HDMI input on the TV.</p>
<h2>3. Invite everyone to the lobby</h2><p>Leave the host’s lobby open. On each nearby device, tap <strong>Join Game</strong>, allow Local Network access and select the host. Check that the players are listed before starting. You can also start a TV game by yourself.</p>
<img src="/assets/tv01_lobby.webp" alt="Example of the QuizCast lobby on TV before a game starts">
<h2>4. Play a round</h2><p>Read the question on TV and tap your answer on your own device before time runs out. The host plays too. When you’re finished, choose Stop Mirroring in Control Centre.</p>
<img loading="lazy" src="/assets/tv02_question.webp" alt="A QuizCast question and four possible answers displayed on TV">
<h2 id="help">Having trouble connecting?</h2>
<h3>The TV isn’t on the list</h3><p>Check that AirPlay is enabled on the TV and both devices are on the same Wi-Fi. Choose Screen Mirroring in Control Centre. The audio picker only sends sound. See <a href="https://support.apple.com/en-us/102661">Apple’s mirroring guide</a>.</p>
<h3>The TV is connected but the lobby is missing</h3><p>Update QuizCast on every device. Stop mirroring, reconnect from Control Centre and return to the host setup. If you’re using a cable, check that it supports video.</p>
<h3 id="join">A friend can’t find my game</h3><p>Turn on Wi-Fi and Bluetooth. In Settings → Privacy &amp; Security → Local Network, allow QuizCast on each device. Avoid isolated guest networks and refresh the list with the host still in the lobby.</p><p>Still stuck? <a href="mailto:nikolay.a.kalchev@gmail.com">Email support</a> with your iPhone model, iOS version and TV setup.</p>
<a class="more" href="${quiz}">Try a quiz in your browser ${arrow}</a></div>`)
write('docs/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n')
write('docs/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(u=>'<url><loc>'+u+'</loc></url>').join('')+'</urlset>')
write('docs/play.js','const rounds='+JSON.stringify(rounds)+';\n'+(await import('node:fs')).readFileSync('play.js','utf8'))
