export const workshopSkin=`
@media screen{
.layout #work[data-section=overview] .section-head::after{background-image:url("/impressao/fidget.webp");background-size:cover;background-position:center;mask-image:linear-gradient(90deg,transparent,#000 47%);right:0;top:0;bottom:0;height:100%;transform:none}
:root{color-scheme:dark}
body{background:radial-gradient(ellipse at 85% 0,#24213e,transparent 56rem),#0d1220;color:#f3f0e9;font-variant-numeric:tabular-nums}
.layout main{background:none}
.layout aside{background:#111727;border-color:#384258}
.layout aside nav button{border-radius:8px;color:#dce3ec;min-height:44px;padding-inline:13px}
.layout aside nav button[aria-current=page]{background:#36304a;border-color:#78698b;box-shadow:inset 2px 0 #efd09a;color:#fff8ec}
.layout #work .section-head,#work[data-section=overview] .section-head,.layout .quote-head{
background:linear-gradient(124deg,#1b2339,#302946);border:1px solid #3d4359;border-radius:16px;color:#fff9ec;box-shadow:none}
.layout .quote-head{padding:22px}
.layout #work .section-head h1,.layout .quote-head h1{font-size:clamp(31px,3.1vw,48px);color:#fff9ec}
.layout #work .section-head p,.layout .muted,body dialog .muted,.layout #work .quote-head p{color:#bac5d7}
.layout #work .section-head small,.layout .metric small{color:#efd09a}
.layout #work .section-head::after{opacity:.72;mask-image:linear-gradient(90deg,transparent,#000 40%,#000 85%,transparent);mix-blend-mode:normal}
.layout :is(.panel,.desk,.order,.quote-section,.quote-total,.cash-book,.production-strip,.lane,.folio),body dialog{border:1px solid #35435b;border-radius:13px;background:#161f30;color:#f6f1e8;box-shadow:none}
.layout #work :is(.panel,.desk,.order,.folio,.lane,.quote-section,.quote-total) :is(h2,h3){color:#f6f1e8}
.layout :is(.lane,.phase-cell,.order){background:#111a2a}
.layout :is(.order,.phase-cell){border-radius:9px}
.layout #work .quote-total{background:linear-gradient(140deg,#2d2841,#151d2d);border-color:#6d6081}
body :is(.layout,dialog) :is(input:not([type=checkbox],[type=radio],[type=range],[type=color]),select,textarea){border-color:#425169;border-radius:8px;background:#0c1424;color:#fbf6ed}
body :is(.layout,dialog) button:not(.phase-cell,[data-tab],.primary){color:#e5eaf2;border-color:#405069;background:#1a263a;border-radius:8px}
body :is(.layout,dialog) button.primary{border-radius:8px;background:#efd09a;color:#151720;border-color:#efd09a}
body :is(.layout,dialog) button:not([disabled]):hover{border-color:#cfbde9;filter:brightness(1.13)}
.layout .work-signals,.layout .metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:18px 0;border:none}
.layout .work-signals button,.layout .metric{display:grid;text-align:left;gap:6px;min-width:0;padding:clamp(12px,1.6vw,23px);background:#171f32;border:1px solid #39435a;border-radius:11px}
.layout .work-signals button:nth-child(2){box-shadow:inset 0 2px #cbb5ec}
.layout .work-signals button:nth-child(3){box-shadow:inset 0 2px #91cdbb}
.layout .work-signals button:first-child{box-shadow:inset 0 2px #edca97}
.layout .work-signals strong,.layout .metric strong{font:400 clamp(24px,2.3vw,34px)/1.1 Almendra;color:#fff9ef;overflow-wrap:anywhere}
.layout .work-signals small,.layout .work-signals span{font-size:12px;color:#c6d1e2;letter-spacing:normal;text-transform:none}
.layout .work-choices{display:flex;flex-wrap:wrap;gap:7px;margin:18px 0}
body .layout #work .work-choices button[aria-pressed=true]{color:#f5dfb9;background:#39324d;border-color:#857197}
.work-timeline,.work-entry>div{display:grid;gap:10px}
.work-entry{display:grid;grid-template-columns:145px minmax(0,1fr);align-items:start;gap:18px;padding:12px 0 12px 18px;border-left:2px solid #c9b4e7}
.work-entry.overdue{border-color:#ffa58d}
.work-entry.overdue small,.layout #work .low-stock{color:#ffb59e}
.layout #work .work-entry .order{display:flex;gap:10px;flex-wrap:wrap;align-items:center;padding:16px}
.work-entry .order :is(h3,p){width:100%;margin:0}
.layout #work button.line{width:100%;text-align:left;background:transparent;border-width:0 0 1px;border-radius:0;gap:8px}
body.quiet *{transition:none!important;animation:none!important}
body.dense .layout #work :is(.section-head,.panel,.quote-section,.order,.metric,.phase-cell){padding-block:12px;gap:8px}
@media(max-width:760px){
.layout #work .section-head,.layout .quote-head{padding:18px;gap:6px}
.layout #work .section-head::after{opacity:.16;z-index:-1}
.layout .work-entry{grid-template-columns:minmax(0,1fr);gap:8px;padding-left:9px}
.layout .work-entry>div{display:flex;flex-wrap:wrap}
.layout .work-signals,.layout .metrics{gap:7px;grid-template-columns:1fr}
.layout .work-signals button,.layout .metric{grid-template-columns:minmax(0,1fr) auto;align-items:center;padding:14px}
.layout .work-signals button strong,.layout .metric strong{grid-row:1/3;grid-column:2;max-width:38vw}
.layout .work-choices button{font-size:12px;min-height:40px;padding:8px}
}
}
`;
