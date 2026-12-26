export const homeStyle = `body>footer{display:none}
body{display:block!important}
 :where(#top,#top *:not(svg,svg *)){all:revert}
@font-face{font-family:I;font-style:normal;src:url(/home-ania/6219bc4bfdfc5d.woff2)}

*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:92px}
body{margin:0;font:16px/1.53 I,sans-serif}

a{color:inherit;text-underline-offset:5px}
a:hover{color:var(--home-accent)}
header,nav,.row,.rail,.controls{display:flex;align-items:center;justify-content:space-between;gap:2vw}
header{padding:14px 4vw;background:#fbf8f1;position:sticky;top:0;z-index:5;border-bottom:1px solid var(--line)}
header a,.btn,.outline{text-decoration:none}
.logo{font:36px F;letter-spacing:-2px}
.logo i,h1 i,h2 i{color:var(--home-accent)}
nav{font-size:15px}
.btn,.outline,button{font:15px I;display:inline-block;padding:13px 22px;background:var(--home-accent);color:white;border-radius:40px;border:1px solid transparent;cursor:pointer}
.btn:hover,button:hover{background:#2d6a4f;color:white}
.outline{background:none;color:inherit;border-color:currentColor}
h1,h2,h3,blockquote{font:400 clamp(38px,4vw,82px)/1.07 F;letter-spacing:-.045em;margin:12px 0 22px}
h1{font-size:clamp(54px,6.45vw,124px);line-height:.98}
h3{font-size:30px}
small,.tag{font:12px I;letter-spacing:.15em;text-transform:uppercase;color:var(--home-accent)}
img{width:100%;object-fit:cover;display:block}

.cover{position:relative;margin:1.6vw 3vw 0;height:clamp(465px,39vw,760px);isolation:isolate;overflow:hidden;background:#59483a}
.cover img,.cover:after{position:absolute;inset:0;height:100%;z-index:-2}
.cover img{opacity:0;transition:opacity .65s}
.cover img.on{opacity:1}
.cover:after{content:'';z-index:-1;background:linear-gradient(90deg,#211710b8,transparent 76%),linear-gradient(0deg,#241a124d,transparent 35%)}
.lead{position:absolute;left:5%;top:50%;transform:translateY(-50%);color:white}
.lead small,.lead i{color:#ffebc9}
.lead p{font-size:19px;margin:22px 0 30px}
.lead .btn{background:#fffaf0;color:#36251e}
.controls{position:absolute;right:3%;bottom:6%;color:white;gap:10px}
.controls span{margin-right:10px;text-shadow:0 1px 5px #000}
.controls button{padding:0;width:44px;height:44px;background:#30241966;border-color:#fff9;font-size:21px}
.controls button:hover{background:#2d6a4f}
.rail{margin:0 3vw;padding:22px 4%;border-bottom:1px solid var(--line)}
.rail span:before{content:'✳';margin-right:12px;color:var(--home-accent)}

section,footer{padding:5vw 7vw}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:4vw 3vw;margin-top:32px}
article{display:flex;flex-direction:column}
article img{aspect-ratio:1.85;transition:transform .35s}
article>a:first-child{overflow:hidden}
article img:hover{transform:scale(1.035)}
article h3{margin:20px 0 0;font-size:38px}
article p{flex:1;margin:10px 0 18px}
article br{display:none}
article p a{display:block;margin-top:12px;color:var(--home-accent)}
article .row{padding:9px 0;border-top:1px solid var(--line)}
article .btn{margin-top:16px;align-self:start;font-size:12px;letter-spacing:.08em}
b{white-space:nowrap}
article:nth-child(2){padding-top:4vw}
article:nth-child(odd){padding-bottom:4vw}

.split{display:grid;grid-template-columns:1fr 1fr;background:#efe5d7}
.copy{padding:6vw 7vw;align-self:center}
.split img{height:100%;max-height:650px}
.three{grid-template-columns:repeat(3,1fr);gap:2vw}
.three>div{border-top:1px solid #bc9e82;padding:16px 0}
.three a,.copy a:not(.btn){color:var(--home-accent)}
blockquote{font-size:22px;line-height:1.38;letter-spacing:-.02em;margin-bottom:16px}
.dark{background:#f4e4dc}
#dove{background:#eeeadd}
details{border-bottom:1px solid var(--line);padding:21px 0}
summary{cursor:pointer;font:23px F;list-style:none}
summary::-webkit-details-marker{display:none}
summary:after{content:'+';float:right;color:var(--home-accent)}
details[open] summary:after{content:'−'}
footer{text-align:center;background:#733b2c;color:#fff4df}
footer small,footer a:hover{color:#ffdbaf}
footer .btn{background:#fff4df;color:#733b2c}
footer a{margin:6px}
hr{border:none;border-top:1px solid #ffffff44;margin:30px 0}

@media(max-width:900px){nav{font-size:13px}
.rail{display:grid;grid-template-columns:1fr 1fr}
.three{grid-template-columns:1fr 1fr}
.logo{font-size:29px}
header .btn{font-size:13px;padding:10px}
}

@media(max-width:720px){header{flex-wrap:wrap}
nav{width:100%;order:3}
html{scroll-padding-top:113px}
.cover{height:500px}
.lead{top:43%}
.lead p{font-size:16px;max-width:85%}
.rail{font-size:13px;padding:16px 0}
.rail span:before{margin-right:4px}
.grid,.split{grid-template-columns:1fr}
.grid{gap:28px}
article:nth-child(n){padding:0}
section,.copy,footer{padding:40px 6vw}
.split img{max-height:330px}
h1{font-size:12vw}
.controls{bottom:4%}
.three{gap:8px}
summary{font-size:19px}
}

@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important}
}

#camere article:nth-child(n){padding:0;min-width:0}
#camere article>a:first-child{display:block;flex:none}
#camere article img{aspect-ratio:1.33}
#camere article .row{gap:6px}
#camere article .btn{width:100%;text-align:center;padding:13px 5px}

@media(min-width:901px){#camere{padding-inline:3vw}
#camere .grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:1.5vw}
#camere article{display:grid;grid-template-rows:auto auto 1fr repeat(3,auto) auto}
#camere article .btn{grid-row:7;align-self:end}
#camere article h3{font-size:clamp(27px,2.4vw,40px)}
#camere article p{font-size:clamp(14px,1.08vw,17px)}
#camere article .row{font-size:clamp(12px,.96vw,16px)}
#camere article .btn{font-size:clamp(10px,.87vw,14px)}
}

@supports(grid-template-rows:subgrid){@media(min-width:901px){#camere .grid{row-gap:0}
#camere article{grid-row:span 7;grid-template-rows:subgrid}
#camere article .row{align-self:stretch}
}
}
@font-face{font-family:A;src:url(/home-ania/b9663ceea4e706.woff2)}

body{--home-accent:#007954;--line:#e7e2d6;background:#f9f6f1;color:#3a3a35;font-size:17px}

header{background:#fffcf6;padding:16px 4%;gap:16px}
nav{font:400 clamp(17px,1.33vw,24px) A;gap:2.1vw;color:#1f3d2f}
nav a:hover{text-decoration:underline}

.logo{font:clamp(28px,2.4vw,44px) A;letter-spacing:-.03em;color:#007954;text-align:center}
.logo small{display:block;border-top:1px solid #bcb7aa;padding-top:4px;margin-top:3px;font:600 11px I;letter-spacing:.23em;color:#5f5a50}

.btn,.outline{font:600 17px I;border-radius:7px}
.btn:hover,button:hover,.controls button:hover{background:#2d6a4f;color:white}

h1,h2,h3,summary,#camere article h3{font-family:A;color:#1f3d2f;letter-spacing:-.035em}
h2{font-size:clamp(32px,3vw,60px)}
h3{font-size:26px}
blockquote{font:21px/1.45 I;letter-spacing:0}

.intro{display:grid;grid-template-columns:48% 52%;align-items:center;margin:2vw 4vw 0;background:#f5efe4}
.intro>div:first-child{padding:7% 9%}
.intro small{font-size:14px;font-weight:600}
.intro h1{font-size:clamp(38px,4.1vw,80px);margin:18px 0;line-height:1.12}
.intro h1 span{color:#007954}
.intro p{font-size:clamp(18px,1.4vw,27px);margin:20px 0 30px}
.intro p strong{color:#1f3d2f}

.gallery{position:relative;aspect-ratio:4/3;background:#e8f0ea}
.gallery img{position:absolute;inset:0;height:100%;object-fit:contain;opacity:0;transition:opacity .4s}
.gallery img.on{opacity:1}
.controls{bottom:12px;right:12px;gap:6px}
.controls button,.controls span{background:#fffdf7;color:#1f3d2f;text-shadow:none;border:0}
.controls span{padding:8px 14px;border-radius:40px;font-size:15px;margin:0}

.rail{margin:0 4vw;background:#e8f0ea;border:none;gap:12px;padding:20px 3%;color:#1f3d2f;font-size:clamp(15px,1.23vw,22px)}
.rail span:before{content:none}
.rail a{font-weight:inherit}
.rail a:after{content:' ↓';color:#007954}

#camere{padding:3vw 4vw}
#camere article img{aspect-ratio:4/3;object-fit:contain}
#camere article img:hover{transform:none}
#camere article h3{font-size:clamp(26px,2vw,40px);color:#007954}
#camere article p{font-size:16px}
#camere article .row{font-size:15px}
#camere article .btn{font-size:14px;letter-spacing:.015em}

.soft,.dark{background:#e8f0ea}
.soft{padding:4vw 7vw;gap:6vw;align-items:center;grid-template-columns:1.2fr 1fr}
.soft .copy{padding:0}
.soft .copy+div{border-left:1px solid #aebfb4;padding-left:4vw}
.three>div{border-color:#9bb8a4;scroll-margin-top:100px}
#dove{background:#f5efe4}
summary{font:600 21px I}
footer#contatti{background:#e2ece4;color:#007954}
#contatti h2,#contatti h3,#contatti small,#contatti a{color:#007954}
footer .btn{color:#007954;background:white}

@media(max-width:1240px){header{flex-wrap:wrap}
nav{order:3;width:100%}
html{scroll-padding-top:145px}
.rail{display:grid;grid-template-columns:1fr 1fr}
}

@media(max-width:900px){.intro,.soft{grid-template-columns:1fr}
.intro h1{font-size:7vw}
.soft .copy+div{padding:0;border:0}
nav{overflow:auto;white-space:nowrap;gap:20px;font-size:17px}
.logo{font-size:24px}
header .btn{font-size:14px}
#camere,.soft{padding:34px 5%}
.rail{font-size:14px}
.intro>div:first-child{padding:6%}
.intro p{margin:10px 0 16px}
.controls button{width:37px;height:37px}
}

@media(min-width:901px){.intro{grid-template-columns:43% 57%}
.intro>div:first-child{padding-inline:6%}
.intro h1{font-size:clamp(34px,3.98vw,80px)}
}
.gallery,#camere article>a:first-child{border-radius:12px;overflow:hidden}
.intro{border-radius:12px 12px 0 0}
.rail{border-radius:0 0 12px 12px}
@media(min-width:901px){.intro{grid-template-columns:46% 54%}
.intro>div:first-child{padding:5% 6%}
.intro small{font-size:clamp(15px,1.18vw,22px)}
.intro h1{font-size:clamp(38px,4.7vw,92px);line-height:1.13;margin:1.6vw 0;text-wrap:balance}
.intro p{font-size:clamp(20px,1.66vw,34px);line-height:1.42;margin:1.6vw 0 2vw}
.intro .btn{font-size:clamp(17px,1.35vw,25px)}
}
.gallery img{object-fit:cover;transition:opacity 2000ms ease-in-out}

header .contact{color:#007954;white-space:nowrap;padding:12px 18px}
.contact:hover{background:#e8f0ea}

.rail>*{display:flex;align-items:center;gap:10px}
.rail svg,.house svg{color:#007954;flex:none}
.rail a:after{display:none}
.rail a{text-decoration-thickness:1px}

.roomhead,.house,.rating{display:flex;align-items:center;gap:12px}
.roomhead{justify-content:space-between;margin-bottom:12px;flex-wrap:wrap}
.roomhead h2{margin:0}
.rating{text-decoration:none;color:#1f3d2f;font-weight:600}
.rating span{letter-spacing:2px;color:#946e31}
.rating:hover{text-decoration:underline}

#camere article p{display:flex;flex-direction:column;justify-content:space-between;gap:16px}
#camere article p a{align-self:start;margin:0}

.split.soft{background:#f5efe4}
.house{margin-bottom:20px}
.soft h2 em{font-style:normal;color:#007954}
.soft .copy p{max-width:57ch}
.soft .copy p:last-child{font-size:1.13em;font-style:italic;color:#1f3d2f}
.soft .copy+div{border-color:#cfc6af}
.soft .outline{color:#007954}

@media(max-width:900px){.rail>*{font-size:14px;gap:5px}
.rail svg{width:21px}
header .contact{font-size:14px;padding:10px}
}

footer a[href^="tel:"]{white-space:nowrap}
footer .btn:hover{background:#e8f0ea;color:#1f3d2f}
body{--line:#DBDEE6}
body,header,.intro{background:#fff}
.rail,.gallery{background:#F2F8F6}
#casa.split.soft,#dove{background:#DBE0E4;color:#202925}
#casa .outline,#casa small,#dove small,#dove .copy a:not(.btn),#casa .house svg{color:#004B35}
#casa .copy+div{border-color:#87938E}
#casa{scroll-margin-top:6vh}
#recensioni{background:#F2F8F6}
.soft .copy+div{border-color:#DBDEE6}
#contatti hr{border-color:#00795440}
#casa.split.soft,#dove,#recensioni,.rail{background:#fff;color:#3a3a35}
.rail{border-bottom:1px solid #c9dbd3}
.rail svg,#casa .house svg,#casa .outline,#casa small,#dove small,#dove .copy a:not(.btn){color:#007954}
#casa,#recensioni,#dove{position:relative}
#casa:before,#casa:after,#recensioni:before,#dove:before,#dove:after{content:"";position:absolute;left:4%;right:4%;top:0;height:1px;background:#ccdcd4}
#casa:after,#dove:after{top:auto;bottom:0}
#casa{padding-block:clamp(54px,7vw,125px)}
#casa .copy+div{border-color:#ccdcd4}
#casa .house:after{content:"";width:54px;height:2px;background:#007954}
#casa .copy p:last-child{color:#1f3d2f}
#recensioni .three>div{border-color:#ccdcd4}

header .contact{display:flex;align-items:center;gap:7px;padding:8px 0;border:none;background:none}
header .contact:hover{text-decoration:underline;background:none}
.contact svg{width:24px}
.intro .btn{border-radius:8px;padding:14px 24px}

#camere article .btn,footer .btn,footer .outline{background:transparent;color:#007954;border:0;border-top:1px solid #d5e4dc;border-radius:0;text-align:left;padding:13px 0;font-weight:600}
#camere article .btn:after{content:" ↗"}
footer .btn,footer .outline{color:#007954;border:0;text-decoration:underline}
#contatti a:hover{background:none;color:#00543b}
.maplink{color:#007954}

#dock{position:fixed;bottom:22px;right:22px;z-index:12;display:flex;gap:12px}
#dock>*{display:grid;place-items:center;box-shadow:0 3px 16px #163c302e;border:1px solid #cfe0d8;border-radius:50%;width:56px;height:56px;padding:0;background:white;color:#007954}
#dock button{background:#25D366;color:white;border:0}
#dock>*:hover{transform:translateY(-2px)}

#chat{position:fixed;inset:auto 22px 90px auto;margin:0;width:min(385px,94vw);padding:24px;border:1px solid #dbe8df;border-radius:18px;box-shadow:0 8px 40px #113c3026;color:#193e31;max-height:calc(100dvh - 110px);overflow:auto}
#chat::backdrop{background:#142c2425}
#chat form{display:grid;gap:14px}
#chat h3{margin:0;font:600 23px I}
#chat label{display:grid;gap:4px}
#chat input{width:100%;min-width:0;padding:10px;font:16px I;border:1px solid #b5cfc4;border-radius:7px;background:white;color:#193e31}
#chat .close{position:absolute;right:10px;top:10px;padding:6px 12px;color:#007954;background:white;font-size:23px}
#chat p{margin:0;font-size:14px}
#chat button[type=submit]{border-radius:8px;font-size:16px}
footer{padding-bottom:100px}
@media(max-width:600px){#chat{right:3vw}
#dock{bottom:15px;right:15px}
}

header .contact svg{color:#25D366}
@media(min-width:1250px){
body{max-width:1920px;margin:0 auto;font-size:19px}

header{padding:18px 3%;gap:16px}
.logo{font-size:clamp(34px,2.7vw,46px)}
.logo small{font-size:13px}

nav{font-size:clamp(17px,1.35vw,22px);gap:clamp(14px,1.65vw,30px)}
header .contact{font-size:19px}

.intro{margin:24px 3% 0;grid-template-columns:49% 51%}
.intro>div:first-child{padding:24px 5%}

.intro h1{font-size:clamp(54px,4.7vw,80px);margin:22px 0}
.intro small{font-size:18px}
.intro p{font-size:clamp(23px,1.7vw,30px);margin:24px 0 30px}
.intro .btn{font-size:21px;padding:16px 27px}

.rail{margin:0 3%;padding:24px 1%;font-size:clamp(17px,1.24vw,21px)}

section,#camere,#casa,footer{padding:48px 3%}
#camere{padding-top:34px}
#camere .grid{gap:0 24px;margin-top:24px}

h2{font-size:clamp(38px,3vw,49px)}
h3{font-size:30px}

#camere article h3{font-size:32px}
#camere article p{font-size:18px}
#camere article .row{font-size:17px}
#camere article .btn{font-size:16px}

#casa{gap:60px;padding-block:54px}
.soft .copy+div{padding-left:48px}
.three{gap:22px 38px;margin-top:26px}
.three>div{padding:10px 0}

#dove .copy{padding:42px 6%}
#dove iframe{min-height:390px!important}
summary{font-size:23px}
details{padding:16px 0}
footer{padding-bottom:80px}
footer#contatti{box-shadow:0 0 0 100vmax #e2ece4;clip-path:inset(0 -100vmax)}
small{font-size:14px}

}

.gallery .marker{opacity:0;transition:opacity 2000ms ease-in-out}
.gallery img.on+.marker{opacity:1}
#info .three>div{display:flex;flex-direction:column;padding-top:22px}
#info h3{margin:16px 0 12px}
#info .three p{margin:0 0 20px}
#info strong{display:block;color:#1f3d2f;font-weight:600;margin-bottom:10px}
#info .three a{margin-top:auto;align-self:start}
#recensioni{background:#E2ECE4}
#recensioni h2{clear:both}
#recensioni>small{display:inline-block;margin-top:8px}
#recensioni .stars{color:#936920;letter-spacing:2px}
#dock>*{width:64px;height:64px}
#dock svg{width:37px;height:37px}
#chat{bottom:100px;max-height:calc(100dvh - 120px)}
@media(min-width:901px){#dove{container-type:inline-size}
#dove .copy{padding-left:7vw;text-align:left}
}
@media(min-width:1250px){#dove .copy{padding-left:3cqw}
#dove> .copy h2,#dove> .copy small{margin-left:0;text-align:left}
}
#dove{text-align:left}
#dove .location-grid{display:grid;grid-template-columns:1fr 1.15fr;gap:5%;align-items:start}
#dove .location-text p:first-child{margin-top:0}
#dove .location-text a{color:#007954}
@media(max-width:900px){#dove .location-grid{grid-template-columns:1fr;gap:20px}
}
#testoNav b{font-weight:600;color:inherit;white-space:normal}
#casa::after{display:none}
#info .three>div{border-top-color:transparent}
#hamb,.roomtiles{display:none}
@media(max-width:900px){html{scroll-padding-top:82px}
 .desktopCopy{display:none}
#recensioni{background:#F1F6EF}
body{font-size:16px;line-height:1.55;background:white}

header{display:flex;flex-wrap:wrap;padding:10px 5%;gap:0;align-items:center}

.logo{font-size:27px}
.logo small{font-size:9px;letter-spacing:.28em;margin-top:3px;padding-top:3px}

#hamb{display:flex;align-items:center;gap:9px;background:transparent;color:#007954;font:600 16px I;padding:12px 0}

#navlinks,header .contact{display:none}
header.open #navlinks{display:grid;grid-template-columns:1fr;width:100%;order:3;gap:0;max-height:52vh;overflow:auto}
#navlinks a{padding:10px 0;border-top:1px solid #dfe8e2;font:17px I}
header.open .contact{display:flex;order:4}

.intro{display:flex;flex-direction:column;margin:0;background:white;gap:0}

.gallery{order:-1;position:relative;width:100%;aspect-ratio:4/3;touch-action:pan-y pinch-zoom;border-radius:0}

.intro>div:first-child{width:100%;padding:20px 4% 18px;text-align:center}
.intro small{display:none}
.intro h1{font-size:clamp(29px,8.35vw,46px);margin:0 0 10px;line-height:1.12}
.intro h1+div{font-size:17px!important}
.intro p{font-size:14px;line-height:1.4;margin:12px auto 16px}
.intro p strong{font-size:16px}
.intro .btn{width:92%;max-width:370px;padding:13px;font-size:17px}

.rail{display:grid;grid-template-columns:1fr 1fr;gap:14px 10px;margin:0 5%;padding:15px 0;border-top:1px solid #d5e4dc}
.rail>*{font-size:14px;gap:7px;line-height:1.35}
.rail a{ text-underline-offset:2px}
.rail svg{width:21px}

section,#camere,#casa,#info,#recensioni,#dove,#faq,footer{padding:32px 5%}

h2,#camere h2{font-size:clamp(25px,6.6vw,36px);line-height:1.14;margin:0 0 14px}
h3{font-size:22px}

.roomhead{display:block;margin-bottom:18px}
.rating{font-size:15px;gap:8px}
.roomtiles{display:grid;grid-template-columns:1fr 1fr;gap:22px 14px}
#camere .grid{display:none}
.roomtile{background:white;color:#243b32;text-align:left;padding:0;border:none;border-radius:0;min-width:0}
.roomtile img{border-radius:11px;width:100%;aspect-ratio:4/3}
.roomtile span{display:block;font:clamp(18px,5vw,25px) A;color:#007954;margin:10px 0 4px;letter-spacing:-.04em}
.roomtile i{float:right;font:16px I}
.roomtile small{font:14px I;text-transform:none;letter-spacing:0;color:#46564e}
.roomtile b{display:block;font:600 16px I;margin-top:5px}

#roomdetails{width:min(94vw,480px);max-width:96vw;max-height:90dvh;padding:0;border:none;border-radius:16px;color:#213b31}
#roomdetails::backdrop{background:#10291fb0}
#roomcontent{padding:0 18px 22px}
#roomcontent img{width:calc(100% + 36px);margin-left:-18px}
#roomcontent h3{margin:18px 0 10px}
#roomcontent .row{padding:10px 0;border-top:1px solid #dae4dc;font-size:15px}
#roomcontent .btn{width:100%;margin-top:15px;text-align:center;font-size:14px}
#exitroom{position:absolute;right:10px;top:10px;background:white;color:#007954;padding:0;width:44px;height:44px;font-size:28px}

#casa,.three,#dove .location-grid{display:grid;grid-template-columns:1fr;gap:20px}
#casa .copy{padding:0}
#casa .copy+div{padding:20px 0 0;border-left:none;border-top:1px solid #dae4dc}
#info .three{margin:0;gap:4px}
#info .three>div{padding:15px 0;scroll-margin-top:0}
#info .three p{margin-bottom:10px}
#recensioni .three{margin-top:16px;gap:6px}
#recensioni blockquote{font-size:18px}
#recensioni .three>div{padding:10px 0}
#dove iframe{min-height:240px!important}
summary{font-size:18px;display:flex;justify-content:space-between;gap:10px}
footer{padding-bottom:105px}
footer a{display:inline-block}
#dock{right:12px;bottom:calc(12px + env(safe-area-inset-bottom));gap:9px}
#dock>*{width:49px;height:49px}
#dock svg{width:29px;height:29px}
#chat{right:3vw;bottom:76px;max-height:calc(100dvh - 100px)}

.roomtiles{grid-template-columns:1fr;gap:26px}
.roomtile span{font-size:23px}
.roomtile small{display:inline-block;font-size:15px}
.roomtile b{float:right;margin:0;font-size:16px}
#roomcontent .album{position:relative;margin:0 -18px}
#roomcontent .strip{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;background:#f4f4ef}
#roomcontent .strip::-webkit-scrollbar{display:none}
#roomcontent .strip img{flex:0 0 100%;width:100%;height:auto;min-width:0;aspect-ratio:4/3;object-fit:contain;scroll-snap-align:start;scroll-snap-stop:always;margin:0}
#exitroom{z-index:4}
.dots{position:absolute;bottom:9px;left:50%;transform:translateX(-50%);background:#102e24a6;display:flex;gap:8px;padding:8px 11px;border-radius:20px;pointer-events:none}
.dots i{display:block;width:6px;height:6px;border-radius:100%;background:#fff7}
.dots i.lit{background:white}
#camere button.roomtile,#camere button.roomtile:is(:hover,:active,:focus,:focus-visible){background:#fff;color:#243b32;-webkit-tap-highlight-color:transparent;appearance:none;box-shadow:none;border-radius:11px 11px 0 0}
#camere .roomtile img{border-radius:11px;clip-path:inset(0 round 11px)}
#camere .roomtile:focus-visible{outline:2px solid #007954;outline-offset:3px}
#roomdetails[open]{display:flex;flex-direction:column;overflow:hidden;max-height:88vh;max-height:88dvh}
#roomcontent{overflow-y:auto;overscroll-behavior-y:contain;min-height:0;padding-bottom:8px}
#roomdetails .roomaction{flex:none;padding:12px 18px 16px;background:white;border-top:1px solid #d5e4dc}
#roomdetails .roomaction .btn{display:block;width:100%;text-align:center;padding:14px 5px;font:600 15px I;background:#007954;color:white;border-radius:8px}
#roomcontent h3{margin:12px 0 6px}
#roomcontent p{margin:6px 0 12px}
#roomcontent p br+br{display:none}
#roomcontent .strip{aspect-ratio:4/3;align-items:center;overflow-y:hidden;transition:aspect-ratio .28s ease}
#roomcontent .strip.portrait{aspect-ratio:3/4}
#roomcontent .strip img{height:100%;aspect-ratio:auto;object-fit:contain}
 @media(prefers-reduced-motion:reduce){#roomcontent .strip{transition:none}
}
}
`
export const homeMarkup = `<header><a class="logo" href="#top">Casa Ania<small>AFFITTACAMERE</small></a><button id="hamb" aria-expanded="false" aria-controls="navlinks">Menu <svg width="20" height="16" viewBox="0 0 20 16" aria-hidden="true"><path d="M1 3H19M1 8H19M1 13H19" stroke="currentColor" stroke-width="1.6"/></svg></button><nav id="navlinks"><a href="#camere">Camere</a><a href="#info">I nostri servizi</a><a href="#recensioni">Recensioni</a><a href="#dove">Dove siamo</a><a href="#faq">Info utili</a></nav><a class="outline contact" href="https://wa.me/393427004354"><svg aria-hidden="true" viewBox="0 0 24 24" width="30" height="30"><path d="M4 17.4A10 10 0 1 1 7 20.6L2 22z" fill="none" stroke="currentColor" stroke-width="1.7"/><path fill="currentColor" d="M7.5 5.9c-.5 0-1.6 1.1-1.6 2.6 0 2.9 5.3 8.8 9.6 8.8 1.3 0 2.8-1.1 2.8-2.6 0-.4-2.9-1.8-3.3-1.7-.4.1-1.1 1.5-1.6 1.5-.8 0-4-2.4-4.1-3.7 0-.4 1.1-1.1 1.1-1.6L9 6.1z"/></svg>Scrivi ad Ania</a></header><main><div class="intro"><div><small>AFFITTACAMERE · ROZZANO</small><h1>A soli 140 metri<br><span>da Humanitas</span></h1><div style="font:italic 1.25em/1.35 I,sans-serif;color:#1f3d2f">Vicino a chi ami. Come a casa.</div><p><strong>2 minuti a piedi da Humanitas</strong><br>un percorso pedonale comodo e diretto</p><a class="btn" href="/prenota">Chiedi disponibilità →</a></div><div class="gallery"><img class="on" alt="Ambra" src="/home-ania/fb91281a126654.webp"><img loading="lazy" alt="Lena" src="/home-ania/a0a276e46a8467.webp"><img loading="lazy" alt="Allegra" src="/home-ania/027a47fbf0253f.webp"><img loading="lazy" alt="Amelia" src="/home-ania/ce4d63cbf78bc6.webp"><img loading="lazy" alt="Balcone" src="/home-ania/7dba9696425ef9.webp"><svg class="marker" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 420" aria-label="Ospedale Humanitas" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"><defs><filter id="badgeShadow" x="-20%" y="-30%" width="140%" height="170%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#122c27" flood-opacity=".22"/></filter></defs><path d="M151 74V108" stroke="#006949" stroke-width="1.25"/><rect x="66" y="18" width="170" height="57" rx="8" fill="white" fill-opacity=".95" filter="url(#badgeShadow)"/><g fill="#00664e" font-family="Times New Roman,serif"><text x="75" y="58" font-size="32">I</text><text x="82" y="50" font-size="31">C</text><text x="84" y="63" font-size="31">H</text><g text-anchor="middle"><text x="169" y="36" font-family="Arial,sans-serif" font-size="10.7" letter-spacing=".55">OSPEDALE</text><text x="169" y="54" font-size="19" font-weight="bold" textLength="111" lengthAdjust="spacingAndGlyphs">HUMANITAS</text><rect x="114" y="57" width="110" height="6.8"/><text x="169" y="62.4" font-family="Arial,sans-serif" font-size="5.8" letter-spacing=".35" fill="white">ROZZANO · MILANO</text></g></g></svg></div></div><div class="rail"><span><svg aria-hidden="true" viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8Q12 0 22 8M5 12Q12 6 19 12M8 16Q12 12 16 16M12 20v.2"/></svg>Wi-Fi gratuito</span><a href="#navetta"><svg aria-hidden="true" viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="16" rx="4"/><path d="M4 12h16M8 15.5h1m6 0h1M7 19v2m10-2v2M2 9v2m20-2v2"/></svg>Navetta su richiesta</a><a href="#dove"><svg aria-hidden="true" viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.75" y="2.75" width="18.5" height="18.5" rx="4"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></svg>Parcheggio gratuito a circa 150 m</a><a href="#accesso"><svg aria-hidden="true" viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="2.5" width="18" height="19" rx="2.5"/><path d="M8.5 16V8m-2.4 2.4L8.5 8l2.4 2.4M15.5 8v8m-2.4-2.4 2.4 2.4 2.4-2.4"/></svg>Ascensore e accesso senza barriere</a></div><section id="camere"><div class="roomhead"><h2>Le nostre <i>camere</i></h2><a href="#recensioni" class="rating"><span>★★★★★</span> 5,0 su Google</a></div><span class="desktopCopy">Quattro camere, ognuna diversa. Scegli quella più adatta al tuo soggiorno.</span><div class="roomtiles"><button class="roomtile" aria-haspopup="dialog"><img loading="lazy" alt="Ambra" src="/home-ania/fb91281a126654.webp"><span>Ambra <i>↗</i></span><small>Fino a 3 ospiti</small><b>da 80 € / notte</b></button><button class="roomtile" aria-haspopup="dialog"><img loading="lazy" alt="Allegra" src="/home-ania/027a47fbf0253f.webp"><span>Allegra <i>↗</i></span><small>Fino a 3 ospiti</small><b>da 80 € / notte</b></button><button class="roomtile" aria-haspopup="dialog"><img loading="lazy" alt="Lena" src="/home-ania/a0a276e46a8467.webp"><span>Lena <i>↗</i></span><small>Fino a 4 ospiti</small><b>da 80 € / notte</b></button><button class="roomtile" aria-haspopup="dialog"><img loading="lazy" alt="Amelia" src="/home-ania/7102b247df6154.webp"><span>Amelia <i>↗</i></span><small>Fino a 2 ospiti</small><b>da 70 € / notte</b></button></div><div class="grid"><article><a class="" href="/camere/ambra"><img loading="lazy" alt="Ambra" src="/home-ania/fb91281a126654.webp"></a><h3>Ambra</h3><p>Camera matrimoniale luminosa e raccolta, dai toni caldi, pensata per un soggiorno tranquillo e confortevole.<br><br><a class="" href="/camere/ambra">Dettagli camera →</a></p><div class="row">1–2 persone<b>€ 80 / notte</b></div><div class="row">3 persone (letto aggiuntivo)<b>€ 90 / notte</b></div><a class="btn" href="/prenota?room=6a8870ce-be2b-41d9-971e-5c833a85eb4a">VERIFICA DISPONIBILITÀ</a></article><article><a class="" href="/camere/allegra"><img loading="lazy" alt="Allegra" src="/home-ania/027a47fbf0253f.webp"></a><h3>Allegra</h3><p>Camera matrimoniale con bagno in camera e balconcino tutto per sé. Comoda, luminosa, con quel tocco di spazio in più che fa la differenza.<br><br><a class="" href="/camere/allegra">Dettagli camera →</a></p><div class="row">1–2 persone<b>€ 80 / notte</b></div><div class="row">3 persone (letto aggiuntivo)<b>€ 90 / notte</b></div><a class="btn" href="/prenota?room=bfe8414c-97de-4aae-96c0-c6b0225d1a05">VERIFICA DISPONIBILITÀ</a></article><article><a class="" href="/camere/lena"><img loading="lazy" alt="Lena" src="/home-ania/a0a276e46a8467.webp"></a><h3>Lena</h3><p>La nostra camera più spaziosa, con bagno privato esterno. Ideale anche per famiglie o piccoli gruppi, fino a 4 ospiti.<br><br><a class="" href="/camere/lena">Dettagli camera →</a></p><div class="row">1–2 persone<b>€ 80 / notte</b></div><div class="row">3 persone<b>€ 90 / notte</b></div><div class="row">4 persone (letto aggiuntivo)<b>€ 100 / notte</b></div><a class="btn" href="/prenota?room=19ae4611-c0a4-42ae-8530-210f9a948e9e">VERIFICA DISPONIBILITÀ</a></article><article><a class="" href="/camere/singola"><img loading="lazy" alt="Amelia" src="/home-ania/7102b247df6154.webp"></a><h3>Amelia</h3><p>Camera singola accogliente e funzionale, ideale per chi viaggia da solo, con possibilità di aggiungere un secondo letto.<br><br><a class="" href="/camere/singola">Dettagli camera →</a></p><div class="row">1 persona<b>€ 70 / notte</b></div><div class="row">2 persone (letto aggiuntivo)<b>€ 75 / notte</b></div><a class="btn" href="/prenota?room=fed43a69-5e19-4cf9-b1b3-64affa46f9b1">VERIFICA DISPONIBILITÀ</a></article></div></section><div class="split soft" id="casa"><div class="copy"><div class="house"><svg aria-hidden="true" viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 11 12 3l10 8M5 10v11h14V10M10 21v-7h4v7"/></svg><small>La casa</small></div><h2>Non un albergo.<br><em>Una casa.</em></h2><p>Qui trovi la tranquillità di un ambiente curato, la libertà di sentirti a tuo agio e soprattutto una persona su cui poter contare.</p><p>Perché quando sei lontano da casa, anche le piccole attenzioni fanno la differenza.</p></div><div><h3>Assistenza WhatsApp</h3><p>Scrivici su WhatsApp: rispondiamo subito. Oppure chiamaci al <a style="white-space:nowrap;display:inline-block" href="tel:+393427004354">342 700 4354</a>.</p></div></div><section id="info"><h2>I nostri servizi</h2><div class="grid three"><div><svg aria-hidden="true" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#007954" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/></svg><h3>Check-in flessibile</h3><p><strong>Check-in dalle 15:00 alle 20:00. Check-out alle 10:00.</strong> Entrambi gli orari sono flessibili, su richiesta e in base alla disponibilità. Arrivo dopo le 20:00? Nessun problema, avvisaci in anticipo e ci organizziamo per accoglierti.</p><a class="" href="https://wa.me/393427004354?text=Ciao%20Ania%21%20Ho%20una%20prenotazione%20a%20Casa%20Ania%20e%20penso%20di%20arrivare%20dopo%20le%2020%3A00.%20Possiamo%20organizzarci%20per%20il%20check-in%3F%20Grazie%21">Arrivo dopo le 20:00? →</a></div><div id="navetta"><svg aria-hidden="true" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#007954" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="M2 17V6q0-2 2-2h10q2 0 3 2l5 7v4h-2m-5 0H9m-5 0H2M2 12h19M8 4v8m6-8v8"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg><h3>Servizio navetta</h3><p><strong>Su richiesta, con prezzo in base alla tratta.</strong><span id="testoNav">I nostri autisti di fiducia ti vengono a prendere agli aeroporti di <b>Malpensa</b>, <b>Linate</b> e <b>Bergamo Orio al Serio</b>. Il servizio è disponibile anche dalle stazioni di <b>Milano Centrale</b> e <b>Rogoredo</b> e dalle autostazioni di <b>San Donato</b> e <b>Lampugnano</b>.</span> Scrivici su WhatsApp con data e orario: rispondiamo subito.</p><a class="" href="https://wa.me/393427004354">Scrivici su WhatsApp →</a></div><div id="accesso"><svg aria-hidden="true" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#007954" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="3.5" r="2"/><path d="M9 7l1.5 7h6l3 6 2-1M10 10h5M7 10a6 6 0 1 0 7 8"/></svg><h3>Accessibilità</h3><p><strong>Casa Ania dispone di rampa di accesso e ascensore.</strong> La carrozzina può accedere alle camere e ai relativi bagni, ad eccezione del bagno privato della camera Amelia. Se hai esigenze specifiche di mobilità, scrivici prima del soggiorno: ti aiutiamo a scegliere la camera più adatta.</p><a class="" href="/dormire-vicino-humanitas#accessibilita">Tutti i dettagli →</a></div></div><br><a class="" href="/info">Info utili →</a></section><section id="recensioni" class="dark"><small><span class="stars">★★★★★</span> 5,0 su Google</small><h2>Le parole dei nostri ospiti</h2><div class="grid three"><div><blockquote>«Ottima struttura, vicino all'ospedale Humanitas. Struttura pulitissima, accogliente e proprietaria gentilissima e disponibile. Consigliatissimo.»</blockquote><small>Francesca F.</small></div><div><blockquote>«Ottima posizione, ho alloggiato per un lungo periodo e sono stato benissimo. Stanza pulita e confortevole. La signora Ania gentilissima.»</blockquote><small>Antonio C.</small></div><div><blockquote>«Stanze perfette, pulitissime, ottimo rapporto qualità prezzo. La signora Ania gentilissima e disponibile.»</blockquote><small>Giovanna R.</small></div><div><blockquote>«Ho soggiornato diverse volte e mi son trovata sempre bene. Le camere sono spaziose, pulite, comode e confortevoli... il terrazzo è grazioso, con vista panoramica.»</blockquote><small>Lina L.</small></div><div><blockquote>«Disponibilità eccezionale, camere eccellenti, pulite e accoglienti. Ania persona eccezionale, disponibilissima, ci ha aiutati tantissimo nel momento di bisogno.»</blockquote><small>Caterina L.</small></div><div><blockquote>«Bellissimo posto, ambiente pulito e profumato, ottima accoglienza da parte della gentilissima proprietaria Ania.»</blockquote><small>Irena S.</small></div></div><div style="display:flex;align-items:center;gap:24px;flex-wrap:wrap;margin-top:24px"><a style="color:#007954;font-weight:600" href="/recensioni">Leggi tutte le recensioni →</a><a href="https://maps.google.com/?cid=12687762198889638693">Vedi su Google ↗</a></div></section><section id="dove"><small>Dove siamo</small><h2>A due passi da Humanitas.</h2><div class="location-grid"><div class="location-text"><p>Casa Ania si trova a soli 140 metri dalla palazzina 8 di Humanitas (Ortopedia). In circa 2 minuti a piedi raggiungi l'ingresso, senza bisogno di auto, taxi o mezzi pubblici.</p><p>Parcheggio gratuito a circa 150 metri.</p><a class="maplink" href="https://maps.google.com/?q=Via+Liguria+26+Pieve+Emanuele+Milano">Apri in Google Maps →</a><p><a class="" href="/dormire-vicino-humanitas">Come arrivare a Casa Ania →</a></p></div><iframe loading="lazy" title="Casa Ania su Google Maps" style="width:100%;height:100%;min-height:370px;border:0" src="https://www.google.com/maps?q=Via+Liguria+26+Pieve+Emanuele+Milano&amp;output=embed"></iframe></div></section><section id="faq"><small>Prima di prenotare</small><h2>Domande frequenti</h2><details><summary>Cerchi un B&B vicino a Humanitas?</summary><p>Casa Ania è un affittacamere a 140 metri dall'ospedale Humanitas di Rozzano, a circa 2 minuti a piedi. Offriamo solo il pernottamento.</p></details><details><summary>Quanto dista Casa Ania dall'ospedale Humanitas?</summary><p>Casa Ania si trova a 140 metri dall'ingresso della palazzina 8 dell'ospedale Humanitas di Rozzano: circa 2 minuti a piedi.</p></details><details><summary>C'è un parcheggio vicino a Casa Ania?</summary><p>Sì. A circa 150 metri ci sono due piazzole di sosta gratuite, su entrambi i lati della strada. In alternativa c'è il parcheggio a pagamento di Humanitas, custodito 24 ore su 24.</p></details><details><summary>Come arrivo a Casa Ania dall'aeroporto?</summary><p>Offriamo un servizio navetta su richiesta da Malpensa, Linate e Orio al Serio, oltre che dalle stazioni di Milano Centrale e Rogoredo e dalle autostazioni di San Donato e Lampugnano. Scrivici su WhatsApp con data e orario e ti confermiamo subito prezzo e disponibilità.</p></details><details><summary>Posso tornare in camera a riposare tra una visita e l’altra?</summary><p>Certo. Con l'ospedale a 2 minuti a piedi, molti nostri ospiti tornano in camera durante la giornata: è uno dei motivi per cui le famiglie ci scelgono.</p></details><details><summary>Casa Ania è a Rozzano o a Pieve Emanuele?</summary><p>L'indirizzo è Via Liguria 26, Fizzonasco di Pieve Emanuele, esattamente al confine con Rozzano: l'ospedale Humanitas, che si trova a Rozzano, è a soli 140 metri.</p></details></section></main><dialog id="roomdetails"><button id="exitroom" aria-label="Chiudi camera">×</button><div id="roomcontent"></div></dialog><footer id="contatti"><h2>Casa Ania</h2><p>Quattro camere, una casa tranquilla e Humanitas a due minuti a piedi.</p><a class="btn" href="/prenota">Chiedi disponibilità</a> <a class="outline" href="https://wa.me/393427004354">Scrivici su WhatsApp</a><p>Oppure chiamaci al <a class="" href="tel:+393427004354">342 700 4354</a></p><hr><h3>Sei già stato nostro ospite?</h3>La tua recensione può essere utile a chi sta cercando un posto vicino a Humanitas. <a class="" href="https://maps.google.com/?cid=12687762198889638693">Lascia una recensione su Google</a><hr><small>AFFITTACAMERE · ROZZANO</small><p>Via Liguria 26 – Fizzonasco, Pieve Emanuele (MI) · 342 700 4354</p><a class="" href="/dormire-vicino-humanitas">Guida: dormire vicino a Humanitas</a> <a class="" href="/privacy">Privacy</a> <a class="" href="/cookie">Cookie</a><p>© 2026 Casa Ania Rozzano</p></footer><aside id="dock"><a href="tel:+393427004354" aria-label="Chiama Casa Ania" title="Chiama Casa Ania"><svg aria-hidden="true" viewBox="0 0 24 24" width="30" height="30"><g transform="translate(-6 -6) scale(1.5)"><path fill="currentColor" d="M7.5 5.9c-.5 0-1.6 1.1-1.6 2.6 0 2.9 5.3 8.8 9.6 8.8 1.3 0 2.8-1.1 2.8-2.6 0-.4-2.9-1.8-3.3-1.7-.4.1-1.1 1.5-1.6 1.5-.8 0-4-2.4-4.1-3.7 0-.4 1.1-1.1 1.1-1.6L9 6.1z"/></g></svg></a><button type="button" aria-label="Scegli le date e scrivi su WhatsApp" title="Scrivi su WhatsApp" aria-haspopup="dialog"><svg aria-hidden="true" viewBox="0 0 24 24" width="30" height="30"><path d="M4 17.4A10 10 0 1 1 7 20.6L2 22z" fill="none" stroke="currentColor" stroke-width="1.7"/><path fill="currentColor" d="M7.5 5.9c-.5 0-1.6 1.1-1.6 2.6 0 2.9 5.3 8.8 9.6 8.8 1.3 0 2.8-1.1 2.8-2.6 0-.4-2.9-1.8-3.3-1.7-.4.1-1.1 1.5-1.6 1.5-.8 0-4-2.4-4.1-3.7 0-.4 1.1-1.1 1.1-1.6L9 6.1z"/></svg></button></aside><dialog id="chat" aria-labelledby="ct"><form id="request"><button type="button" class="close" aria-label="Chiudi">×</button><h3 id="ct">Scrivi ad Ania</h3><div>Quando vorresti soggiornare?</div><label>Arrivo<input type="date" id="arrival" required></label><label>Partenza<input type="date" id="departure" required></label><label>Ospiti<input type="number" id="guests" min="1" value="2" required></label><button type="submit">Chiedi disponibilità su WhatsApp</button><p>Puoi modificare il messaggio su WhatsApp prima di inviarlo.</p><a target="_blank" rel="noopener" href="https://wa.me/393427004354">Scrivi senza date ↗</a></form></dialog><template id="album0"><div class="album"><div class="strip" tabindex="0" aria-label="Foto di Ambra"><img loading="lazy" alt="Ambra, foto 1 di 6" src="/home-ania/fb91281a126654.webp"><img loading="lazy" alt="Ambra, foto 2 di 6" src="/home-ania/e1911f6113f514.webp"><img loading="lazy" alt="Ambra, foto 3 di 6" src="/home-ania/6e95cdabb232be.webp"><img loading="lazy" alt="Ambra, foto 4 di 6" src="/home-ania/f90a20c3acb010.webp"><img loading="lazy" alt="Ambra, foto 5 di 6" src="/home-ania/dc547f08194a9a.webp"><img loading="lazy" alt="Ambra, foto 6 di 6" src="/home-ania/5dd6ea50b50679.webp"></div><div class="dots"><i class="lit"></i><i></i><i></i><i></i><i></i><i></i></div></div></template><template id="album1"><div class="album"><div class="strip" tabindex="0" aria-label="Foto di Allegra"><img loading="lazy" alt="Allegra, foto 1 di 6" src="/home-ania/027a47fbf0253f.webp"><img loading="lazy" alt="Allegra, foto 2 di 6" src="/home-ania/16ddf9ab28ddbd.webp"><img loading="lazy" alt="Allegra, foto 3 di 6" src="/home-ania/6373282f1cf51e.webp"><img loading="lazy" alt="Allegra, foto 4 di 6" src="/home-ania/b1f6ad4f9aee16.webp"><img loading="lazy" alt="Allegra, foto 5 di 6" src="/home-ania/68a7a0b5b2ab24.webp"><img loading="lazy" alt="Allegra, foto 6 di 6" src="/home-ania/a172d5c38a09ce.webp"></div><div class="dots"><i class="lit"></i><i></i><i></i><i></i><i></i><i></i></div></div></template><template id="album2"><div class="album"><div class="strip" tabindex="0" aria-label="Foto di Lena"><img loading="lazy" alt="Lena, foto 1 di 6" src="/home-ania/a0a276e46a8467.webp"><img loading="lazy" alt="Lena, foto 2 di 6" src="/home-ania/7923b3877c57e6.webp"><img loading="lazy" alt="Lena, foto 3 di 6" src="/home-ania/2808d99505c5f7.webp"><img loading="lazy" alt="Lena, foto 4 di 6" src="/home-ania/cf96e86bb4236b.webp"><img loading="lazy" alt="Lena, foto 5 di 6" src="/home-ania/57395c009a7b1a.webp"><img loading="lazy" alt="Lena, foto 6 di 6" src="/home-ania/c0c4ea95b8f39b.webp"></div><div class="dots"><i class="lit"></i><i></i><i></i><i></i><i></i><i></i></div></div></template><template id="album3"><div class="album"><div class="strip" tabindex="0" aria-label="Foto di Amelia"><img loading="lazy" alt="Amelia, foto 1 di 6" src="/home-ania/ce4d63cbf78bc6.webp"><img loading="lazy" alt="Amelia, foto 2 di 6" src="/home-ania/15b68e699f6596.webp"><img loading="lazy" alt="Amelia, foto 3 di 6" src="/home-ania/42c2475aea8400.webp"><img loading="lazy" alt="Amelia, foto 4 di 6" src="/home-ania/84a500a7a054b6.webp"><img loading="lazy" alt="Amelia, foto 5 di 6" src="/home-ania/992b1c8211ba99.webp"><img loading="lazy" alt="Amelia, foto 6 di 6" src="/home-ania/c0c4ea95b8f39b.webp"></div><div class="dots"><i class="lit"></i><i></i><i></i><i></i><i></i><i></i></div></div></template>`
