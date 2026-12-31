import{r as e,t}from"./dom-CAzq3vis.js";var n=e=>e.toLowerCase().replaceAll(`ё`,`е`).replace(/[^a-zа-я0-9]+/g,` `).trim(),r=e=>e.trim().split(`
`).map(e=>{let[t,r,i]=e.split(`|`).map(e=>e.trim()),a={name:t,mark:(/[а-я]/i.test(t)?r:t).toLowerCase().replace(/[ &]+/g,`-`),words:n(`${t} ${r}`)};return a.cars=(i?i.split(`, `):[]).map(e=>{let[r,i=``]=e.split(`=`);return{brand:a,name:r,full:`${t} ${r}`,words:`${a.words} ${n(`${r} ${i}`)}`}}),a}),i=r(`
Lada | лада ваз жигули | Granta=гранта, Kalina=калина, Largus=ларгус, Niva Legend=нива легенд, Niva Travel=нива тревел, Priora=приора, Vesta=веста, Iskra=искра, XRAY=иксрей
Audi | ауди | A3=а3, A4=а4, A5=а5, A6=а6, A7=а7, A8=а8, Q3=ку3, Q5=ку5, Q7=ку7, Q8=ку8, e-tron=етрон
Belgee | белджи | X50=х50, X70=х70, S50=с50
BMW | бмв | 1 серии, 2 серии, 3 серии, 4 серии, 5 серии, 6 серии, 7 серии, 8 серии, M3=м3, M4=м4, M5=м5, X1=х1, X2=х2, X3=х3, X4=х4, X5=х5, X6=х6, X7=х7, XM=хм
Changan | чанган шанган | CS35 Plus=цс35 плюс, CS55 Plus=цс55 плюс, CS75 Plus=цс75 плюс, Eado Plus=еадо идо плюс, Qiyuan Q05=киюань цюань, Qiyuan Q07=киюань цюань, UNI-K=юни к уни к, UNI-T=юни т уни т, UNI-V=юни в уни в, UNI-Z=юни з уни з
Chery | чери черри | Arrizo 8=арризо аризо, Tiggo 4 Pro=тигго тиго про, Tiggo 7 Pro Max=тигго тиго про макс, Tiggo 8 Pro Max=тигго тиго про макс
Chevrolet | шевроле | Aveo=авео, Captiva=каптива, Cobalt=кобальт, Cruze=круз, Lacetti=лачетти, Malibu=малибу, Niva=нива, Onix=оникс, Tahoe=тахо, Trailblazer=трейлблейзер, Tracker=трекер
Citroen | ситроен | Berlingo=берлинго, C4=с4, C5 Aircross=с5 аиркросс
Daewoo | дэу деу | Gentra=джентра, Matiz=матиз, Nexia=нексия
Esteo | эстео |
Ford | форд | EcoSport=экоспорт, Explorer=эксплорер, Fiesta=фиеста, Focus=фокус, Kuga=куга, Mondeo=мондео, Mustang=мустанг, Transit=транзит
GAC | гак | S7=с7, S8=с8, GS3=гс3, GS8=гс8
Geely | джили | Atlas=атлас, Coolray=кулрей, Emgrand=эмгранд, Galaxy M7=галакси м7, Galaxy M9=галакси м9, Monjaro=монжаро, Okavango=окаванго, Preface=префейс, Tugella=тугелла
Haval | хавал хавейл | Dargo=дарго, F7=ф7, F7x=ф7х, H3=н3 х3, H9=н9 х9, Jolion=джолион, M6=м6
Honda | хонда | Accord=аккорд, Civic=цивик сивик, CR-V=црв срв, Fit=фит, HR-V=хрв, Pilot=пилот, Stepwgn=степвагон, Vezel=везел
Hyundai | хендай хундай хендэ хёндэ | Accent=акцент, Avante=аванте, Creta=крета, Elantra=элантра, Genesis=генезис дженезис, i20=ай20, i30=ай30, i40=ай40, ix35=айикс35 их35, Palisade=палисад, Santa Fe=санта фе, Solaris=солярис, Sonata=соната, Staria=стария, Tucson=туссан туксон
Jaecoo | джейку джеко | J7=джей7, J8=джей8
Jeland | джеланд |
Jetour | джетур | Dashing=дашинг, T2=т2, X70 Plus=х70 плюс, X90 Plus=х90 плюс
Kia | киа кия | Carnival=карнивал, Ceed=сид, Cerato=церато серато, K3=к3, K5=к5, K7=к7, K8=к8, K900=к900, Mohave=мохаве, Optima=оптима, Picanto=пиканто, Rio=рио, Seltos=селтос, Sorento=соренто, Soul=соул, Spectra=спектра, Sportage=спортейдж спортаж, Stinger=стингер
Land Rover | ленд ровер лэнд рендж рейндж | Defender=дефендер, Discovery=дискавери, Discovery Sport=дискавери спорт, Freelander=фрилендер, Range Rover=рендж рейндж ровер, Range Rover Evoque=эвок, Range Rover Sport=спорт, Range Rover Velar=велар
Lexus | лексус | ES=ес, GS=гс, GX=гх джи икс, IS=ис, LS=лс, LX=лх эл икс, NX=нх, RX=рх, UX=юх
Mazda | мазда | 3, 6, CX-30=сх30, CX-5=сх5, CX-7=сх7, CX-9=сх9
Mercedes-Benz | мерседес бенц | A-класс=a class, C-класс=c class, CLA=цла, CLS=цлс, E-класс=e class, S-класс=s class, G-класс=g class гелик гелендваген, GLA=гла, GLB=глб, GLC=глц, GLE=гле, GLS=глс, ML=мл, V-класс=v class, Sprinter=спринтер
Mitsubishi | митсубиси мицубиси | ASX=асх, Lancer=лансер, L200=л200, Outlander=аутлендер, Pajero=паджеро, Pajero Sport=паджеро спорт
Nissan | ниссан | Almera=альмера, Juke=жук джук, Murano=мурано, Pathfinder=патфайндер, Patrol=патруль, Qashqai=кашкай, Sentra=сентра, Teana=теана, Terrano=террано, X-Trail=икстрейл х трейл
Omoda | омода | C5=с5, S5=с5, C7=с7
Opel | опель | Astra=астра, Corsa=корса, Crossland=кроссленд, Grandland=грандленд, Insignia=инсигния, Mokka=мокка, Vectra=вектра, Zafira=зафира
Peugeot | пежо | 206, 207, 308, 408, 2008, 3008, 5008, Partner=партнер
Porsche | порше порш | 911, Cayenne=кайен каен, Macan=макан, Panamera=панамера, Taycan=тайкан
Renault | рено | Arkana=аркана, Duster=дастер, Fluence=флюенс, Kaptur=каптур, Koleos=колеос, Logan=логан, Megane=меган, Sandero=сандеро
Skoda | шкода | Fabia=фабия, Karoq=карок, Kodiaq=кодиак, Octavia=октавия, Rapid=рапид, Superb=суперб, Yeti=йети
Subaru | субару | Forester=форестер, Impreza=импреза, Legacy=легаси, Outback=аутбек, WRX, XV=хв
Suzuki | сузуки | Grand Vitara=гранд витара, Jimny=джимни, Swift=свифт, SX4=сх4, Vitara=витара
Tank | танк | 300, 400, 500, 700
Tenet | тенет | T4=т4, T7=т7, T8=т8
Tenet Plus | тенет плюс |
Toyota | тойота тоета | Alphard=альфард, Avensis=авенсис, Camry=камри, Corolla=королла, Crown=краун, Fortuner=фортунер, Highlander=хайлендер, Hilux=хайлюкс, Land Cruiser 200=ленд крузер крузак, Land Cruiser 300=ленд крузер крузак, Land Cruiser Prado=ленд крузер прадо, Prius=приус, RAV4=рав4, Venza=венза, Yaris=ярис
Volkswagen | фольксваген volkswagen vw | Amarok=амарок, Golf=гольф, Jetta=джетта, Multivan=мультивен, Passat=пассат, Polo=поло, Taos=таос, Teramont=терамонт, Tiguan=тигуан, Touareg=туарег, Transporter=транспортер
Volvo | вольво | S60=с60, S80=с80, S90=с90, XC40=хс40, XC60=хс60, XC70=хс70, XC90=хс90
УАЗ | uaz | Patriot=патриот, Hunter=хантер, Буханка, Профи, Пикап`),a=r(`
BYD | бид бьюд | Leopard 5=леопард бао, Song Plus=сонг плюс, Han=хан, Tang=танг, Seal=сил
Exeed | эксид | LX=лх, TXL=тхл, VX=вх, RX=рх
JAC | джак жак | J7=джей7, JS4=джейс4, JS6=джейс6, T8=т8
Li Auto | ли авто лисян lixiang | L6=л6, L7=л7, L8=л8, L9=л9
Solaris | солярис | HS, KRS, HC, KRX
Zeekr | зикр зикер | 001, 007, 009, 7X=7х, 9X=9х
Acura | акура | MDX, RDX, TLX, TSX
Aito | айто | M5, M7, M8, M9
Alfa Romeo | альфа ромео |
Aston Martin | астон мартин |
Avatr | аватр | 11, 12, 07, 06
BAIC | баик | X35, X55, U5 Plus, X75, BJ40
Bentley | бентли | Bentayga=бентайга, Continental GT=континенталь, Flying Spur=флаинг спур
Bestune | бестюн | T55, T77, T90, B70
Brilliance | бриллианс |
Bugatti | бугатти |
Buick | бьюик |
Cadillac | кадиллак | CT5, CT6, Escalade=эскалейд, SRX, XT5, XT6
Chrysler | крайслер | 300C, Pacifica=пацифика, Voyager=вояджер
Cupra | купра | Formentor=форментор, Leon=леон
Dacia | дачия |
Datsun | датсун | mi-DO=ми до, on-DO=он до
Deepal | дипал | G318, L07, S05, S07, S09
Denza | денза |
Dodge | додж | Challenger=челленджер, Charger=чарджер, Durango=дюранго, Journey=джорни, Ram=рам
Dongfeng | донгфенг дунфэн | Shine Max=шайн, 580, 600, DF6, Mage=мейдж
DS | дс |
FAW | фав | Besturn=бестурн
Ferrari | феррари |
Fiat | фиат | Albea=альбеа, Doblo=добло, Ducato=дукато
Foton | фотон | Tunland=тунланд
GAZ | газ волга газель соболь | Волга, Газель, Соболь
Genesis | генезис дженезис | G70, G80, G90, GV70, GV80
GMC | джиэмси | Yukon=юкон, Sierra=сьерра
Great Wall | грейт вол волл | Hover=ховер, Poer=поер, Wingle=вингл
Hongqi | хончи хунци | H5, H9, E-HS9, HS3, HS5, HS7
Hummer | хаммер | H2, H3
Infiniti | инфинити | EX, FX, G, M, Q50, Q70, QX50, QX56, QX60, QX70, QX80
Isuzu | исузу | D-Max=димакс
Iveco | ивеко |
Jaguar | ягуар | F-Pace=ф пейс, E-Pace, XE, XF, XJ
Jeep | джип | Cherokee=чероки, Compass=компас, Grand Cherokee=гранд чероки, Renegade=ренегат, Wrangler=вранглер рэнглер
Kaiyi | каи кайи | E5, X3, X7
KGM | кгм | Torres=торрес, Rexton=рекстон
Lamborghini | ламборгини ламба | Urus=урус, Huracan=уракан
Leapmotor | липмотор | C10, C11, C16, C01
Lifan | лифан | Solano=солано, X50, X60, Smily=смайли
Lincoln | линкольн | Navigator=навигатор, Aviator=авиатор
Livan | ливан | X3 Pro, X6 Pro, S6 Pro
Lotus | лотус |
Lynk & Co | линк ко | 01, 03, 05, 06, 08, 09, 900
Maserati | мазерати | Ghibli=гибли, Levante=леванте, Quattroporte=кватропорте
Maybach | майбах |
McLaren | макларен |
MG | мж мг эмджи | 5, 6, HS, ZS, One
Mini | мини | Cooper=купер, Countryman=кантримен
Nio | нио | ET5, ET7, ES6, ES8
Ora | ора |
Polestar | полестар | 2, 3, 4
Ram | рам | 1500
Ravon | равон | Gentra=джентра, Nexia=нексия, R2, R4
Rolls-Royce | роллс ройс ролс | Cullinan=куллинан, Ghost=гост, Phantom=фантом
Rover | ровер |
Rox | рокс | 01
Saab | сааб |
Seat | сеат | Ibiza=ибица, Leon=леон
Smart | смарт | Fortwo=форту, #1, #3
SsangYong | санг йонг сангйонг ссангйонг | Actyon=актион, Kyron=кайрон, Rexton=рекстон, Tivoli=тиволи
Soueast | соуист | S07, S09
SWM | свм | G01, G05
Tesla | тесла | Model 3=модель, Model S=модель, Model X=модель, Model Y=модель, Cybertruck=кибертрак
Voyah | воя вояж | Dream=дрим, Free=фри, Passion=пассион
Wey | вей | 05, 07, 80
Wuling | вулинг |
Xiaomi | сяоми ксиоми | SU7, YU7
Xpeng | икспенг сяопен | G6, G9, P7, X9
Yangwang | янгван | U8, U9
Zotye | зоти зотье | T600, Z300
ЗАЗ | zaz | Chance=шанс, Sens=сенс
Москвич | moskvich | 3, 6, 8, 2141`).sort((e,t)=>e.name.localeCompare(t.name,`en`)),o=[...i,...a],s=o.flatMap(e=>e.cars),c=(e,t)=>{let n=e.split(` `),r=t.replaceAll(` `,``);return t.split(` `).every(e=>n.some(t=>t.startsWith(e)))||r.length>2&&n.some((e,t)=>n.slice(t).join(``).startsWith(r))},l=({mark:e})=>`<img class="mark" src="./img/marks/${encodeURIComponent(e)}.svg" width="46" height="30" loading="lazy" alt="">`,u=t(`#picker`),d=t(`#picker-q`),f=t(`#picker-list`),p=null,m=null,h=()=>{},g=(e,t,n=``)=>`<li><button type="button" ${e}>${n}<span>${t}</span></button></li>`,_=e=>g(`data-brand="${o.indexOf(e)}"`,e.name,l(e)),v=e=>g(`data-car="${s.indexOf(e)}" ${e===m?`aria-current="true"`:``}`,p?e.name:e.full,p?``:l(e.brand)),y=(e,t)=>`${e&&`<h3>${e}</h3>`}<ul>${t.join(``)}</ul>`;function b(){let r=d.value.trim();if(t(`#picker-h`).innerHTML=p?`${l(p)}${p.name}`:`Марка`,t(`#picker-back`).hidden=!p,t(`#picker-find`).hidden=!!p,t(`#picker-n`).textContent=``,p)f.innerHTML=y(``,[...p.cars.map(v),g(`data-other`,`Другая модель`)]);else if(r){let i=function(e){let t=n(e),r=({words:e})=>t&&c(e,t);return{brands:o.filter(r),cars:s.filter(r)}}(r),a=[...i.brands.map(_),...i.cars.map(v)];a.length||(t(`#picker-n`).textContent=`Такой машины в списке нет.`),f.innerHTML=y(``,a.length?a:[g(`data-other`,`Записать «${e(r)}»`)])}else f.innerHTML=y(`Популярные`,i.map(_))+y(`Другие марки`,[...a.map(_),g(`data-other`,`Моей машины нет в списке`)]);f.classList.toggle(`plain`,!!p),f.parentElement.scrollTop=0}function x(e,n){m=e,h=n,p=null,d.value=``,b(),u.showModal(),t(`#picker-h`).focus()}function S(e){u.close(),h(e)}d.addEventListener(`input`,b),t(`#picker-find`).addEventListener(`submit`,e=>{e.preventDefault(),d.value.trim()&&f.querySelector(`button`).click()}),t(`#picker-back`).addEventListener(`click`,()=>{let e=o.indexOf(p);p=null,b();let t=f.querySelector(`[data-brand="${e}"]`);t?.scrollIntoView({block:`center`}),t?.focus()}),f.addEventListener(`click`,({target:e})=>{let n=e.closest(`button`)?.dataset;if(n){if(n.car)S(s[n.car]);else if(n.brand){if(!(p=o[n.brand]).cars.length)return S({brand:p,full:p.name});b(),t(`#picker-h`).focus()}else S(p?{brand:p,full:p.name}:{full:d.value.trim()})}}),u.addEventListener(`click`,({target:e})=>{(e===u||e.closest(`#picker-x`))&&u.close()});export{l as badge,x as open};