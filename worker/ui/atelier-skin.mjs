export const atelierSkin=`
[hidden]{display:none!important}
.layout aside nav button[aria-current=page]{background:#3d3243;color:#ffdfa9}
.layout main{min-width:0}
.layout input:focus-visible,.layout select:focus-visible,.layout button:focus-visible{outline:2px solid #dabc84;outline-offset:3px}
.layout .top{min-height:52px}
.layout #work .section-head{min-height:0;padding-block:26px}
.layout #work .section-head h1{font-size:clamp(34px,3.1vw,52px);margin-block:8px}
#work[data-section=quote]{display:block}
.quote-head,.quote-sub,.quote-option>label,.quote-manual,.cash-line{display:flex;align-items:center;justify-content:space-between;gap:16px}
.quote-head{margin:22px 0;flex-wrap:wrap}
.quote-head h1{font:400 clamp(36px,3.5vw,54px)/1.1 Almendra;margin:6px 0;color:#f9efdb}
.quote-head small,.quote-total small,.cash-book small{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#e2c597}
.quotation{display:grid;grid-template-columns:minmax(0,1fr) clamp(304px,25vw,385px);align-items:start;gap:clamp(14px,1.6vw,30px);font-variant-numeric:tabular-nums}
.quote-fields,.quote-section,.quote-total,.cash-book{min-width:0;display:grid;gap:16px}
.quote-section,.quote-total,.cash-book{border:1px solid #3a5057;border-radius:12px;background:#172b31;padding:clamp(16px,1.55vw,28px)}
.quotation .quote-section h2,.cash-book h2{display:flex;gap:12px;align-items:center;color:#f6f0df;margin:0 0 4px;font:400 28px/1.15 Almendra}
.quote-section h2 small{color:#dec495;font:600 11px Manrope;padding-right:12px;border-right:1px solid #79664b}
.quotation .muted,.cash-book .muted{font-size:12px;line-height:1.55;color:#b5c3c4;margin:0}
.quote-row{display:flex;align-items:end;gap:12px;flex-wrap:wrap}
.quote-row>*{flex:1 1 106px;min-width:0}
.quote-row>label:has(input[name=name]){flex:3 1 180px}
.quotation label{display:grid;gap:7px;min-width:0;font:600 12px/1.5 Manrope;color:#dce6e2}
.quotation :is(input:not([type=checkbox]),select){box-sizing:border-box;width:100%;min-width:0;max-width:100%;height:42px;color:#f6f4ec;background:#0f2026;border:1px solid #43565d;border-radius:6px;font:400 14px Manrope;padding:8px 10px;color-scheme:dark}
.quotation button,.quote-head button,.cash-line button{font:600 13px Manrope;border:1px solid #536569;border-radius:7px;padding:10px 14px;background:#22383e;color:#e8e6df;min-height:40px}
.quotation button:hover,.cash-line button:hover,.quote-head button:hover{border-color:#f2cb94;color:#ffe0ac}
.quotation .quote-row button{flex:1 1 auto;padding:9px}
.quotation .quote-row .quote-row{flex:1.2 1 190px;gap:6px}
.quotation .quote-row button[aria-pressed=true]{background:#544633;border-color:#caa974;color:#ffeac2}
.quote-detail summary{cursor:pointer;font-size:12px;color:#dbc8a3}
.quote-detail[open] summary{margin-bottom:12px}
.quote-materials{display:grid;gap:12px}
.quote-material{display:grid;grid-template-columns:minmax(0,1fr) minmax(85px,24%) auto;gap:6px 10px;align-items:end}
.quote-material:has(button[hidden]){grid-template-columns:minmax(0,1fr) minmax(96px,30%)}
.quote-material small{grid-column:1/-1;font-size:12px;color:#a9dacc}
.quote-section>button{justify-self:start}
.quotation .quote-option>label,.quotation .quote-manual{display:flex;cursor:pointer;font-size:14px}
.quote-option>label{padding-block:5px}
.quote-option+.quote-option{padding-top:10px;border-top:1px solid #35474e}
.quotation .quote-option label .muted{margin-top:3px;font-weight:400}
.quote-option .quote-row{margin:10px 0 0}
.quotation .quote-manual{justify-content:start;gap:12px}
.quotation input[type=checkbox]{appearance:none;display:block;width:40px;height:24px;min-height:0;border:0;padding:3px;margin:0;background:#45555e;border-radius:16px;flex:none;cursor:pointer}
.quotation input[type=checkbox]::before{content:'';display:block;background:#f0ebe0;border-radius:50%;width:18px;height:18px}
.quotation input:checked{background:#d4b47a}
.quotation input:checked::before{transform:translateX(16px);background:#19262d}
.quotation .quote-total{position:sticky;top:16px;max-height:calc(100dvh - 32px);overflow:auto;background:radial-gradient(ellipse 110% 50% at 100% 0,#48395a,transparent),#261f33;border-color:#63536d;box-shadow:0 18px 46px #05091124;gap:10px}
.quote-total .quote-price{display:block;font:400 clamp(36px,3.3vw,54px)/1.18 Almendra;color:#fff4de;letter-spacing:-.02em;overflow-wrap:anywhere;margin:8px 0 4px}
.quote-total p{margin:6px 0;color:#ded6e3;font-size:13px}
.quote-total .positive{color:#9ee1cb}.quotation .negative{color:#ffb7a1}
.quote-total .quote-warning{color:#ffd48b;font-size:12px}
.quote-warning:empty{display:none}
.quote-bar{height:11px;border-radius:4px;display:flex;overflow:hidden;gap:2px;margin:22px 0;background:#ffffff10}
.quote-total dl{display:grid;grid-template-columns:1fr auto;gap:10px;margin:18px 0;font-size:13px}
.quote-total dd{margin:0;text-align:right}
.quote-total dt{display:flex;align-items:center;gap:9px;color:#e6dfe8}
.quote-total dt i{height:9px;width:9px;border-radius:3px}
.pigment-0{background:#baa3ed}.pigment-1{background:#eaca8d}.pigment-2{background:#93c1ea}.pigment-3{background:#eb968a}.pigment-4{background:#e4a2d6}.pigment-5{background:#f1eccd}.pigment-6{background:#a1b4c7}.pigment-7{background:#e99865}.pigment-8{background:#afa4ad}.pigment-9{background:#79c7b1}
.quote-sub{border-top:1px solid #665570;padding:16px 0 10px}
.quote-total button{background:#ffffff09;border-color:#675775}
.quotation button.primary,.quotation button.primary:hover,.quotation button.quote-dock{background:#eccb96;color:#142d34;border-color:#e7cfa6;min-height:46px}
.quotation button.primary:hover{background:#ffe2b5}
.quotation button:disabled{opacity:.5;cursor:not-allowed}
.quote-paper,.quotation .quote-dock{display:none}
.cash-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.cash-book{margin:24px 0}
.cash-line{display:grid;grid-template-columns:1.3fr 1fr 1fr auto;border-top:1px solid #41545a;padding-top:15px;overflow-wrap:anywhere}
.cash-line progress{width:100%;display:block;height:8px;margin-top:6px;accent-color:#8fc8b6}
@media(prefers-reduced-motion:no-preference){.quotation input[type=checkbox]::before{transition:transform .17s ease}.quote-bar i{transition:flex-grow .26s ease}}
@media(max-width:1100px){.quotation{grid-template-columns:1fr}.quotation .quote-total{position:static;max-height:none;overflow:visible;scroll-margin-top:12px}.quotation .quote-dock{display:block;position:sticky;top:8px;justify-self:stretch;box-shadow:0 2px 15px #0007;z-index:2}.quote-fields :is(input,select,button){scroll-margin-top:70px}.cash-cards{grid-template-columns:1fr}.cash-line{grid-template-columns:1fr 1fr}.quote-row>label:has(input[name=name]){flex-basis:100%}}
@media(max-width:640px){.quotation .quote-section input,.quotation .quote-section select{font-size:16px}.quote-head{gap:8px}.quote-head h1{font-size:32px}.quote-head button{font-size:12px}.quote-row>*{flex-basis:42%}.quote-material .remove-line{padding:6px;min-width:34px}.layout #work .section-head{padding-block:18px}.quote-section{gap:13px}}
@media(max-width:740px){
 .layout>aside{display:grid;grid-template-columns:auto 1fr auto;gap:9px;align-items:center;padding:10px 14px}
 .layout>aside>a{margin:0;padding:0;border:0;font-size:11px}
 .layout>aside>a:first-child img{width:52px;height:34px;object-fit:contain}
 .layout>aside>small{display:none}
 .layout>aside>nav{grid-row:2;grid-column:1/-1;margin:0;padding:0}
 .layout>aside>nav button{min-height:40px;padding:7px 10px;font-size:13px}
 .layout>aside>a.back{justify-self:end}
 .layout main .top{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;padding:0 0 9px;align-items:center;min-height:0}
 .layout main .top #feedback{font-size:12px}
 .layout main .top button{min-height:36px;font-size:12px;padding:6px 10px}
 .layout main .top #search:not([hidden]){width:100%;order:3}
 .quote-section input,.quote-section select{scroll-margin-block:70px}
}
@media print{
 @page{margin:20mm}
 body:has(.quote-paper){background:white!important;color:#142d34!important}
 body:has(.quote-paper) .layout{display:none!important}
 body .quote-paper{display:block;font:18px Manrope;padding:10mm 0;border-top:3px solid #142d34}
 .quote-paper h1{font:44px Almendra;color:#142d34;overflow-wrap:anywhere;margin:2cm 0 .5cm}
 .quote-paper p,.quote-paper small{color:#142d34;overflow-wrap:anywhere}
 .quote-paper p:last-child{border-top:1px solid #8f8068;font-size:22px;padding-top:18px;margin-top:25mm}
}
`;
