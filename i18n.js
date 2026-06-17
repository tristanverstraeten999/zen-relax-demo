/* Zen and Relax — meertaligheid (NL basis in HTML, EN/FR via woordenboek) */
(function(){
  // EN/FR woordenboek. Sleutels matchen data-i18n in de HTML. Waarden mogen HTML bevatten.
  const DICT={
    en:{
      "nav.home":"Home","nav.soorten":"Treatments","nav.prijzen":"Home prices","nav.afspraak":"Appointment","nav.bio":"Bio","nav.workshops":"Workshops",
      "footer.tag":"Battesti Henri · by appointment, home visits in Flemish Brabant",
      "cta.afspraak":"Make an appointment →","cta.afspraak2":"Make an appointment",
      // index
      "idx.eye":"Mobile foot care · reflexology · massage",
      "idx.h1":"A moment of <em>calm</em>,<br>at your home",
      "idx.lead":"Specialised foot care, foot reflexology, cupping and relaxing massage — at your home across Flemish Brabant. By appointment only, home visits only. Breathe in; I'll take care of the rest.",
      "cta.behandelingen":"Explore the treatments →",
      "idx.quote":"“Your feet carry you every day — give them the care they deserve.”",
      // soorten
      "soorten.eye":"Treatments","soorten.h1":"Treatments tailored<br>to <em>your body</em>",
      "soorten.lead":"From specialised foot care to a deep relaxing massage — always with personal attention, in the comfort of your home.",
      "soorten.feat.kicker":"Specialised foot care","soorten.feat.title":"Medical pedicure",
      "soorten.feat.p":"Can't cut your nails yourself — due to physical limitations, surgery, …? Then this treatment is just for you.",
      "soorten.feat.li1":"Disinfecting the feet","soorten.feat.li2":"Trimming the toenails &amp; cleaning the nail area",
      "soorten.feat.li3":"Removing calluses, corns and other foot conditions","soorten.feat.li4":"Applying a moisturising foot cream",
      "soorten.feat.advice":"Advice: every 6 to 8 weeks. Even without complaints it is both sensible and relaxing.",
      "soorten.feat.dur":"45 min",
      "soorten.gtitle":"And more for <em>body &amp; mind</em>",
      "soorten.c1.title":"Foot reflexology","soorten.c1.p":"Releasing blocked energy pathways. Your self-healing ability is stimulated and the disturbed balance restored.",
      "soorten.c2.title":"Cupping therapy","soorten.c2.p":"An age-old therapy with vacuum cups that deeply relax muscles and skin, stimulate circulation and help flush out waste.",
      "soorten.c3.title":"Relaxation massage","soorten.c3.p":"A gentle, soothing Swedish massage that relaxes the whole body — with flowing strokes, kneading and light pressure.",
      "soorten.c4.title":"Short treatment","soorten.c4.p":"A short, focused treatment in between — whenever you need a little touch-up or care.",
      // prijzen
      "prijzen.eye":"Home prices","prijzen.h1":"Fair prices,<br><em>at your home</em>",
      "prijzen.lead":"No travel, no waiting room — I come to you. By appointment only.",
      "prijzen.i1":"Specialised foot care","prijzen.i1.d":"Medical pedicure · 45 min",
      "prijzen.i2":"Short treatment","prijzen.i2.d":"Short, focused treatment · 15 min",
      "prijzen.i3":"Foot reflexology","prijzen.i4":"Cupping therapy","prijzen.i5":"Relaxation massage",
      "prijzen.i6":"Ingrown nail","prijzen.i6.d":"Specialisation (unguis incarnatus) · price incl. materials, tailored","prijzen.i6.pr":"from €25",
      "prijzen.n1.t":"By appointment","prijzen.n1.p":"Home visits only, at a time that suits you.",
      "prijzen.n2.t":"Cancellation","prijzen.n2.p":"Free of charge up to 24h before the appointment.",
      "prijzen.n3.t":"Holidays","prijzen.n3.p":"Open too — except 24–25/12 &amp; 31/12–01/01.",
      // afspraak
      "afspraak.eye":"Appointment","afspraak.h1":"Plan your <em>moment</em> of calm",
      "afspraak.lead":"By appointment only, home visits only. Let me know what you need and we'll find a time that suits you.",
      "afspraak.email":"Email","afspraak.tel":"Phone",
      "afspraak.appt":"Appointments","afspraak.appt.p":"By appointment only — personal attention, every visit.",
      "afspraak.home":"Home visits","afspraak.home.p":"A fully equipped practice, at your home across Flemish Brabant.",
      "afspraak.route":"Where I am <em>this week</em>",
      "afspraak.route.note":"A fixed weekly route through the region. Outside the list on your day? Just ask — we'll find a solution.",
      "day.mon":"Monday","day.tue":"Tuesday","day.wed":"Wednesday","day.thu":"Thursday","day.fri":"Friday",
      "afspraak.thu.place":"Group practice Basili-K-Santé",
      // bio
      "bio.eye":"Bio","bio.h1":"I'm <em>Henri</em>","bio.quote":"“For as long as I can remember, I've wanted to give massages.”",
      "bio.p1":"I recently graduated as a <b>specialised foot carer (medical pedicure)</b>. A first step in something I've long dreamed of — and I can already tell you: more will follow.",
      "bio.p2":"I work <b>by appointment only</b> and come to <b>your home</b> with my mobile practice. Calm, discreet and with the time and attention you deserve. Because caring for your body starts with truly pausing.",
      "bio.cred1":"Medical pedicure","bio.cred2":"Foot reflexology","bio.cred3":"Massage &amp; cupping",
      "bio.cta":"Get to know me — book a visit →",
      "bio.legal":"Zen and Relax — Battesti Henri · VAT BE 0806029121<br>Registered office: Koningin Astridstraat 34, 1730 Asse · home visits only",
      // workshops
      "ws.eye":"Workshops","ws.h1":"Learn to <em>feel</em>",
      "ws.lead":"Discover the power in your own hands. Learn the basics of foot reflexology and what the feet can tell you.",
      "ws.badge":"Workshop","ws.title":"Foot reflexology basics<br>+ foot analysis",
      "ws.p":"Learn the basic principles of foot reflexology and how to make a simple foot analysis. Discover what the feet reveal about your body, and practise techniques to release tension — for yourself or your loved ones.",
      "ws.m1":"Personal guidance, in a small group","ws.m2":"By appointment — <b>dates &amp; price on request</b>","ws.m3":"Flemish Brabant region",
      "ws.cta":"Interested? Get in touch →",
      "ws.soon.t":"More workshops coming soon","ws.soon.p":"Keep an eye on this page — or drop me a line and I'll let you know."
    },
    fr:{
      "nav.home":"Accueil","nav.soorten":"Soins","nav.prijzen":"Prix à domicile","nav.afspraak":"Rendez-vous","nav.bio":"Bio","nav.workshops":"Ateliers",
      "footer.tag":"Battesti Henri · sur rendez-vous, visites à domicile dans le Brabant flamand",
      "cta.afspraak":"Prendre rendez-vous →","cta.afspraak2":"Prendre rendez-vous",
      "idx.eye":"Soins des pieds · réflexologie · massage à domicile",
      "idx.h1":"Un moment de <em>calme</em>,<br>chez vous",
      "idx.lead":"Soins des pieds spécialisés, réflexologie plantaire, cupping et massage relaxant — chez vous dans le Brabant flamand. Uniquement sur rendez-vous, uniquement à domicile. Respirez, je m'occupe du reste.",
      "cta.behandelingen":"Découvrir les soins →",
      "idx.quote":"« Vos pieds vous portent chaque jour — offrez-leur les soins qu'ils méritent. »",
      "soorten.eye":"Soins","soorten.h1":"Des soins adaptés<br>à <em>votre corps</em>",
      "soorten.lead":"Du soin des pieds spécialisé au massage profondément relaxant — toujours avec une attention personnelle, dans le confort de votre foyer.",
      "soorten.feat.kicker":"Soin des pieds spécialisé","soorten.feat.title":"Pédicure médicale",
      "soorten.feat.p":"Vous ne parvenez pas à couper vos ongles vous-même — limitations physiques, opération, … ? Alors ce soin est fait pour vous.",
      "soorten.feat.li1":"Désinfection des pieds","soorten.feat.li2":"Coupe des ongles &amp; nettoyage du contour de l'ongle",
      "soorten.feat.li3":"Élimination des callosités, cors et autres affections du pied","soorten.feat.li4":"Application d'une crème hydratante pour les pieds",
      "soorten.feat.advice":"Conseil : toutes les 6 à 8 semaines. Même sans gêne, c'est à la fois judicieux et relaxant.",
      "soorten.feat.dur":"45 min",
      "soorten.gtitle":"Et plus encore pour <em>le corps &amp; l'esprit</em>",
      "soorten.c1.title":"Réflexologie plantaire","soorten.c1.p":"Libérer les voies énergétiques bloquées. Votre capacité d'auto-guérison est stimulée et l'équilibre perturbé rétabli.",
      "soorten.c2.title":"Cupping (ventouses)","soorten.c2.p":"Une thérapie ancestrale par ventouses qui détend profondément muscles et peau, stimule la circulation et aide à évacuer les toxines.",
      "soorten.c3.title":"Massage relaxant","soorten.c3.p":"Un massage suédois doux et apaisant qui détend tout le corps — effleurages, pétrissages et pressions légères.",
      "soorten.c4.title":"Petit soin","soorten.c4.p":"Un soin court et ciblé entre deux — quand vous avez besoin d'une petite retouche ou attention.",
      "prijzen.eye":"Prix à domicile","prijzen.h1":"Des prix justes,<br><em>chez vous</em>",
      "prijzen.lead":"Pas de déplacement, pas de salle d'attente — je viens à vous. Uniquement sur rendez-vous.",
      "prijzen.i1":"Soin des pieds spécialisé","prijzen.i1.d":"Pédicure médicale · 45 min",
      "prijzen.i2":"Petit soin","prijzen.i2.d":"Soin court et ciblé · 15 min",
      "prijzen.i3":"Réflexologie plantaire","prijzen.i4":"Cupping (ventouses)","prijzen.i5":"Massage relaxant",
      "prijzen.i6":"Ongle incarné","prijzen.i6.d":"Spécialisation (unguis incarnatus) · prix matériel inclus, sur mesure","prijzen.i6.pr":"dès 25 €",
      "prijzen.n1.t":"Sur rendez-vous","prijzen.n1.p":"Uniquement à domicile, à un moment qui vous convient.",
      "prijzen.n2.t":"Annulation","prijzen.n2.p":"Gratuite jusqu'à 24h avant le rendez-vous.",
      "prijzen.n3.t":"Jours fériés","prijzen.n3.p":"Ouvert aussi — sauf 24–25/12 &amp; 31/12–01/01.",
      "afspraak.eye":"Rendez-vous","afspraak.h1":"Planifiez votre <em>moment</em> de calme",
      "afspraak.lead":"Uniquement sur rendez-vous, uniquement à domicile. Dites-moi ce dont vous avez besoin et nous trouverons un moment qui vous convient.",
      "afspraak.email":"E-mail","afspraak.tel":"Téléphone",
      "afspraak.appt":"Rendez-vous","afspraak.appt.p":"Uniquement sur rendez-vous — attention personnelle à chaque visite.",
      "afspraak.home":"Visites à domicile","afspraak.home.p":"Une pratique entièrement équipée, chez vous dans le Brabant flamand.",
      "afspraak.route":"Où je suis <em>cette semaine</em>",
      "afspraak.route.note":"Un itinéraire hebdomadaire fixe à travers la région. En dehors de la liste le jour qui vous convient ? Demandez — nous trouverons une solution.",
      "day.mon":"Lundi","day.tue":"Mardi","day.wed":"Mercredi","day.thu":"Jeudi","day.fri":"Vendredi",
      "afspraak.thu.place":"Cabinet de groupe Basili-K-Santé",
      "bio.eye":"Bio","bio.h1":"Je suis <em>Henri</em>","bio.quote":"« Depuis tout petit, je veux donner des massages. »",
      "bio.p1":"Je viens d'obtenir mon diplôme de <b>soigneur des pieds spécialisé (pédicure médicale)</b>. Un premier pas vers quelque chose dont je rêve depuis longtemps — et je peux déjà vous le dire : il y en aura d'autres.",
      "bio.p2":"Je travaille <b>uniquement sur rendez-vous</b> et je viens <b>chez vous</b> avec ma pratique mobile. Au calme, en toute discrétion et avec le temps et l'attention que vous méritez. Car prendre soin de son corps commence par vraiment s'arrêter.",
      "bio.cred1":"Pédicure médicale","bio.cred2":"Réflexologie plantaire","bio.cred3":"Massage &amp; ventouses",
      "bio.cta":"Faisons connaissance — réservez une visite →",
      "bio.legal":"Zen and Relax — Battesti Henri · TVA BE 0806029121<br>Siège administratif : Koningin Astridstraat 34, 1730 Asse · à domicile uniquement",
      "ws.eye":"Ateliers","ws.h1":"Apprendre à <em>ressentir</em>",
      "ws.lead":"Découvrez le pouvoir de vos propres mains. Apprenez les bases de la réflexologie plantaire et ce que les pieds peuvent révéler.",
      "ws.badge":"Atelier","ws.title":"Bases de la réflexologie plantaire<br>+ analyse du pied",
      "ws.p":"Apprenez les principes de base de la réflexologie plantaire et comment réaliser une analyse simple du pied. Découvrez ce que les pieds révèlent de votre corps, et pratiquez des techniques pour relâcher les tensions — pour vous ou vos proches.",
      "ws.m1":"Accompagnement personnel, en petit groupe","ws.m2":"Sur rendez-vous — <b>dates &amp; prix sur demande</b>","ws.m3":"Région du Brabant flamand",
      "ws.cta":"Intéressé(e) ? Contactez-moi →",
      "ws.soon.t":"D'autres ateliers arrivent bientôt","ws.soon.p":"Gardez un œil sur cette page — ou faites-moi signe et je vous tiendrai au courant."
    }
  };
  const BREATH={nl:["Adem in…","Adem uit…"],en:["Breathe in…","Breathe out…"],fr:["Inspirez…","Expirez…"]};

  // cache NL-origineel
  const els=[...document.querySelectorAll("[data-i18n]")];
  els.forEach(el=>el.setAttribute("data-nl",el.innerHTML));

  let cur="nl";
  function apply(lang){
    cur=lang; document.documentElement.lang=lang;
    els.forEach(el=>{
      const k=el.getAttribute("data-i18n");
      if(lang==="nl"){ el.innerHTML=el.getAttribute("data-nl"); }
      else { const v=DICT[lang] && DICT[lang][k]; el.innerHTML = v!=null ? v : el.getAttribute("data-nl"); }
    });
    document.querySelectorAll(".langsel button").forEach(b=>b.classList.toggle("on",b.dataset.l===lang));
    try{ localStorage.setItem("zr_lang",lang); }catch(e){}
    window.__zrLang=lang;
  }
  window.__zrBreath=()=>BREATH[cur]||BREATH.nl;

  // taalknop injecteren (zwevend, rechtsboven)
  const sel=document.createElement("div"); sel.className="langsel";
  ["nl","en","fr"].forEach(l=>{ const b=document.createElement("button"); b.dataset.l=l; b.textContent=l.toUpperCase();
    b.addEventListener("click",()=>apply(l)); sel.appendChild(b); });
  document.body.appendChild(sel);

  let start="nl"; try{ start=localStorage.getItem("zr_lang")||"nl"; }catch(e){}
  const qp=new URLSearchParams(location.search).get("lang"); if(qp&&["nl","en","fr"].includes(qp)) start=qp;
  apply(start);
})();
