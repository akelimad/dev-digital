
const LT='Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore sed quia sit molestias ab sequi corrupti quis ? Molestias nobis aperiam, quod ratione tempora accusamus.';
const D=[
{id:'sq',t:'1. Squelette HTML',l:'Toute page HTML5 suit la même structure. Règles du W3C : balises en minuscules, bien imbriquées, toujours fermées, valeurs d’attributs entre guillemets droits ("…").',
items:[
{t:'<!DOCTYPE html> + <html> + <head> + <body>',r:'Indique au navigateur que la page est en HTML5 et sépare les infos techniques (head) du contenu visible (body).',u:'Première chose écrite dans chaque fichier .html.',c:`<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Ma première page">
  <title>Ma page<\/title>
<\/head>
<body>
  <h1>Bonjour<\/h1>
  <p>Ma première page web.<\/p>
<\/body>
<\/html>`},
{t:'<meta> et <title>',r:'meta charset gère les accents ; viewport rend la page responsive ; title s’affiche dans l’onglet et dans Google.',u:'Toujours dans <head>. Pas de balise de fermeture pour <meta>.',c:`<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Boutique – Accueil<\/title>`,n:1}]},
{id:'tx',t:'2. Texte',l:'Balises de contenu : titres, paragraphes, mise en valeur.',items:[
{t:'<h1> à <h6>',r:'Titres hiérarchiques (h1 = le plus important).',u:'Un seul h1 par page ; h2, h3… pour les sous-parties (important pour le SEO et l’accessibilité).',c:`<h1>Mon site<\/h1>
<h2>Section<\/h2>
<h3>Sous-section<\/h3>`},
{t:'<p>, <br>, <hr>',r:'p = paragraphe ; br = retour à la ligne ; hr = ligne de séparation thématique.',u:'p pour tout texte courant. br seulement dans une adresse ou un poème, jamais pour espacer (utiliser le CSS).',c:`<p>Premier paragraphe.<\/p>
<p>Ligne 1<br>Ligne 2<\/p>
<hr>
<p>Après la séparation.<\/p>`},
{t:'<strong>, <em>, <mark>, <small>, <sub>, <sup>',r:'strong = très important (gras) ; em = accentué (italique) ; mark = surligné ; small = note ; sub/sup = indice/exposant.',u:'Remplacent <b> et <i> quand le sens compte. H<sub>2<\/sub>O, x<sup>2<\/sup>.',c:`<p>Texte <strong>important<\/strong>, <em>accentué<\/em>
et <mark>surligné<\/mark>.<\/p>
<p>H<sub>2<\/sub>O et x<sup>2<\/sup> <small>(note)<\/small><\/p>`},
{t:'<pre>, <code>, <blockquote>, <abbr>',r:'pre conserve espaces et sauts de ligne ; code = extrait de code ; blockquote = citation ; abbr = abréviation avec infobulle.',u:'Cours de programmation, citations, sigles (survoler OFPPT).',c:`<pre><code>let x = 5;
console.log(x);<\/code><\/pre>
<blockquote>Citation d'un auteur<\/blockquote>
<abbr title="Office de la Formation Professionnelle">OFPPT<\/abbr>`}]},
{id:'ls',t:'3. Listes',l:'Trois types de listes.',items:[
{t:'<ul>, <ol>, <li>',r:'ul = liste à puces ; ol = liste numérotée ; li = élément.',u:'Menus de navigation (ul + liens), étapes (ol), énumérations.',c:`<ul>
  <li>HTML<\/li>
  <li>CSS<\/li>
<\/ul>
<ol type="1" start="1">
  <li>Installer VS Code<\/li>
  <li>Créer index.html<\/li>
<\/ol>`},
{t:'<dl>, <dt>, <dd>',r:'Liste de définitions : terme (dt) + description (dd).',u:'Glossaires, fiches techniques.',c:`<dl>
  <dt>HTML<\/dt><dd>Langage de balisage<\/dd>
  <dt>CSS<\/dt><dd>Langage de mise en forme<\/dd>
<\/dl>`}]},
{id:'ln',t:'4. Liens',l:'L’hyperlien est le cœur du web.',items:[
{t:'<a href="…">',r:'Crée un lien vers une page, un fichier, une ancre, un mail ou un téléphone.',u:'target="_blank" + rel="noopener" pour ouvrir un site externe dans un nouvel onglet.',c:`<a href="page2.html">Page 2<\/a>
<a href="https://www.ofppt.ma" target="_blank" rel="noopener">OFPPT<\/a>
<a href="#bas">Aller en bas<\/a>
<a href="mailto:contact@exemple.ma">Écrire<\/a>
<a href="tel:+212600000000">Appeler<\/a>
<p id="bas">Ancre ici.<\/p>`}]},
{id:'mm',t:'5. Images, audio, vidéo',l:'Contenu multimédia natif HTML5 (plus de plugin Flash ni <embed>).',items:[
{t:'<img> et <figure>',r:'Affiche une image. alt est obligatoire (accessibilité, image cassée, SEO).',u:'figure + figcaption pour une image légendée. width/height évitent les sauts de mise en page.',c:`<figure>
  <img src="https://picsum.photos/id/10/200/120" alt="Forêt" width="200" height="120">
  <figcaption>Une forêt<\/figcaption>
<\/figure>`},
{t:'<audio> et <video>',r:'Lecteurs intégrés. L’attribut controls affiche les boutons.',u:'Prévoir un texte de secours à l’intérieur ; préférer mp4 (vidéo) et mp3 (audio).',c:`<audio controls src="son.mp3">Audio non supporté<\/audio>
<video controls width="300" poster="affiche.jpg">
  <source src="video.mp4" type="video/mp4">
  Vidéo non supportée
<\/video>`,n:1}]},
{id:'tb',t:'6. Tableaux',l:'À utiliser pour des données, jamais pour la mise en page.',items:[
{t:'<table>, <thead>, <tbody>, <tr>, <th>, <td>',r:'table = tableau ; tr = ligne ; th = cellule d’en-tête ; td = cellule ; thead/tbody structurent.',u:'Listes d’employés, emplois du temps. colspan/rowspan fusionnent des cellules. La mise en forme (bordures, alignement) se fait en CSS, pas avec border= ou align=.',c:`<style>table{border-collapse:collapse}th,td{border:1px solid #888;padding:6px 12px}<\/style>
<table>
  <caption>Employés<\/caption>
  <thead><tr><th>Nom<\/th><th>Poste<\/th><\/tr><\/thead>
  <tbody>
    <tr><td>Sara<\/td><td>Développeuse<\/td><\/tr>
    <tr><td colspan="2">Total : 1<\/td><\/tr>
  <\/tbody>
<\/table>`}]},
{id:'se',t:'7. Balises sémantiques',l:'Elles donnent du sens à la page (SEO, lecteurs d’écran) au lieu d’empiler des <div>.',items:[
{t:'<header>, <nav>, <main>, <section>, <article>, <aside>, <footer>',r:'header = en-tête ; nav = menu ; main = contenu principal (un seul) ; section = bloc thématique ; article = contenu autonome ; aside = contenu annexe ; footer = pied de page.',u:'Structure de presque tous les sites modernes.',c:`<header><h1>Mon blog<\/h1>
  <nav><a href="#">Accueil<\/a> <a href="#">Contact<\/a><\/nav>
<\/header>
<main>
  <article><h2>Article 1<\/h2><p>Texte…<\/p><\/article>
  <aside>Publicité<\/aside>
<\/main>
<footer>© 2026<\/footer>`},
{t:'<div> et <span>',r:'Conteneurs neutres : div = bloc, span = en ligne.',u:'Seulement quand aucune balise sémantique ne convient, pour regrouper et styliser avec CSS.',c:`<div class="carte">
  <p>Prix : <span style="color:red">99 DH<\/span><\/p>
<\/div>`}]},
{id:'fo',t:'8. Formulaires',l:'Collecter les données de l’utilisateur.',items:[
{t:'<form>, <label>, <input>, <button>',r:'form regroupe les champs et envoie les données (action, method) ; label décrit un champ (cliquable avec for/id) ; input = saisie ; button = envoi.',u:'Connexion, inscription, contact. method="post" pour les données sensibles.',c:`<form action="/envoyer" method="post">
  <label for="nom">Nom :<\/label>
  <input type="text" id="nom" name="nom" placeholder="Votre nom" required>
  <button type="submit">Envoyer<\/button>
<\/form>`},
{t:'Types de <input> HTML5',r:'Le type active clavier adapté et contrôle automatique.',u:'email, password, number, date, tel, url, color, range, file, search.',c:`<input type="email" placeholder="email"><br>
<input type="password" placeholder="mot de passe"><br>
<input type="number" min="0" max="10"><br>
<input type="date"> <input type="color"> <input type="range">`},
{t:'<textarea>, <select>, radio, checkbox',r:'textarea = texte long ; select/option = liste déroulante ; radio = un seul choix (même name) ; checkbox = choix multiples.',u:'Questionnaires, préférences.',c:`<textarea rows="2" cols="25" placeholder="Message"><\/textarea><br>
<select name="ville"><option>Rabat<\/option><option>Casablanca<\/option><\/select><br>
<input type="radio" name="s" id="m"><label for="m">Homme<\/label>
<input type="radio" name="s" id="f"><label for="f">Femme<\/label><br>
<input type="checkbox" id="c"><label for="c">J'accepte<\/label>`},
{t:'Validation : required, pattern, minlength, maxlength',r:'Le navigateur bloque l’envoi si les données sont invalides, sans JavaScript.',u:'pattern prend une expression régulière ; novalidate sur le form désactive la validation.',c:`<form>
  <input type="text" required minlength="3" maxlength="10" placeholder="3 à 10 car.">
  <input type="text" pattern="[0-9]{10}" title="10 chiffres" placeholder="Téléphone">
  <button>Valider<\/button>
<\/form>`}]},
{id:'c1',t:'9.1 Présentation du CSS',l:'CSS (Cascading Style Sheets) = la mise en forme de la page. HTML décrit le contenu, CSS décrit l’apparence : couleurs, tailles, polices, positions. Syntaxe : sélecteur { propriété: valeur; }',items:[
{t:'Anatomie d’une règle CSS',r:'Une règle = un sélecteur (qui ?) + un bloc { } de déclarations (quoi ?). Chaque déclaration = propriété: valeur; avec un point-virgule.',u:'Un commentaire CSS s’écrit /* … */. Si deux règles se contredisent à force égale, la dernière écrite l’emporte.',c:`<style>p{color:blue;font-size:20px}</style>
<p>Mon paragraphe</p>`,xh:['Élément','Rôle'],x:[['p','Sélecteur : cible tous les paragraphes.'],['{ … }','Bloc qui contient les déclarations de la règle.'],['color: blue;','Déclaration : la propriété color prend la valeur blue.'],['font-size: 20px;','Seconde déclaration, séparée par un point-virgule.']]},
{t:'À toi de jouer : modifie le CSS',r:'Change les valeurs dans le code ci-dessous : le résultat se met à jour pendant que tu tapes.',u:'Essaie : color: red; font-size: 32px; ajoute border: 2px solid blue; ou background: yellow;',n:1,c:'',E:`<style>
  p {
    color: blue;
    font-size: 20px;
  }
</style>
<p>Mon paragraphe</p>
<p>Un second paragraphe</p>`}]},
{id:'c2',t:'9.2 Types d’intégration du CSS',l:'Trois façons d’appliquer du CSS à une page.',items:[
{t:'Externe, interne, inline',r:'Externe : fichier .css lié avec <link> (recommandé). Interne : balise <style> dans <head>. Inline : attribut style sur une balise.',u:'Externe = un fichier pour tout le site. Interne = une seule page. Inline = un seul élément ; à éviter, sauf test rapide.',n:1,c:`<!\-- 1. Externe : dans le <head> de la page -->
<link rel="stylesheet" href="style.css">

<!\-- Contenu du fichier style.css -->
p {
  color: blue;
}

<!\-- 2. Interne : dans le <head> -->
<style>
  p { color: green; }
</style>

<!\-- 3. Inline : sur la balise -->
<p style="color: red;">Texte</p>`},
{t:'Qui gagne si les trois sont présents ?',r:'Quand plusieurs règles visent le même élément, la plus proche de l’élément gagne : inline > interne > externe.',u:'Coche et décoche chaque type, et regarde la couleur du texte.',n:1,c:'',L:{controls:[{k:'e',label:'externe (bleu)',type:'check',v:true},{k:'i',label:'interne (vert)',type:'check',v:true},{k:'l',label:'inline (rouge)',type:'check',v:true}],
build:v=>{const C='<!\-- ';return{css:(v.e?'p{color:blue}':'')+(v.i?'p{color:green}':''),html:'<p'+(v.l?' style="color: red;"':'')+'>De quelle couleur suis-je ?</p>',
code:(v.e?'<link rel="stylesheet" href="style.css">\n'+C+'style.css : p { color: blue; } -->\n':'')+(v.i?'<style>\n  p { color: green; }\n</style>\n':'')+'<p'+(v.l?' style="color: red;"':'')+'>De quelle couleur suis-je ?</p>'}}}}]},
{id:'c3',t:'9.3 Codification des couleurs',l:'Une même couleur s’écrit de plusieurs façons.',items:[
{t:'Nom, #hexadécimal, rgb(), hsl()',r:'Nom : red, blue, green… (140 noms). Hexa : #RRGGBB (2 chiffres par canal rouge, vert, bleu). rgb(R, G, B) : 3 valeurs de 0 à 255. hsl(teinte 0–360, saturation %, luminosité %). rgba() et hsla() ajoutent la transparence (0 à 1).',u:'Le #hexa est le plus répandu (copié depuis Canva, Figma…). hsl est pratique pour faire des variantes plus claires ou plus foncées.',c:`<style>.a{background:red}.b{background:#ff0000}.c{background:rgb(255,0,0)}.d{background:hsl(0,100%,50%)}.e{background:rgba(255,0,0,0.4);color:#000}div{color:#fff;padding:8px;margin:4px 0}</style>
<div class="a">red (nom)</div>
<div class="b">#ff0000 (hexa)</div>
<div class="c">rgb(255, 0, 0)</div>
<div class="d">hsl(0, 100%, 50%)</div>
<div class="e">rgba(255, 0, 0, 0.4) : transparent</div>`},
{t:'Mélangeur : fabrique ta couleur',r:'Déplace les curseurs : la même couleur s’affiche en rgb, #hexa et hsl.',u:'0 = canal éteint, 255 = canal à fond. rgb(0,0,0) = noir, rgb(255,255,255) = blanc. alpha : 1 = opaque, 0 = invisible.',n:1,c:'',L:{controls:[{k:'r',label:'R',type:'range',min:0,max:255,v:255},{k:'g',label:'G',type:'range',min:0,max:255,v:0},{k:'b',label:'B',type:'range',min:0,max:255,v:0},{k:'a',label:'alpha',type:'range',min:0,max:1,step:0.1,v:1}],
build:v=>({css:'.c{background:'+(v.a<1?'rgba('+v.r+', '+v.g+', '+v.b+', '+v.a+')':'rgb('+v.r+', '+v.g+', '+v.b+')')+';padding:24px;border:1px solid #888}',html:'<div class="c">Ma couleur</div>',note:'Hexa : #'+[v.r,v.g,v.b].map(x=>x.toString(16).padStart(2,'0')).join('')+' | '+hsl(v.r,v.g,v.b)}) }}]},
{id:'c4',t:'9.4 Unités de mesure',l:'Unités absolues (taille fixe) et relatives (qui dépendent d’autre chose : parent, police, fenêtre).',items:[
{t:'Vue d’ensemble',r:'Absolues : px, pt, mm, cm, in. Relatives : %, em, rem, vw, vh, vmin, vmax.',u:'Textes en rem, largeurs de blocs en % ou max-width, tailles liées à l’écran en vw / vh.',xh:['Unité','Relative à…'],x:[['px','Absolue : un pixel d’écran.'],['pt, mm, cm, in','Absolues : unités d’impression.'],['%','La même propriété du parent (width : sa largeur, height : sa hauteur).'],['em','La taille de police (celle du parent pour font-size).'],['rem','La taille de police de <html> (16px par défaut).'],['vw / vh','1 % de la largeur / de la hauteur de la fenêtre.'],['vmin / vmax','1 % de la plus petite / de la plus grande dimension de la fenêtre.']],n:1,c:''},
{t:'Unités absolues : px, pt, mm, cm, in',r:'Elles ont toujours la même taille : 1in = 96px = 2.54cm = 25.4mm = 72pt. Les cinq barres ci-dessous ont la même longueur.',u:'px pour l’écran ; pt, mm, cm, in surtout pour l’impression. 1pt ≈ 1,33px ; 1cm ≈ 37,8px ; 1mm ≈ 3,78px.',c:`<style>.b{background:blue;color:#fff;height:26px;margin:4px 0}</style>
<div class="b" style="width:96px">96px</div>
<div class="b" style="width:72pt">72pt</div>
<div class="b" style="width:25.4mm">25.4mm</div>
<div class="b" style="width:2.54cm">2.54cm</div>
<div class="b" style="width:1in">1in</div>`},
{t:'% : relatif au parent',r:'width: 50% = la moitié de la largeur du parent ; height: 50% = la moitié de la hauteur du parent.',u:'height en % ne marche que si le parent a une hauteur définie.',c:`<style>.p{width:80%;height:200px;background:gray}.e{width:50%;height:50%;background:#bedd35;display:flex;align-items:center;justify-content:center}</style>
<div class="p">
  <div class="e">50% × 50%</div>
</div>`},
{t:'em et rem : la police comme référence',r:'em suit la taille de police du parent ; rem suit uniquement celle de <html> (16px par défaut).',u:'Change la police du parent : le texte en em bouge, celui en rem non. Change celle de <html> : le rem bouge.',n:1,c:'',L:{controls:[{k:'h',label:'font-size de <html>',type:'range',min:12,max:24,v:16,u:'px'},{k:'p',label:'font-size du parent',type:'range',min:10,max:40,v:22,u:'px'}],
build:v=>({css:'html{font-size:'+v.h+'px}.parent{font-size:'+v.p+'px;border:2px dashed blue;padding:6px}.em{font-size:1em}.rem{font-size:1rem}',html:'<div class="parent">Parent\n  <p class="em">1em : suit le parent</p>\n  <p class="rem">1rem : suit la racine</p>\n</div>'})}},
{t:'vw, vh, vmin, vmax : width et height',r:'1vw = 1 % de la largeur de la fenêtre, 1vh = 1 % de sa hauteur. width: 50vw = moitié de la largeur de la fenêtre ; height: 50vh = moitié de sa hauteur. vmin / vmax = la plus petite / la plus grande des deux dimensions.',u:'height: 100vh : une section qui remplit tout l’écran. Ici la « fenêtre » est la zone de résultat (300px de haut) : réduis la fenêtre du navigateur pour voir la largeur bouger. Chaque case du quadrillage = 10 % de la fenêtre.',w:'<b>À essayer :</b> pour height, choisis % : rien ne s’affiche, car le parent n’a pas de hauteur. vh, lui, ne dépend pas du parent. Compare aussi vmin et vmax : ici la fenêtre est plus large que haute.',n:1,c:'',L:{h:300,grid:1,controls:[{k:'wn',label:'width',type:'range',min:0,max:100,v:50},{k:'wu',label:'unité de width',type:'select',opts:['vw','vh','vmin','vmax','%','px'],v:'vw'},{k:'hn',label:'height',type:'range',min:0,max:100,v:50},{k:'hu',label:'unité de height',type:'select',opts:['vh','vw','vmin','vmax','%','px'],v:'vh'}],
build:v=>({css:'.box{width:'+v.wn+v.wu+';height:'+v.hn+v.hu+';background:orange;display:flex;align-items:center;justify-content:center;text-align:center}',html:'<div class="box">width: '+v.wn+v.wu+'<br>height: '+v.hn+v.hu+'</div>'})}}]},
{id:'c5',t:'9.5 Positions (center, left, right)',l:'Aligner le texte et placer des blocs à gauche, au centre ou à droite. Pour les vraies mises en page, voir Flexbox (section 10).',items:[
{t:'text-align : aligner le texte',r:'Aligne le contenu à l’intérieur de son bloc : left, center, right ou justify.',u:'justify étire les lignes sur toute la largeur : il ne se voit qu’avec au moins 3 lignes (la dernière reste à gauche). Le bloc est volontairement étroit. S’applique au bloc parent ; remplace <center>.',n:1,c:'',L:{controls:[{k:'a',label:'text-align',type:'select',opts:['left','center','right','justify'],v:'left'}],
build:v=>({css:'p{width:300px;max-width:100%;text-align:'+v.a+';background:#e8f1f1;padding:8px}',html:'<p>'+LT+'</p>'})}},
{t:'Les 4 alignements côte à côte',r:'Même texte, quatre alignements : left (par défaut), center, right, justify.',u:'Avec justify, chaque ligne (sauf la dernière) touche les deux bords : les espaces entre les mots s’agrandissent.',c:`<style>td{padding:10px;width:25%}</style>
<table>
  <tr style="text-align:center">
    <td>left</td><td>center</td><td>right</td><td>justify</td>
  </tr>
  <tr>
    <td style="text-align:left">${LT}</td>
    <td style="text-align:center">${LT}</td>
    <td style="text-align:right">${LT}</td>
    <td style="text-align:justify">${LT}</td>
  </tr>
</table>`},
{t:'margin : auto pour centrer un bloc',r:'Un bloc qui a une largeur se centre avec margin: 0 auto ; margin-left: auto le pousse à droite.',u:'Ça ne marche que si width est définie (sinon le bloc prend toute la largeur). Fais varier la largeur et la marge.',n:1,c:'',L:{controls:[{k:'w',label:'width',type:'range',min:60,max:400,step:10,v:200,u:'px'},{k:'m',label:'margin',type:'select',opts:['0','0 auto','0 0 0 auto'],v:'0 auto'}],
build:v=>({css:'.box{width:'+v.w+'px;margin:'+v.m+';background:blue;color:#fff;padding:10px;text-align:center}',html:'<div class="box">Mon bloc</div>'})}},
{t:'float : left / right (habillage)',r:'float sort un élément du flux et le place à gauche ou à droite ; le texte l’entoure.',u:'Utile pour une image dans un article. Pour arrêter l’habillage, on utilise clear: both sur l’élément suivant. Pour une mise en page, préférer Flexbox.',n:1,c:'',L:{controls:[{k:'f',label:'float',type:'select',opts:['none','left','right'],v:'left'}],
build:v=>({css:'.f{float:'+v.f+';width:90px;height:70px;background:blue;color:#fff;margin:4px 12px;text-align:center}',html:'<div class="f">Boîte</div>\n<p>Le texte entoure la boîte flottante : il coule à côté d’elle tant qu’il reste de la place, puis il passe dessous. C’est le principe d’une image insérée dans un article de journal.</p>'})}},
{t:'vertical-align : dans une cellule',r:'Place le contenu d’une cellule de tableau en haut (top), au milieu (middle) ou en bas (bottom).',u:'Ne marche que sur les cellules (td, th) et les éléments en ligne. La cellule doit être plus haute que son contenu pour voir la différence.',n:1,c:'',L:{controls:[{k:'v',label:'vertical-align',type:'select',opts:['top','middle','bottom'],v:'middle'}],
build:v=>({css:'td{height:160px;width:280px;vertical-align:'+v.v+'}',html:'<table>\n  <tr>\n    <td>Texte court dans une cellule haute</td>\n  </tr>\n</table>'})}},
{t:'vertical-align : image et texte sur une ligne',r:'Aligne une image (ou un bloc en ligne) par rapport au texte voisin : baseline (défaut), top, middle, bottom.',u:'middle est pratique pour un logo à côté d’un texte. Le carré vert remplace une image.',n:1,c:'',L:{controls:[{k:'v',label:'vertical-align',type:'select',opts:['baseline','top','middle','bottom'],v:'middle'}],
build:v=>({css:'.img{display:inline-block;width:60px;height:60px;background:blue;vertical-align:'+v.v+'}',html:'<div>\n  <span class="img"></span>\n  <span>Lorem ipsum, dolor sit amet consectetur.</span>\n</div>'})}},
{t:'direction : sens d’écriture (arabe, hébreu)',r:'direction: rtl écrit de droite à gauche ; ltr (par défaut) de gauche à droite. unicode-bidi gère les textes qui mélangent les deux sens.',u:'Indispensable pour un site en arabe : change aussi l’alignement par défaut, la ponctuation et l’ordre des liens. Équivalent en HTML : dir="rtl".',n:1,c:'',L:{controls:[{k:'d',label:'direction',type:'select',opts:['ltr','rtl'],v:'rtl'}],
build:v=>({css:'div{direction:'+v.d+'}',html:'<div>\n  <p>لوريم إيبسوم(Lorem Ipsum) هو ببساطة نص شكلي (بمعنى أن الغاية هي الشكل وليس المحتوى) ويُستخدم في صناعات المطابع ودور النشر.</p>\n  <a href="#">مجموعة</a>\n  <a href="#">لأحرف بشكل</a>\n  <span>عشوائي</span>\n</div>'})}}]},
{id:'c6',t:'9.6 Fonts',l:'Choisir et régler la police du texte.',items:[
{t:'Propriétés de police et de texte',r:'font-family (police + police de secours), font-size, font-weight (gras), font-style (italique), text-decoration, text-transform, letter-spacing (espace entre lettres), line-height (hauteur de ligne).',u:'font-family : toujours terminer par une famille générique (serif, sans-serif, monospace). line-height de 1.4 à 1.6 pour un texte lisible.',n:1,c:'',L:{controls:[{k:'f',label:'font-family',type:'select',opts:['Arial, sans-serif','Georgia, serif','"Courier New", monospace','"Trebuchet MS", sans-serif','cursive'],v:'Arial, sans-serif'},{k:'s',label:'font-size',type:'range',min:10,max:40,v:18,u:'px'},{k:'w',label:'font-weight',type:'select',opts:['normal','bold'],v:'normal'},{k:'i',label:'font-style',type:'select',opts:['normal','italic'],v:'normal'},{k:'d',label:'text-decoration',type:'select',opts:['none','underline','line-through','overline'],v:'none'},{k:'t',label:'text-transform',type:'select',opts:['none','uppercase','lowercase','capitalize'],v:'none'},{k:'l',label:'letter-spacing',type:'range',min:0,max:10,v:0,u:'px'},{k:'h',label:'line-height',type:'range',min:1,max:2.5,step:0.1,v:1.5}],
build:v=>({css:'p{font-family:'+v.f+';font-size:'+v.s+'px;font-weight:'+v.w+';font-style:'+v.i+';text-decoration:'+v.d+';text-transform:'+v.t+';letter-spacing:'+v.l+'px;line-height:'+v.h+'}',html:'<p>Le CSS donne du style au texte. Change les réglages pour voir l’effet sur ce paragraphe de plusieurs lignes, afin de bien comprendre chaque propriété.</p>'})}},
{t:'Polices du web (Google Fonts)',r:'Une police absente de l’ordinateur du visiteur se charge depuis Internet avec <link>, puis s’utilise dans font-family.',u:'Toujours garder une police de secours après la police choisie. Connexion Internet nécessaire pour voir le résultat.',c:`<link href="https://fonts.googleapis.com/css2?family=Ubuntu:wght@400;700&display=swap" rel="stylesheet">
<style>h3{font-family:Ubuntu,sans-serif}</style>
<h3>Bienvenue avec la police Ubuntu</h3>`},
{t:'@font-face : une police de ton dossier',r:'@font-face déclare une police personnalisée (fichier .ttf, .woff2) rangée dans ton dossier, avec un nom de ton choix, utilisable ensuite dans font-family.',u:'Place le fichier dans un dossier fonts/ à côté de index.html. Sans le fichier, la police de secours s’affiche.',c:`<style>@font-face{font-family:"ma-police";src:url(fonts/PlaywriteUS-Regular.ttf)}h1{font-family:"ma-police",sans-serif}</style>
<h1>Bienvenue DEV 101</h1>`}]},
{id:'c7',t:'9.7 Sélecteurs simples',l:'Choisir à quels éléments s’applique une règle : par balise, par classe ou par id.',items:[
{t:'Élément, .classe et #id',r:'Élément : le nom de la balise. Classe : . + nom, réutilisable sur plusieurs éléments. Id : # + nom, unique dans la page.',u:'Le plus courant : les classes. Un élément peut avoir plusieurs classes : class="alerte gros".',xh:['Sélecteur','Cible'],x:[['h2','Toutes les balises h2.'],['.alerte','Tous les éléments avec class="alerte".'],['#titre','L’unique élément avec id="titre".'],['*','Tous les éléments.']],c:`<style>h2{color:blue}.alerte{background:yellow;padding:8px}#titre{text-decoration:underline}</style>
<h2>Sélecteur d’élément</h2>
<p class="alerte">Sélecteur de classe</p>
<p id="titre">Sélecteur d’id</p>`},
{t:'Testeur de sélecteurs',r:'Tape un sélecteur : les éléments ciblés s’entourent de rouge et prennent un fond jaune.',u:'Efface le champ pour voir la liste, ou tape : p, .rouge, #intro, h2, *, p, h2 (groupement).',n:1,c:'',L:{controls:[{k:'s',label:'sélecteur',type:'text',v:'p',opts:['p','.rouge','#intro','h2','*','p, h2','.rouge, #intro']}],
build:v=>({css:v.s+'{background:yellow;outline:2px solid red}',html:'<h2>Titre h2</h2>\n<p id="intro">Paragraphe #intro</p>\n<p class="rouge">Paragraphe .rouge</p>\n<p>Paragraphe simple</p>\n<span class="rouge">Un span .rouge</span>'})}}]},
{id:'c8',t:'9.8 Sélecteurs complexes',l:'Combiner des sélecteurs pour cibler précisément selon la position dans la structure HTML.',items:[
{t:'Combinateurs et attributs',r:'On relie deux sélecteurs pour exprimer un lien de parenté dans le HTML.',u:'Le descendant (espace) et l’enfant (>) sont les plus utilisés, par exemple pour styliser le menu : nav ul li a.',xh:['Sélecteur','Cible'],x:[['A B','Descendant : tout B à l’intérieur de A, à n’importe quel niveau.'],['A > B','Enfant : B placé directement dans A.'],['A + B','Frère adjacent : le B juste après A.'],['A ~ B','Frères suivants : tous les B après A, même parent.'],['A, B','Groupement : A et B.'],['p.rouge','Un p qui a la classe rouge.'],['[type="text"]','Éléments ayant cet attribut et cette valeur.']],n:1,c:''},
{t:'Testeur : qui est ciblé ?',r:'Choisis ou tape un sélecteur complexe : observe quels éléments sont surlignés.',u:'Compare section p et section > p : le paragraphe dans le div n’est ciblé que par le premier.',n:1,c:'',L:{controls:[{k:'s',label:'sélecteur',type:'text',v:'section p',opts:['section p','section > p','h3 + p','h3 ~ p','p span','p.rouge','h3, span','[type="text"]','section > *']}],
build:v=>({css:v.s+'{background:yellow;outline:2px solid red}',html:'<section>\n  <h3>Titre</h3>\n  <p>Paragraphe 1</p>\n  <p class="rouge">Paragraphe 2 <span>(span)</span></p>\n  <div>\n    <p>Paragraphe dans un div</p>\n  </div>\n</section>\n<p>Paragraphe hors section</p>\n<input type="text" value="champ texte">\n<input type="button" value="bouton">'})}}]},
{id:'c9',t:'9.9 Pseudo-classes',l:'Une pseudo-classe (: + nom) cible un élément selon son état ou sa position.',items:[
{t:'Les pseudo-classes courantes',r:'Elles s’écrivent après le sélecteur : a:hover, li:first-child… Pour les liens, respecter l’ordre :link, :visited, :hover, :active.',u:'Survole puis clique sur le lien ci-dessous. :visited ne s’affiche pas dans l’aperçu.',xh:['Pseudo-classe','Cible'],x:[[':hover','Élément survolé par la souris.'],[':active','Élément pendant le clic.'],[':focus','Champ ou lien sélectionné (clic ou clavier).'],[':first-child / :last-child','Premier / dernier enfant de son parent.'],[':nth-child(n)','Le n-ième enfant (3, odd, even, 2n+1).'],[':not(sel)','Éléments qui ne correspondent pas à sel.'],[':checked / :disabled','Case cochée / champ désactivé.'],[':link / :visited','Lien non visité / déjà visité.']],c:`<style>a:link{color:blue}a:visited{color:purple}a:hover{color:red;text-decoration:underline}a:active{color:orange}</style>
<a href="#">Survole-moi, puis clique</a>`},
{t:'Testeur d’états : hover, focus, checked…',r:'Choisis une pseudo-classe et une couleur, puis agis dans le résultat : survole, clique, tape dans le champ, coche la case.',u:'Efface le champ pour voir les exemples : a:hover, button:active, input:focus, input:checked, input:disabled, li:first-child…',n:1,c:'',L:{controls:[{k:'s',label:'sélecteur',type:'text',v:'a:hover',opts:['a:hover','button:hover','button:active','input:focus','input:checked','input:disabled','li:first-child','li:last-child','li:not(.x)']},{k:'c',label:'couleur',type:'color',v:'#ff0000'}],
build:v=>({css:v.s+'{background:'+v.c+';color:#fff;outline:3px solid '+v.c+'}',html:'<a href="#">Un lien</a>\n<button>Un bouton</button>\n<input type="text" placeholder="Clique ici">\n<input type="checkbox"> case\n<input value="désactivé" disabled>\n<ul>\n  <li>Un</li>\n  <li class="x">Deux</li>\n  <li>Trois</li>\n</ul>'})}},
{t:':nth-child : cibler par position',r:'li:nth-child(n) cible le n-ième enfant. On peut écrire un nombre, odd (impairs), even (pairs) ou une formule (2n, 3n+1).',u:'Très utilisé pour les lignes de tableau « zébrées » : tr:nth-child(even).',n:1,c:'',L:{controls:[{k:'n',label:'nth-child(',type:'text',v:'odd',opts:['odd','even','3','2n','3n+1','-n+3']}],
build:v=>({css:'li:nth-child('+v.n+'){background:blue;color:#fff}',html:'<ul>\n'+[1,2,3,4,5,6,7,8].map(i=>'  <li>Élément '+i+'</li>').join('\n')+'\n</ul>'})}}]},
{id:'c10',t:'9.10 Sélecteurs',l:'Table pédagogique des sélecteurs CSS : pour chacun, le HTML, le CSS et le résultat.',items:[]},
{id:'ty',t:'9.11 Typographie',l:'Table pédagogique des propriétés de texte CSS : pour chaque propriété, le HTML, le CSS et le résultat.',items:[],html:`<style>
#typo{font-family:Arial,sans-serif;padding:20px;background-color:#f9f9f9}
#typo table{width:100%;border-collapse:collapse;background-color:#fff;box-shadow:0 2px 5px rgba(0,0,0,.1)}
#typo th,#typo td{border:1px solid #ddd;padding:15px;vertical-align:top}
#typo th{background-color:#eee;text-align:left}
#typo code{background-color:#f4f4f4;padding:2px 5px;border-radius:3px;font-family:"Courier New",Courier,monospace;font-size:.9em}
#typo pre{margin:0;font-family:"Courier New",Courier,monospace;font-size:.9em;color:#2c3e50}
#typo .comment{color:#888;font-style:italic}
#typo .lineheight p:first-child{line-height:40px}
</style>
<div id="typo"><div class="table-scroll">
    <table>
        <thead>
            <tr>
                <th style="width: 25%;">HTML</th>
                <th style="width: 40%;">CSS (Propriété + explication)</th>
                <th>Résultat</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><code>&lt;p class="fsize"&gt;Texte en grande taille&lt;/p&gt;</code></td>
                <td>
        <pre>.fsize {
    font-size: 48px;
    <span class="comment">/* 16px, 30px, .... */</span>
}</pre>
                </td>
                <td>
                    <p style="font-size:48px; margin:0;">Texte en grande taille</p>
                </td>
            </tr>
            <tr>
                <td><code>&lt;p class="fs"&gt;Texte italique&lt;/p&gt;</code></td>
                <td>
<pre>.fs {
  font-style: italic;
  <span class="comment">/* normal, italic, oblique */</span>
}</pre>
                </td>
                <td><p style="font-style:italic; margin:0;">Texte italique</p></td>
            </tr>
            <tr>
                <td><code>&lt;p class="fv"&gt;Petites capitales&lt;/p&gt;</code></td>
                <td>
<pre>.fv {
  font-variant: small-caps;
  <span class="comment">/* normal, small-caps */</span>
}</pre>
                </td>
                <td><p style="font-variant:small-caps; margin:0;">Petites capitales</p></td>
            </tr>

            <tr>
                <td><code>&lt;p class="fw"&gt;Texte en gras&lt;/p&gt;</code></td>
                <td>
<pre>.fw {
  font-weight: bold;
  <span class="comment">/* 100-900, bold, lighter */</span>
}</pre>
                </td>
                <td><p style="font-weight:bold; margin:0;">Texte en gras</p></td>
            </tr>

            <tr>
                <td><code>&lt;p class="ws"&gt;Texte   avec    espaces&lt;/p&gt;</code></td>
                <td>
<pre>.ws {
  white-space: pre-wrap;
  <span class="comment">/* pre, nowrap, pre-wrap */</span>
}</pre>
                </td>
                <td><p style="white-space:pre-wrap; margin:0;">Texte       avec    espaces <br> Lorem ipsum dolor sit amet consectetur. Lorem, ipsum dolor. Lorem ipsum dolor sit amet consectetur adipisicin. </p></td>
            </tr>

            <tr>
                <td><code>&lt;p class="wsp"&gt;Espace entre mots&lt;/p&gt;</code></td>
                <td>
<pre>.wsp {
  word-spacing: 15px;
}</pre>
                </td>
                <td><p style="word-spacing:15px; margin:0;">Espace entre mots</p></td>
            </tr>

            <tr>
                <td><code>&lt;p class="lsp"&gt;Espacement lettres&lt;/p&gt;</code></td>
                <td>
<pre>.lsp {
  letter-spacing: 5px;
}</pre>
                </td>
                <td><p style="letter-spacing:5px; margin:0;">Espacement lettres</p></td>
            </tr>

            <tr>
                <td><code>&lt;p class="td"&gt;Texte souligné&lt;/p&gt;</code></td>
                <td>
<pre>.td {
  text-decoration: underline;
  <span class="comment">/* none, overline, line-through */</span>
}</pre>
                </td>
                <td><p style="text-decoration:underline; margin:0;">Texte souligné</p></td>
            </tr>

            <tr>
                <td><code>&lt;p class="tt"&gt;texte avec la casse changée&lt;/p&gt;</code></td>
                <td>
<pre>.tt {
  text-transform: uppercase;
  <span class="comment">/* uppercase, lowercase, capitalize */</span>
}</pre>
                </td>
                <td><p style="text-transform:uppercase; margin:0;">texte avec la casse changée</p></td>
            </tr>

            <tr>
                <td><code>&lt;p class="ta"&gt;Texte centré&lt;/p&gt;</code></td>
                <td>
<pre>.ta {
  text-align: center;
  <span class="comment">/* left, center, right, justify */</span>
}</pre>
                </td>
                <td><p style="text-align:center; margin:0;">Texte centré</p></td>
            </tr>

            <tr>
                <td><code>&lt;p class="ti"&gt;Première ligne...&lt;/p&gt;</code></td>
                <td>
<pre>.ti {
  text-indent: 40px;
}</pre>
                </td>
                <td><p style="text-indent:40px; margin:0;">Première ligne indentée Lorem ipsum dolor sit amet consectetur adipisicing elit.</p></td>
            </tr>

            <tr>
                <td>
                    <code>
                        &lt;div class="lineheight">
                            &lt;p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius odit sequi
                                excepturi minus earum &lt;/p>
                        
                            &lt;p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perferendis
                                quibusdam non ipsa eaque. Vitae, beatae accusantium. Aliquid incidunt
                                molestiae assossimus,
                                impedit.&lt;/p>
                        </div>
                    </code>
                </td>
                <td>
<pre>
.lineheight p:first-child {
    line-height: 20px;
}</pre>
                </td>
                <td>
                    <div class="lineheight">
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius odit sequi
                            excepturi minus earum </p>
                        
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perferendis
                            quibusdam non ipsa eaque. Vitae, beatae accusantium. Aliquid incidunt
                            molestiae assossimus,
                            impedit.</p>
                    </div>
                </td>
            </tr>

            <tr>
                <td><code>&lt;span class="va"&gt;Aligné milieu&lt;/span&gt;</code></td>
                <td>
<pre>.va {
  vertical-align: middle;
  <span class="comment">/* top, middle, bottom, baseline */</span>
}</pre>
                </td>
                <td>
                    <div style="height:40px; line-height: 40px; border:1px solid #ccc; display: inline-block; background:#fff;">
                        <span style="vertical-align:middle; display:inline-block; line-height:18px;">Aligné milieu</span>
                    </div>
                </td>
            </tr>

        </tbody>
    </table>
</div></div>`},{id:'bd',t:'9.12 Bordures et ombres',l:'Table pédagogique des propriétés CSS des bordures et des ombres : pour chaque propriété, le HTML, le CSS et le résultat.',items:[],html:`<style>
        #bord table {
            width: 100%;
            border-collapse: collapse;
            background-color: #fff;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }
        #bord th, #bord td {
            border: 1px solid #ddd;
            padding: 15px;
            vertical-align: top;
        }
        #bord th {
            background-color: #eee;
            text-align: left;
        }
        #bord code {
            background-color: #f4f4f4;
            padding: 2px 5px;
            border-radius: 3px;
            font-family: "Courier New", Courier, monospace;
            font-size: 0.9em;
        }
        #bord pre {
            margin: 0;
            font-family: "Courier New", Courier, monospace;
            font-size: 0.9em;
            color: #2c3e50;
        }
        #bord .comment {
            color: #888;
            font-style: italic;
        }
    </style>
</head>
<body>

<div id="bord"><div class="table-scroll">
    <table>
        <thead>
            <tr>
                <th style="width: 25%;">HTML</th>
                <th style="width: 40%;">CSS (Propriété + explication)</th>
                <th>Résultat</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><code>&lt;div class="b1"&gt;Bordure simple&lt;/div&gt;</code></td>
                <td>
<pre>.b1 {
  border: 2px solid #3498db;
  <span class="comment">/* largeur style couleur */</span>
}</pre>
                </td>
                <td><div style="border:2px solid #3498db;padding:8px;background:#fff;">Bordure simple</div></td>
            </tr>

            <tr>
                <td><code>&lt;div class="b2"&gt;Bordure en pointillés&lt;/div&gt;</code></td>
                <td>
<pre>.b2 {
  border: 3px dashed #e67e22;
  <span class="comment">/* solid, dashed, dotted, double, none */</span>
}</pre>
                </td>
                <td><div style="border:3px dashed #e67e22;padding:8px;background:#fff;">Bordure en pointillés</div></td>
            </tr>

            <tr>
                <td><code>&lt;div class="b3"&gt;Bordures sur certains côtés&lt;/div&gt;</code></td>
                <td>
<pre>.b3 {
  border-left: 6px solid #27ae60;
  border-bottom: 2px dotted #888;
  <span class="comment">/* top, right, bottom, left */</span>
}</pre>
                </td>
                <td><div style="border-left:6px solid #27ae60;border-bottom:2px dotted #888;padding:8px;background:#fff;">Bordures sur certains côtés</div></td>
            </tr>

            <tr>
                <td><code>&lt;div class="b4"&gt;Coins arrondis&lt;/div&gt;</code></td>
                <td>
<pre>.b4 {
  border: 2px solid #8e44ad;
  border-radius: 12px;
}</pre>
                </td>
                <td><div style="border:2px solid #8e44ad;border-radius:12px;padding:8px;background:#fff;">Coins arrondis</div></td>
            </tr>

            <tr>
                <td><code>&lt;div class="b5"&gt;A&lt;/div&gt;</code></td>
                <td>
<pre>.b5 {
  width: 80px; height: 80px;
  border: 2px solid #2980b9;
  border-radius: 50%;
  <span class="comment">/* 50% = un cercle */</span>
}</pre>
                </td>
                <td><div style="width:80px;height:80px;border:2px solid #2980b9;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#fff;">A</div></td>
            </tr>

            <tr>
                <td><code>&lt;button class="b6"&gt;Focus&lt;/button&gt;</code></td>
                <td>
<pre>.b6:focus {
  outline: 3px solid #e74c3c;
  <span class="comment">/* contour hors de la boîte,
     ne décale pas le contenu */</span>
}</pre>
                </td>
                <td><button style="outline:3px solid #e74c3c;outline-offset:2px;padding:6px 12px;">Focus</button></td>
            </tr>

            <tr>
                <td><code>&lt;div class="b7"&gt;Ombre portée&lt;/div&gt;</code></td>
                <td>
<pre>.b7 {
  box-shadow: 6px 6px 10px rgba(0,0,0,.35);
  <span class="comment">/* x y flou couleur */</span>
}</pre>
                </td>
                <td><div style="box-shadow:6px 6px 10px rgba(0,0,0,.35);padding:10px;background:#fff;">Ombre portée</div></td>
            </tr>

            <tr>
                <td><code>&lt;div class="b8"&gt;Ombres multiples&lt;/div&gt;</code></td>
                <td>
<pre>.b8 {
  box-shadow: 0 0 12px #3498db,
              inset 0 0 10px #f1c40f;
  <span class="comment">/* halo + ombre intérieure */</span>
}</pre>
                </td>
                <td><div style="box-shadow:0 0 12px #3498db, inset 0 0 10px #f1c40f;padding:10px;background:#fff;">Ombres multiples</div></td>
            </tr>

            <tr>
                <td><code>&lt;table class="b9"&gt;…&lt;/table&gt;</code></td>
                <td>
<pre>.b9 { border-collapse: collapse; }
.b9 th, .b9 td {
  border: 1px solid #888;
  padding: 6px 10px;
}</pre>
                </td>
                <td>
                    <table style="border-collapse:collapse;background:#fff;">
                        <tr><th style="border:1px solid #888;padding:6px 10px;">Nom</th><th style="border:1px solid #888;padding:6px 10px;">Ville</th></tr>
                        <tr><td style="border:1px solid #888;padding:6px 10px;">Sara</td><td style="border:1px solid #888;padding:6px 10px;">Rabat</td></tr>
                    </table>
                </td>
            </tr>
        </tbody>
    </table>
 </div></div>`},
{id:'mp',t:'9.13 Marges et padding',l:'Table pédagogique des espacements CSS : margin (espace dehors) et padding (espace dedans), avec le HTML, le CSS et le résultat.',items:[],html:`<style>
        #marg table {
            width: 100%;
            max-width: 100%;
            border-collapse: collapse;
            background-color: #fff;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }
        #marg th, #marg td {
            border: 1px solid #ddd;
            padding: 15px;
            vertical-align: top;
        }
        #marg th {
            background-color: #eee;
            text-align: left;
        }
        #marg code {
            background-color: #f4f4f4;
            padding: 2px 5px;
            border-radius: 3px;
            font-family: "Courier New", Courier, monospace;
            font-size: 0.9em;
        }
        #marg pre {
            margin: 0;
            font-family: "Courier New", Courier, monospace;
            font-size: 0.9em;
            color: #2c3e50;
        }
        #marg .comment {
            color: #888;
            font-style: italic;
        }
    </style>
</head>
<body>

<div id="marg"><div class="table-scroll">
    <table>
        <thead>
            <tr>
                <th style="width: 25%;">HTML</th>
                <th style="width: 40%;">CSS (Propriété + explication)</th>
                <th>Résultat</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><code>&lt;div class="parent"&gt;&lt;div class="m1"&gt;margin: 20px&lt;/div&gt;&lt;/div&gt;</code></td>
                <td>
<pre>.parent { background: #d6eaf8; }
.m1 {
  margin: 20px;
  <span class="comment">/* espace EN DEHORS de la boîte */</span>
  background: #fff;
}</pre>
                </td>
                <td><div style="background:#d6eaf8;padding:1px;"><div style="margin:20px;background:#fff;border:1px solid #aaa;padding:4px;">margin: 20px</div></div></td>
            </tr>

            <tr>
                <td><code>&lt;div class="m2"&gt;10px en haut/bas, 30px à gauche/droite&lt;/div&gt;</code></td>
                <td>
<pre>.m2 {
  margin: 10px 30px;
  <span class="comment">/* haut/bas puis gauche/droite */</span>
}</pre>
                </td>
                <td><div style="background:#d6eaf8;padding:1px;"><div style="margin:10px 30px;background:#fff;border:1px solid #aaa;padding:4px;">10px / 30px</div></div></td>
            </tr>

            <tr>
                <td><code>&lt;div class="m3"&gt;Quatre valeurs&lt;/div&gt;</code></td>
                <td>
<pre>.m3 {
  margin: 10px 20px 30px 40px;
  <span class="comment">/* haut droite bas gauche
     (dans le sens des aiguilles) */</span>
}</pre>
                </td>
                <td><div style="background:#d6eaf8;padding:1px;"><div style="margin:10px 20px 30px 40px;background:#fff;border:1px solid #aaa;padding:4px;">10 20 30 40</div></div></td>
            </tr>

            <tr>
                <td><code>&lt;div class="m4"&gt;Bloc centré&lt;/div&gt;</code></td>
                <td>
<pre>.m4 {
  width: 150px;
  margin: 0 auto;
  <span class="comment">/* auto = centre le bloc
     (width obligatoire) */</span>
}</pre>
                </td>
                <td><div style="background:#d6eaf8;padding:6px;"><div style="width:150px;margin:0 auto;background:#3498db;color:#fff;padding:4px;text-align:center;">Bloc centré</div></div></td>
            </tr>

            <tr>
                <td><code>&lt;p class="m5"&gt;Marge en haut et en bas&lt;/p&gt;</code></td>
                <td>
<pre>.m5 {
  margin-top: 25px;
  margin-bottom: 5px;
  <span class="comment">/* margin-left, margin-right
     existent aussi */</span>
}</pre>
                </td>
                <td><div style="background:#d6eaf8;padding:1px;"><p style="margin-top:25px;margin-bottom:5px;background:#fff;border:1px solid #aaa;padding:4px;">Marge en haut et en bas</p></div></td>
            </tr>

            <tr>
                <td><code>&lt;div class="p1"&gt;padding: 20px&lt;/div&gt;</code></td>
                <td>
<pre>.p1 {
  padding: 20px;
  <span class="comment">/* espace DEDANS, entre le
     contenu et la bordure */</span>
  background: #fdebd0;
}</pre>
                </td>
                <td><div style="padding:20px;background:#fdebd0;border:1px solid #e67e22;">padding: 20px</div></td>
            </tr>

            <tr>
                <td><code>&lt;div class="p2"&gt;padding: 10px 30px&lt;/div&gt;</code></td>
                <td>
<pre>.p2 {
  padding: 10px 30px;
  <span class="comment">/* haut/bas puis gauche/droite */</span>
  background: #fdebd0;
}</pre>
                </td>
                <td><div style="padding:10px 30px;background:#fdebd0;border:1px solid #e67e22;">padding: 10px 30px</div></td>
            </tr>

            <tr>
                <td><code>&lt;div class="p3"&gt;Padding à gauche&lt;/div&gt;</code></td>
                <td>
<pre>.p3 {
  padding-left: 40px;
  <span class="comment">/* padding-top, -right, -bottom
     existent aussi */</span>
  background: #d5f5e3;
}</pre>
                </td>
                <td><div style="padding-left:40px;background:#d5f5e3;border:1px solid #27ae60;">Padding à gauche</div></td>
            </tr>

            <tr>
                <td><code>&lt;div class="p4"&gt;box-sizing&lt;/div&gt;</code></td>
                <td>
<pre>.p4 {
  width: 200px;
  padding: 20px;
  border: 2px solid #333;
  box-sizing: border-box;
  <span class="comment">/* width inclut padding
     et bordure */</span>
}</pre>
                </td>
                <td><div style="width:200px;padding:20px;border:2px solid #333;box-sizing:border-box;background:#fff;">box-sizing: border-box</div></td>
            </tr>

            <tr>
                <td><code>&lt;div class="recap"&gt;Rappel&lt;/div&gt;</code></td>
                <td>
<pre>.recap {
  margin: 16px;   <span class="comment">/* dehors */</span>
  padding: 16px;  <span class="comment">/* dedans */</span>
  border: 2px solid #3498db;
}</pre>
                </td>
                <td><div style="background:#d6eaf8;padding:1px;"><div style="margin:16px;padding:16px;border:2px solid #3498db;background:#fff;">Rappel : marge dehors, padding dedans</div></div></td>
            </tr>
        </tbody>
    </table>
 </div></div>`},
{id:'ic',t:'9.14 Images',l:'Styliser une image avec CSS : width et height contrôlent ses dimensions, max-width l’adapte à l’écran, opacity règle sa transparence et filter ajoute des effets visuels.',items:[],html:`<style>
#imgcss{font-family:Arial,sans-serif}
#imgcss table{width:100%;max-width:100%;border-collapse:collapse;background:#fff;box-shadow:0 2px 5px rgba(0,0,0,.1);table-layout:fixed}
#imgcss th,#imgcss td{border:1px solid #ddd;padding:12px;vertical-align:top;overflow-wrap:anywhere}
#imgcss th{background:#eee;text-align:left}
#imgcss pre{margin:0;white-space:pre-wrap;font:13px/1.45 "Courier New",monospace;color:#2c3e50}
#imgcss code{font:12px/1.4 "Courier New",monospace;overflow-wrap:anywhere}
#imgcss .taille{display:block;width:220px;height:140px;object-fit:cover}
#imgcss .cadre{width:220px;max-width:100%;border:1px dashed #888}
#imgcss .responsive{display:block;max-width:100%;height:auto}
#imgcss .fond{display:inline-block;background:#0b6e6e;padding:10px}
#imgcss .transparent{display:block;width:220px;height:140px;object-fit:cover;opacity:.45}
#imgcss .effets{display:flex;flex-wrap:wrap;gap:12px}
#imgcss .effets img{width:150px;height:110px;object-fit:cover}
#imgcss .flou{filter:blur(2px)}
#imgcss .saturee{filter:saturate(180%)}
#imgcss .gris{filter:grayscale(100%)}
@media(max-width:700px){#imgcss th,#imgcss td{padding:7px;font-size:13px}#imgcss pre,#imgcss code{font-size:11px}}
</style>
<div id="imgcss"><div class="table-scroll">
<table>
<thead><tr><th style="width:24%">HTML</th><th style="width:38%">CSS</th><th>Résultat</th></tr></thead>
<tbody>
<tr>
<td><pre>&lt;img class="taille" src="images/workplaceg.png" alt="Équipe en visioconférence"&gt;</pre></td>
<td><pre>.taille {
 width: 220px;
 height: 140px;
 object-fit: cover;
}</pre></td>
<td><img class="taille" src="../images/workplaceg.png" alt="Équipe en visioconférence"></td>
</tr>
<tr>
<td><pre>&lt;div class="cadre"&gt;
 &lt;img class="responsive" src="images/workplaceg.png" alt="Équipe en visioconférence"&gt;
&lt;/div&gt;</pre></td>
<td><pre>.cadre { width: 220px; }
.responsive {
 max-width: 100%;
 height: auto;
}</pre><p>Dans un cadre plus étroit que l’image, elle rétrécit sans déformation.</p></td>
<td><div class="cadre"><img class="responsive" src="../images/workplaceg.png" alt="Équipe en visioconférence"></div></td>
</tr>
<tr>
<td><pre>&lt;img class="transparent" src="images/workplaceg.png" alt="Équipe en visioconférence"&gt;</pre></td>
<td><pre>.transparent {
 width: 220px;
 height: 140px;
 object-fit: cover;
 opacity: 0.45;
}</pre><p>0 = invisible, 1 = opaque.</p></td>
<td><span class="fond"><img class="transparent" src="../images/workplaceg.png" alt="Équipe en visioconférence"></span></td>
</tr>
<tr>
<td><pre>&lt;div class="effets"&gt;
 &lt;img class="flou" src="images/workplaceg.png" alt="Image floutée"&gt;
 &lt;img class="saturee" src="images/workplaceg.png" alt="Image saturée"&gt;
 &lt;img class="gris" src="images/workplaceg.png" alt="Image en niveaux de gris"&gt;
&lt;/div&gt;</pre></td>
<td><pre>.effets img {
 width: 150px;
 height: 110px;
 object-fit: cover;
}
.flou {
 filter: blur(2px);
}
.saturee {
 filter: saturate(180%);
}
.gris {
 filter: grayscale(100%);
}</pre></td>
<td><div class="effets"><img class="flou" src="../images/workplaceg.png" alt="Image avec un flou de 2 pixels"><img class="saturee" src="../images/workplaceg.png" alt="Image à la saturation renforcée"><img class="gris" src="../images/workplaceg.png" alt="Image en niveaux de gris"></div></td>
</tr>
</tbody>
</table>
</div></div>`},
{id:'bg',t:'9.15 Arrière-plans CSS',l:'Choisir une couleur ou une image de fond, puis contrôler sa répétition, son ancrage, sa position et sa taille.',items:[
{t:'background-color',r:'Définit la couleur derrière le contenu d’un élément.',u:'Utilisé sur les cartes, les boutons, les bandeaux et les sections. Garder un contraste suffisant entre le texte et le fond.',c:`<style>
.carte { background-color: #e0f2fe; color: #0c4a6e; padding: 18px; border-left: 5px solid #0284c7; }
<\/style>
<div class="carte"><strong>Nouvelle formation</strong><br>Inscription ouverte jusqu’au 30 juin.</div>`},
{t:'background-image',r:'Affiche une image ou un dégradé derrière le contenu. Une image de fond est décorative : utiliser une vraie balise <img> si elle apporte une information.',u:'Bannières d’accueil, couvertures de cartes et motifs décoratifs. Une couleur de fond de secours reste utile si l’image ne charge pas.',c:`<style>
.banniere { background-color: #0f766e; background-image: linear-gradient(120deg, #0f766ecc, #38bdf888), url("images/bg-h.png"); background-repeat: no-repeat; background-position: center; background-size: cover; color: white; padding: 24px; }
<\/style>
<div class="banniere"><h2>Bienvenue au centre</h2><p>Découvrez nos formations.</p></div>`},
{t:'background-repeat',r:'Choisit si l’image de fond se répète : repeat, no-repeat, repeat-x ou repeat-y.',u:'Motifs et petites icônes de fond. Pour une photo de bannière, on choisit souvent no-repeat afin d’éviter les copies visibles.',c:`<style>
.motif { background-color: #f0fdfa; background-image: radial-gradient(#0f766e 1.5px, transparent 1.5px); background-size: 18px 18px; background-repeat: repeat; padding: 18px; color: #134e4a; }
<\/style>
<div class="motif">Un motif régulier derrière une carte.</div>`},
{t:'background-attachment',r:'Définit si le fond défile avec la page (scroll) ou reste fixe dans la fenêtre (fixed).',u:'Effet de parallaxe sur certaines grandes bannières. À utiliser avec modération : les fonds fixes peuvent être moins confortables sur mobile.',c:`<style>
body { min-height: 360px; background-image: linear-gradient(135deg, #134e4a, #2dd4bf); background-attachment: fixed; }
.texte { min-height: 340px; padding: 18px; color: white; }
<\/style>
<div class="texte"><h2>Fond fixe</h2><p>Le fond reste attaché à la fenêtre pendant le défilement.</p><p>Dans un vrai site, on peut créer cet effet sur une grande section d’accueil.</p></div>`},
{t:'background-position',r:'Place l’image de fond dans son élément : center, top, right, left, bottom ou avec des valeurs.',u:'Pour cadrer le sujet principal d’une photo dans une bannière ou une vignette, par exemple background-position: center right.',c:`<style>
.visuel { height: 130px; background-color: #dbeafe; background-image: radial-gradient(circle at 75% 30%, #f97316 0 18px, transparent 19px), linear-gradient(135deg, #1d4ed8, #93c5fd); background-repeat: no-repeat; background-position: right center; border-radius: 8px; }
<\/style>
<div class="visuel" aria-label="Illustration décorative"></div>`},
{t:'background-size',r:'Règle les dimensions du fond. cover remplit la boîte (avec recadrage possible) ; contain affiche toute l’image (avec espace possible).',u:'cover est fréquent pour les photos de couverture et les bannières responsives. L’image de fond ne déforme pas la boîte.',c:`<style>
.couverture { height: 150px; background-color: #0f766e; background-image: linear-gradient(135deg, transparent 40%, #99f6e4), linear-gradient(45deg, #0f766e, #14b8a6); background-size: cover; background-position: center; border-radius: 8px; }
<\/style>
<div class="couverture" aria-label="Fond de couverture décoratif"></div>`}]},
{id:'di',t:'9.16 display : block, inline, inline-block',l:'La propriété display détermine comment un élément prend sa place dans la mise en page.',items:[
{t:'display: block',r:'Commence sur une nouvelle ligne et occupe par défaut toute la largeur disponible. width et height s’appliquent.',u:'Paragraphes, titres, sections et liens transformés en boutons de menu.',c:`<style>
.lien { display: block; width: 180px; margin: 6px 0; padding: 8px 12px; background: #0f766e; color: white; text-decoration: none; border-radius: 5px; }
<\/style>
<a class="lien" href="#accueil">Accueil</a><a class="lien" href="#cours">Nos cours</a>`},
{t:'display: inline',r:'Reste dans la ligne du texte et ne crée pas de retour à la ligne. width et height ne contrôlent pas sa boîte comme pour un bloc.',u:'Mots mis en évidence et liens dans une phrase. Pour un lien avec dimensions et marges verticales, préférer inline-block.',c:`<style>
.important { display: inline; color: #be123c; font-weight: bold; }
<\/style>
<p>La formation <span class="important">HTML et CSS</span> commence lundi.</p>`},
{t:'display: inline-block',r:'Reste sur la ligne comme inline, mais accepte width, height et les espacements d’un bloc.',u:'Étiquettes, boutons ou petits éléments de navigation placés côte à côte.',c:`<style>
.etiquette { display: inline-block; margin: 4px; padding: 7px 12px; background: #ede9fe; color: #5b21b6; border-radius: 999px; }
<\/style>
<span class="etiquette">HTML</span><span class="etiquette">CSS</span><span class="etiquette">Accessibilité</span>`}]},
{id:'pos',t:'9.17 position : static, relative, absolute, fixed',l:'Les propriétés de positionnement contrôlent où un élément apparaît et comment il interagit avec le flux normal.',items:[
{t:'position: static',r:'Valeur par défaut : l’élément reste dans le flux normal. top, right, bottom et left ne le déplacent pas.',u:'La plupart des contenus d’une page n’ont pas besoin d’être positionnés. Commencer par static et ne changer qu’en cas de besoin.',c:`<style>
.ligne { position: static; top: 20px; padding: 10px; background: #e0f2fe; }
<\/style>
<div class="ligne">Je reste dans le flux : top ne me déplace pas.</div><p>Le paragraphe suivant suit normalement.</p>`},
{t:'position: relative',r:'L’élément reste dans le flux et garde sa place, mais peut être décalé avec top, right, bottom ou left.',u:'Souvent utilisé sur un parent pour servir de repère à un élément positionné en absolute.',c:`<style>
.etiquette { position: relative; top: -5px; padding: 4px 8px; background: #fef3c7; color: #92400e; border-radius: 4px; }
<\/style>
<p>Place disponible <span class="etiquette">Nouveau</span> dans le catalogue.</p>`},
{t:'position: absolute',r:'Retire l’élément du flux normal et le place par rapport au premier ancêtre positionné (par exemple relative).',u:'Badge « Nouveau », compteur de panier ou icône placés dans un coin d’une carte. Le parent reçoit généralement position: relative.',c:`<style>
.carte { position: relative; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }
.badge { position: absolute; top: 8px; right: 8px; padding: 3px 8px; background: #dc2626; color: white; border-radius: 999px; }
<\/style>
<article class="carte"><span class="badge">Nouveau</span><h3>Développement web</h3><p>Formation professionnelle</p></article>`},
{t:'position: fixed',r:'Retire l’élément du flux et le fixe par rapport à la fenêtre, même quand la page défile.',u:'Bouton « retour en haut » ou aide accessible en permanence. Prévoir qu’il ne masque jamais le contenu, surtout sur petit écran.',c:`<style>
.aide { position: fixed; right: 12px; bottom: 12px; padding: 10px 14px; background: #0f766e; color: white; border-radius: 999px; text-decoration: none; box-shadow: 0 2px 8px #0004; }
<\/style>
<p>Ce bouton reste au même endroit dans la fenêtre.</p><a class="aide" href="#aide">Besoin d’aide ?</a>`}]},
{id:'fl',t:'9.18 float et clear',l:'float fait flotter un élément à gauche ou à droite pour laisser le texte l’entourer. clear contrôle le passage sous les éléments flottants.',items:[
{t:'float: left',r:'Place un élément à gauche ; le texte suivant s’enroule autour, jusqu’à ce qu’il n’y ait plus de place.',u:'Mise en page classique d’une image dans un article. Pour les colonnes d’une page entière, utiliser plutôt Flexbox ou Grid.',c:`<style>
.photo { float: left; width: 84px; height: 70px; margin: 0 12px 8px 0; display: grid; place-items: center; background: #bae6fd; color: #075985; font-weight: bold; }
<\/style>
<div class="photo">PHOTO</div><p>Le texte de l’article entoure l’image par la droite. Quand il arrive sous l’image, il reprend toute la largeur disponible.</p>`},
{t:'float: right',r:'Place un élément à droite ; le texte suivant s’enroule autour, à sa gauche.',u:'Image ou encadré secondaire dans un article. Garder une marge entre le bloc flottant et le texte.',c:`<style>
.encadre { float: right; width: 100px; margin: 0 0 8px 12px; padding: 10px; background: #dcfce7; color: #166534; text-align: center; }
<\/style>
<div class="encadre">À retenir</div><p>Le texte de l’article s’enroule à gauche de l’encadré. Cette technique convient à une illustration dans un texte, pas à une mise en page complète.</p>`},
{t:'clear: both',r:'Empêche un élément de se placer à côté des flottants précédents : il commence sous eux.',u:'Utilisé sur un pied de bloc après une image flottante. Dans du nouveau code, Flexbox ou Grid évitent souvent les problèmes liés aux flottants.',c:`<style>
.photo { float: left; width: 70px; height: 56px; margin-right: 10px; display: grid; place-items: center; background: #bae6fd; }
.pied { clear: both; padding: 8px; background: #f1f5f9; }
<\/style>
<div class="photo">IMG</div><p>Texte qui s’enroule autour de l’image flottante.</p><div class="pied">Ce pied démarre sous l’image grâce à clear: both.</div>`}]},
{id:'po',t:'10. Flexbox',l:'Flexbox (display: flex) aligne et répartit les éléments d’un conteneur sur une ligne ou une colonne : centrage, espacement, colonnes et retour à la ligne automatiques. C’est l’outil moderne pour les menus, les cartes et les mises en page adaptatives.',items:[
{band:'Propriétés du parent (conteneur)',bs:'display: flex · flex-direction · justify-content · align-items · flex-wrap · gap',bk:'p',t:'Le conteneur et les axes : display: flex',r:'On met display: flex sur le parent (le conteneur) : ses enfants directs deviennent des éléments flex et se rangent le long de l’axe principal (main axis). flex-direction choisit cet axe : en ligne (row, par défaut) ou en colonne (column). L’axe secondaire (cross axis) est toujours perpendiculaire à l’axe principal. En row, l’axe principal est horizontal (axe X) et l’axe secondaire vertical (axe Y) ; en column, c’est l’inverse : l’axe principal devient vertical (axe Y) et l’axe secondaire horizontal (axe X).',u:'Change flex-direction et gap : les cartes de l’application (Tâches, Messages, Agenda) se réorganisent. Les flèches montrent l’axe principal (main axis) et l’axe secondaire (cross axis) : en row le principal est sur X, en column il passe sur Y.',n:1,c:'',L:{h:314,grid:1,controls:[{k:'dir',label:'flex-direction',type:'select',opts:['row','row-reverse','column','column-reverse'],v:'row'},{k:'gap',label:'gap',type:'range',min:0,max:20,v:12,u:'px'}],
build:v=>{const col=v.dir.indexOf('column')===0,rev=v.dir.indexOf('reverse')>0,mainCls=(col?'v':'h')+(rev?' rev':''),crossCls=col?'h':'v';return{css:`.parent {
  position: relative;
  display: flex;
  flex-direction: ${v.dir};
  gap: ${v.gap}px;
  align-items: center;
  justify-content: flex-start;
  height: 300px;
  box-sizing: border-box;
  padding: 12px 36px 40px 12px;
  border: 2px dashed #0b6e6e;
  border-radius: 10px;
  background: #ffffffb3;
}
.parent .card {
  color: #fff;
  padding: 8px 9px;
  border-radius: 8px;
  text-align: center;
  font-size: 13px;
  line-height: 1.3;
  font-weight: 600;
}
.card.taches { background: #0b6e6e; }
.card.messages { background: #7c3aed; }
.card.agenda { background: #0e7490; }
.parent small {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  font-weight: 400;
  opacity: .88;
}
.axes { position: absolute; inset: 0; pointer-events: none; color: #0b6e6e; }
.axe { position: absolute; }
.axe::before { content: ""; position: absolute; background: currentColor; border-radius: 2px; }
.axe::after { content: ""; position: absolute; width: 0; height: 0; border: 5px solid transparent; }
.axe b { position: absolute; font: 700 10px/1 sans-serif; white-space: nowrap; color: #0b6e6e; }
.axe i { font-style: normal; font-weight: 500; opacity: .72; }
.axe.h { height: 2px; }
.axe.h::before { inset: 0; }
.axe.h::after { top: 50%; right: -2px; transform: translateY(-50%); border-left: 7px solid currentColor; border-top-width: 5px; border-bottom-width: 5px; border-right: 0; }
.axe.h.rev::after { right: auto; left: -2px; border-left: 0; border-right: 7px solid currentColor; }
.axe.h b { left: 50%; bottom: 6px; transform: translateX(-50%); }
.axe.v { width: 2px; }
.axe.v::before { inset: 0; }
.axe.v::after { left: 50%; bottom: -2px; transform: translateX(-50%); border-top: 7px solid currentColor; border-left-width: 5px; border-right-width: 5px; border-bottom: 0; }
.axe.v.rev::after { bottom: auto; top: -2px; border-top: 0; border-bottom: 7px solid currentColor; }
.axe.v b { top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-90deg); background: #f3f9f9; padding: 3px 6px; border-radius: 4px; }
.axe.v.rev b { transform: translate(-50%, -50%) rotate(90deg); }
.axe.main.h, .axe.cross.h { left: 12px; right: 12px; bottom: 16px; }
.axe.main.v, .axe.cross.v { top: 12px; bottom: 44px; right: 17px; }`,html:`<div class="parent">
  <div class="card taches">Tâches<small>3 à faire</small></div>
  <div class="card messages">Messages<small>2 non lus</small></div>
  <div class="card agenda">Agenda<small>14h00</small></div>
  <div class="axes" aria-hidden="true">
    <span class="axe main ${mainCls}"><b>axe principal <i>(main axis)</i> · axe ${col?'Y':'X'}</b></span>
    <span class="axe cross ${crossCls}"><b>axe secondaire <i>(cross axis)</i> · axe ${col?'X':'Y'}</b></span>
  </div>
</div>`,code:`<style>
.parent {
  display: flex;
  flex-direction: ${v.dir};
  gap: ${v.gap}px;
  align-items: center;
}
.parent div { color: #fff; padding: 8px 10px; border-radius: 8px; }
.taches { background: #0b6e6e; }
.messages { background: #7c3aed; }
.agenda { background: #0e7490; }
<\/style>
<div class="parent">
  <div class="taches">Tâches</div>
  <div class="messages">Messages</div>
  <div class="agenda">Agenda</div>
</div>`}}}},
{t:'justify-content : répartir sur l’axe principal',r:'Place les éléments le long de l’axe principal (horizontal, axe X — la flèche du bas) : flex-start (début, défaut), flex-end (fin), center (centré), space-between (collés aux extrémités), space-around (espace autour de chaque élément) ou space-evenly (espaces égaux partout).',u:'Essaie les 6 valeurs et observe la différence entre space-between, space-around et space-evenly sur les cartes Tâches, Messages et Agenda.',n:1,c:'',L:{h:180,grid:1,controls:[{k:'j',label:'justify-content',type:'select',opts:['flex-start','flex-end','center','space-between','space-around','space-evenly'],v:'flex-start'}],
build:v=>({css:`.parent {
  position: relative;
  display: flex;
  justify-content: ${v.j};
  gap: 8px;
  align-items: center;
  height: 170px;
  box-sizing: border-box;
  padding: 12px 12px 40px;
  border: 2px dashed #0b6e6e;
  border-radius: 10px;
  background: #ffffffb3;
}
.parent .card {
  color: #fff;
  padding: 8px 9px;
  border-radius: 8px;
  text-align: center;
  font-size: 13px;
  line-height: 1.3;
  font-weight: 600;
}
.card.taches { background: #0b6e6e; }
.card.messages { background: #7c3aed; }
.card.agenda { background: #0e7490; }
.parent small {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  font-weight: 400;
  opacity: .88;
}
.axes { position: absolute; inset: 0; pointer-events: none; color: #0b6e6e; }
.axe { position: absolute; }
.axe::before { content: ""; position: absolute; background: currentColor; border-radius: 2px; }
.axe::after { content: ""; position: absolute; width: 0; height: 0; border: 5px solid transparent; }
.axe b { position: absolute; font: 700 10px/1 sans-serif; white-space: nowrap; color: #0b6e6e; }
.axe i { font-style: normal; font-weight: 500; opacity: .72; }
.axe.h { left: 12px; right: 12px; bottom: 16px; height: 2px; }
.axe.h::before { inset: 0; }
.axe.h::after { top: 50%; right: -2px; transform: translateY(-50%); border-left: 7px solid currentColor; border-top-width: 5px; border-bottom-width: 5px; border-right: 0; }
.axe.h b { left: 50%; bottom: 6px; transform: translateX(-50%); }`,html:`<div class="parent">
  <div class="card taches">Tâches<small>3 à faire</small></div>
  <div class="card messages">Messages<small>2 non lus</small></div>
  <div class="card agenda">Agenda<small>14h00</small></div>
  <div class="axes" aria-hidden="true">
    <span class="axe main h"><b>axe principal <i>(main axis)</i> · axe X</b></span>
  </div>
</div>`,code:`<style>
.parent {
  display: flex;
  justify-content: ${v.j};
  gap: 8px;
  align-items: center;
}
.parent div { color: #fff; padding: 8px 10px; border-radius: 8px; }
.taches { background: #0b6e6e; }
.messages { background: #7c3aed; }
.agenda { background: #0e7490; }
<\/style>
<div class="parent">
  <div class="taches">Tâches</div>
  <div class="messages">Messages</div>
  <div class="agenda">Agenda</div>
</div>`})}},
{t:'align-items : aligner sur l’axe secondaire',r:'Aligne les éléments sur l’axe secondaire (vertical, axe Y — la flèche de droite), perpendiculaire à l’axe principal : stretch (étire sur toute la hauteur, défaut), flex-start (haut), center (milieu), flex-end (bas) ou baseline (aligne le bas du texte).',u:'Les 3 cartes n’ont pas la même hauteur (la carte Messages affiche un grand « 2 ») : change align-items pour voir comment elles se placent dans le conteneur.',n:1,c:'',L:{h:198,grid:1,controls:[{k:'a',label:'align-items',type:'select',opts:['stretch','flex-start','center','flex-end','baseline'],v:'stretch'}],
build:v=>({css:`.parent {
  position: relative;
  display: flex;
  align-items: ${v.a};
  gap: 8px;
  height: 188px;
  box-sizing: border-box;
  padding: 12px 36px 12px 12px;
  border: 2px dashed #0b6e6e;
  border-radius: 10px;
  background: #ffffffb3;
}
.parent .card {
  color: #fff;
  padding: 9px 9px;
  border-radius: 8px;
  text-align: center;
  font-size: 13px;
  line-height: 1.3;
  font-weight: 600;
}
.card.taches { background: #0b6e6e; }
.card.messages { background: #7c3aed; }
.card.agenda { background: #0e7490; }
.parent .card b { display: block; font-size: 28px; line-height: 1; }
.parent small {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  font-weight: 400;
  opacity: .88;
}
.axes { position: absolute; inset: 0; pointer-events: none; color: #0b6e6e; }
.axe { position: absolute; }
.axe::before { content: ""; position: absolute; background: currentColor; border-radius: 2px; }
.axe::after { content: ""; position: absolute; width: 0; height: 0; border: 5px solid transparent; }
.axe b { position: absolute; font: 700 10px/1 sans-serif; white-space: nowrap; color: #0b6e6e; }
.axe i { font-style: normal; font-weight: 500; opacity: .72; }
.axe.v { top: 12px; bottom: 12px; right: 17px; width: 2px; }
.axe.v::before { inset: 0; }
.axe.v::after { left: 50%; bottom: -2px; transform: translateX(-50%); border-top: 7px solid currentColor; border-left-width: 5px; border-right-width: 5px; border-bottom: 0; }
.axe.v b { top: 50%; left: 50%; transform: translate(-50%, -50%) rotate(-90deg); background: #f3f9f9; padding: 3px 6px; border-radius: 4px; }`,html:`<div class="parent">
  <div class="card taches">Tâches<small>3 à faire</small></div>
  <div class="card messages"><b>2</b><small>messages<br>non lus</small></div>
  <div class="card agenda">Agenda<small>14h00</small></div>
  <div class="axes" aria-hidden="true">
    <span class="axe cross v"><b>axe secondaire <i>(cross axis)</i> · axe Y</b></span>
  </div>
</div>`,code:`<style>
.parent {
  display: flex;
  align-items: ${v.a};
  gap: 8px;
  height: 188px;
}
.parent div { color: #fff; padding: 8px 10px; border-radius: 8px; }
.taches { background: #0b6e6e; }
.messages { background: #7c3aed; }
.agenda { background: #0e7490; }
<\/style>
<div class="parent">
  <div class="taches">Tâches</div>
  <div class="messages"><b>2</b><small>messages non lus</small></div>
  <div class="agenda">Agenda</div>
</div>`})}},
{t:'flex-wrap et gap : passer à la ligne automatiquement',r:'Par défaut (nowrap), tout reste sur une seule ligne, quitte à déborder. flex-wrap: wrap autorise le retour à la ligne quand la place manque ; wrap-reverse inverse les lignes. gap règle l’espace entre les éléments.',u:'Choisis wrap puis réduis la largeur de la fenêtre : les cartes de l’application passent seules à la ligne. C’est la base d’une galerie ou de cartes responsive.',n:1,c:'',L:{controls:[{k:'w',label:'flex-wrap',type:'select',opts:['nowrap','wrap','wrap-reverse'],v:'wrap'},{k:'gap',label:'gap',type:'range',min:0,max:30,v:10,u:'px'}],
build:v=>({css:`.parent {
  display: flex;
  flex-wrap: ${v.w};
  gap: ${v.gap}px;
  padding: 14px;
  border: 2px dashed #0b6e6e;
  border-radius: 10px;
  background: #ffffffb3;
  overflow: auto;
}
.parent .card {
  flex: 0 0 86px;
  background: #0b6e6e;
  color: #fff;
  padding: 8px 6px;
  border-radius: 8px;
  text-align: center;
  font-size: 13px;
  line-height: 1.3;
  font-weight: 600;
}
.parent .card:nth-child(3n+2) { background: #7c3aed; }
.parent .card:nth-child(3n) { background: #0e7490; }
.parent small {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  font-weight: 400;
  opacity: .88;
}`,html:`<div class="parent">
  <div class="card">Tâches<small>3 à faire</small></div>
  <div class="card">Messages<small>2 non lus</small></div>
  <div class="card">Agenda<small>14h00</small></div>
  <div class="card">Notes<small>5 idées</small></div>
  <div class="card">Fichiers<small>12 documents</small></div>
  <div class="card">Équipe<small>4 membres</small></div>
  <div class="card">Profil<small>Mon compte</small></div>
  <div class="card">Réglages<small>Sécurité</small></div>
</div>`,code:`<style>
.parent {
  display: flex;
  flex-wrap: ${v.w};
  gap: ${v.gap}px;
}
.parent div {
  flex: 0 0 86px;
  background: #0b6e6e;
  color: #fff;
  padding: 8px 6px;
  border-radius: 8px;
  text-align: center;
}
<\/style>
<div class="parent">
  <div>Tâches</div>
  <div>Messages</div>
  <div>Agenda</div>
  <div>Notes</div>
  <div>Fichiers</div>
  <div>Équipe</div>
  <div>Profil</div>
  <div>Réglages</div>
</div>`})}},
{band:'Propriétés des enfants (éléments flex)',bs:'flex-grow · flex-shrink · flex-basis · order · align-self',bk:'c',t:'flex-grow : partager l’espace libre',r:'flex-grow (0 par défaut) indique combien de parts de l’espace libre un enfant prend. Avec 1, 1 et 1, les trois cartes se partagent la place à parts égales ; avec 2, 1 et 0, Tâches prend deux fois plus que Messages et Agenda garde sa taille.',u:'Déplace les curseurs : plus la valeur est grande, plus la carte correspondante s’élargit pour occuper la place restante.',n:1,c:'',L:{grid:1,controls:[{k:'a',label:'Tâches',type:'range',min:0,max:4,v:1},{k:'b',label:'Messages',type:'range',min:0,max:4,v:1},{k:'c',label:'Agenda',type:'range',min:0,max:4,v:1}],
build:v=>({css:`.parent {
  display: flex;
  gap: 10px;
  padding: 14px;
  border: 2px dashed #0b6e6e;
  border-radius: 10px;
  background: #ffffffb3;
}
.parent .card {
  color: #fff;
  padding: 8px 10px;
  border-radius: 8px;
  text-align: center;
  font-size: 13px;
  line-height: 1.3;
  font-weight: 600;
}
.parent small {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  font-weight: 400;
  opacity: .88;
}
.taches { flex-grow: ${v.a}; background: #0b6e6e; }
.messages { flex-grow: ${v.b}; background: #7c3aed; }
.agenda { flex-grow: ${v.c}; background: #0e7490; }`,html:`<div class="parent">
  <div class="card taches">Tâches<small>3 à faire</small></div>
  <div class="card messages">Messages<small>2 non lus</small></div>
  <div class="card agenda">Agenda<small>14h00</small></div>
</div>`,code:`<style>
.parent { display: flex; gap: 10px; }
.parent div { color: #fff; padding: 8px 10px; border-radius: 8px; }
.taches { flex-grow: ${v.a}; background: #0b6e6e; }
.messages { flex-grow: ${v.b}; background: #7c3aed; }
.agenda { flex-grow: ${v.c}; background: #0e7490; }
<\/style>
<div class="parent">
  <div class="taches">Tâches</div>
  <div class="messages">Messages</div>
  <div class="agenda">Agenda</div>
</div>`})}},
{t:'order : changer l’ordre d’affichage',r:'order (0 par défaut) réordonne les enfants sans modifier le HTML : le plus petit nombre passe en premier. Les valeurs négatives sont acceptées. Très utile pour adapter l’ordre des blocs sur mobile.',u:'Change les valeurs : la carte Agenda peut passer devant Tâches, sans toucher au code HTML.',n:1,c:'',L:{grid:1,controls:[{k:'a',label:'order Tâches',type:'select',opts:['-1','0','1','2','3'],v:'0'},{k:'b',label:'order Messages',type:'select',opts:['-1','0','1','2','3'],v:'0'},{k:'c',label:'order Agenda',type:'select',opts:['-1','0','1','2','3'],v:'0'}],
build:v=>({css:`.parent {
  display: flex;
  gap: 10px;
  padding: 14px;
  border: 2px dashed #0b6e6e;
  border-radius: 10px;
  background: #ffffffb3;
}
.parent .card {
  color: #fff;
  padding: 8px 10px;
  border-radius: 8px;
  text-align: center;
  font-size: 13px;
  line-height: 1.3;
  font-weight: 600;
}
.parent small {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  font-weight: 400;
  opacity: .88;
}
.taches { order: ${v.a}; background: #0b6e6e; }
.messages { order: ${v.b}; background: #7c3aed; }
.agenda { order: ${v.c}; background: #0e7490; }`,html:`<div class="parent">
  <div class="card taches">Tâches<small>3 à faire</small></div>
  <div class="card messages">Messages<small>2 non lus</small></div>
  <div class="card agenda">Agenda<small>14h00</small></div>
</div>`,code:`<style>
.parent { display: flex; gap: 10px; }
.parent div { color: #fff; padding: 8px 10px; border-radius: 8px; }
.taches { order: ${v.a}; background: #0b6e6e; }
.messages { order: ${v.b}; background: #7c3aed; }
.agenda { order: ${v.c}; background: #0e7490; }
<\/style>
<div class="parent">
  <div class="taches">Tâches</div>
  <div class="messages">Messages</div>
  <div class="agenda">Agenda</div>
</div>`})}},
{t:'align-self : un enfant différent des autres',r:'align-self s’applique à un seul enfant et remplace align-items du parent pour cet élément sur l’axe secondaire : auto (suit le parent), flex-start, center, flex-end ou stretch.',u:'Le parent aligne ses cartes en haut (flex-start) : change align-self de la carte Messages pour la déplacer toute seule.',n:1,c:'',L:{h:190,grid:1,controls:[{k:'s',label:'align-self Messages',type:'select',opts:['auto','flex-start','center','flex-end','stretch'],v:'auto'}],
build:v=>({css:`.parent {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  height: 178px;
  box-sizing: border-box;
  padding: 14px;
  border: 2px dashed #0b6e6e;
  border-radius: 10px;
  background: #ffffffb3;
}
.parent .card {
  color: #fff;
  padding: 8px 10px;
  border-radius: 8px;
  text-align: center;
  font-size: 13px;
  line-height: 1.3;
  font-weight: 600;
}
.parent small {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  font-weight: 400;
  opacity: .88;
}
.taches { background: #0b6e6e; }
.agenda { background: #0e7490; }
.messages {
  background: #7c3aed;
  align-self: ${v.s};
}`,html:`<div class="parent">
  <div class="card taches">Tâches<small>3 à faire</small></div>
  <div class="card messages">Messages<small>2 non lus</small></div>
  <div class="card agenda">Agenda<small>14h00</small></div>
</div>`,code:`<style>
.parent { display: flex; align-items: flex-start; height: 178px; }
.parent div { color: #fff; padding: 8px 10px; border-radius: 8px; }
.messages { align-self: ${v.s}; background: #7c3aed; }
<\/style>
<div class="parent">
  <div class="taches">Tâches</div>
  <div class="messages">Messages</div>
  <div class="agenda">Agenda</div>
</div>`})}},
{t:'Raccourci flex : grow, shrink et basis',r:'Le raccourci flex réunit trois réglages dans cet ordre : flex: grow shrink basis. Avec flex: 1 1 180px : grow = 1 (la carte partage l’espace libre), shrink = 1 (elle peut rétrécir si la place manque) et basis = 180px (sa taille de départ). Ainsi flex: 1 équivaut à flex: 1 1 0 (toutes les cartes à parts égales).',u:'Règle grow, shrink et basis de la carte Messages : le code affiche flex: grow shrink basis. C’est ce raccourci (flex: 1 1 180px) qui est utilisé dans l’exemple pratique ci-dessous.',n:1,c:'',L:{grid:1,controls:[{k:'g',label:'grow',type:'range',min:0,max:3,v:1},{k:'s',label:'shrink',type:'range',min:0,max:3,v:1},{k:'b',label:'basis',type:'select',opts:['80px','140px','220px','300px'],v:'140px'}],
build:v=>({css:`.parent {
  display: flex;
  gap: 10px;
  max-width: 460px;
  margin: 0 auto;
  padding: 14px;
  border: 2px dashed #0b6e6e;
  border-radius: 10px;
  background: #ffffffb3;
  overflow: auto;
}
.parent .card {
  color: #fff;
  padding: 8px 8px;
  border-radius: 8px;
  text-align: center;
  font-size: 13px;
  line-height: 1.3;
  font-weight: 600;
}
.parent small {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  font-weight: 400;
  opacity: .88;
}
.taches { background: #0b6e6e; }
.agenda { background: #0e7490; }
.taches, .agenda { flex: 1 1 140px; }
.messages {
  background: #7c3aed;
  flex: ${v.g} ${v.s} ${v.b};
}`,html:`<div class="parent">
  <div class="card taches">Tâches<small>3 à faire</small></div>
  <div class="card messages">Messages<small>2 non lus</small></div>
  <div class="card agenda">Agenda<small>14h00</small></div>
</div>`,code:`<style>
.parent { display: flex; gap: 10px; max-width: 460px; }
.parent div { color: #fff; padding: 8px 10px; border-radius: 8px; }
.taches, .agenda { flex: 1 1 140px; }
.taches { background: #0b6e6e; }
.agenda { background: #0e7490; }
.messages {
  flex: ${v.g} ${v.s} ${v.b}; /* grow shrink basis */
  background: #7c3aed;
}
<\/style>
<div class="parent">
  <div class="taches">Tâches</div>
  <div class="messages">Messages</div>
  <div class="agenda">Agenda</div>
</div>`})}},
{t:'Cas pratique : menu + cartes responsive',r:'Deux usages courants : une barre de navigation (display: flex + justify-content: space-between + align-items: center) et des cartes qui passent à la ligne (flex-wrap: wrap + flex: 1 1 180px). Pour chaque carte, flex: 1 1 180px signifie grow = 1, shrink = 1 et basis = 180px : elle démarre à 180px, peut rétrécir et se partager l’espace libre.',u:'Modifie le code ci-dessous : essaie justify-content: center, flex-wrap: nowrap ou change les valeurs de flex (ex. flex: 2 1 220px). Le résultat se met à jour pendant que tu tapes.',n:1,c:'',E:`<style>
  .menu {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 14px;
    background: #0b6e6e;
    color: #fff;
    border-radius: 10px;
  }
  .menu ul {
    display: flex;
    gap: 12px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .cartes {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 14px;
  }
  .carte {
    /* flex: grow shrink basis = 180px de départ, peut grandir et rétrécir */
    flex: 1 1 180px;
    padding: 14px;
    background: #e8f1f1;
    border: 1px solid #b6d3d3;
    border-radius: 10px;
  }
  .carte h3 { margin: 0 0 6px; font-size: 16px; color: #0b6e6e; }
  .carte p { margin: 0; font-size: 14px; }
<\/style>
<nav class="menu">
  <strong>Mon site<\/strong>
  <ul>
    <li>Accueil<\/li>
    <li>Services<\/li>
    <li>Contact<\/li>
  <\/ul>
<\/nav>
<div class="cartes">
  <div class="carte">
    <h3>Site vitrine<\/h3>
    <p>Présente ton activité et tes coordonnées.<\/p>
  <\/div>
  <div class="carte">
    <h3>Boutique en ligne<\/h3>
    <p>Vends tes produits et gère les commandes.<\/p>
  <\/div>
  <div class="carte">
    <h3>Formation<\/h3>
    <p>Inscris des stagiaires et partage le programme.<\/p>
  <\/div>
<\/div>`}]},
{id:'rs',t:'11. Responsive',l:'Adapter la page à l’écran (mobile, tablette, PC).',items:[
{t:'@media (max-width: …)',r:'Applique des styles seulement si l’écran respecte une condition. Nécessite la balise meta viewport.',u:'Approche mobile-first : on style d’abord le mobile, puis on ajoute min-width.',c:`<style>
.c { background: #0b6e6e; color: #fff; padding: 12px; }
@media (max-width: 500px) {
  .c { background: red; }
}
<\/style>
<div class="c">Réduis la fenêtre : je deviens rouge sous 500px<\/div>`}]},
{id:'an',t:'12. Animations',l:'Transitions et animations en CSS pur.',items:[
{t:'transition et @keyframes',r:'transition anime un changement d’état ; @keyframes décrit une animation en plusieurs étapes.',u:'Effets au survol des boutons ; animation: nom durée répétition.',c:`<style>
.btn { background: blue; color: #fff; padding: 10px 18px; border: 0; transition: transform .3s; }
.btn:hover { transform: scale(1.15); }
.pulse { width: 40px; height: 40px; background: yellow; animation: p 1s infinite alternate; }
@keyframes p { from { transform: scale(1); } to { transform: scale(1.5); } }
<\/style>
<button class="btn">Survole-moi<\/button>
<div class="pulse"><\/div>`}]},
{id:'bs',t:'13. Bootstrap',l:'Framework CSS : composants prêts à l’emploi. Version actuelle : Bootstrap 5.3 (sans jQuery). Le résultat visuel n’est pas affiché ici : copie le code dans un fichier .html.',items:[
{t:'Intégration par CDN',r:'Charge Bootstrap sans rien installer.',u:'À placer dans la page ; le JS (bundle) sert aux composants dynamiques (menu burger, modale).',c:`<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<\script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"><\/script>`,n:1},
{t:'Grille : .container, .row, .col-*',r:'Grille de 12 colonnes qui s’adapte à l’écran (col-sm, col-md, col-lg).',u:'Mise en page responsive sans écrire de media query.',c:`<div class="container">
  <div class="row">
    <div class="col-12 col-md-6">Colonne 1<\/div>
    <div class="col-12 col-md-6">Colonne 2<\/div>
  <\/div>
<\/div>`,n:1},
{t:'Composants : .btn, .card, .navbar, .alert',r:'Classes toutes faites pour boutons, cartes, barres de navigation, alertes.',u:'Prototypes rapides et interfaces homogènes.',c:`<button class="btn btn-primary">Valider<\/button>
<div class="card" style="width: 18rem;">
  <div class="card-body">
    <h5 class="card-title">Titre<\/h5>
    <a href="#" class="btn btn-success">Voir<\/a>
  <\/div>
<\/div>
<div class="alert alert-warning">Attention !<\/div>`,n:1}]},
{id:'he',t:'14. Hébergement',l:'Mettre le site en ligne.',items:[
{t:'Intranet et en ligne',r:'Intranet : serveur local (ex. XAMPP, dossier htdocs). En ligne : hébergeur + nom de domaine, envoi des fichiers par FTP (FileZilla) ou par Git.',u:'Pour un site statique, GitHub Pages ou Netlify sont gratuits et simples.',c:`# Publier avec GitHub Pages
git init
git add .
git commit -m "Mon site"
git remote add origin https://github.com/UTILISATEUR/mon-site.git
git push -u origin main`,n:1}]},
{id:'ob',t:'Balises obsolètes',l:'Présentes dans d’anciens cours, à ne plus utiliser. Ce sont des éléments HTML5 obsolètes : le CSS fait ce travail.',items:[]}
];
D.find(s=>s.id==='tb').items=[{"t": "<table>, <tr>, <th>, <td>", "r": "table = tableau ; tr (table row) = une ligne ; th (table header) = cellule d’en-tête, en gras et centrée ; td (table data) = cellule de données. Ici : 3 lignes (<tr>) de 4 colonnes chacune.", "u": "On écrit le tableau ligne par ligne : chaque <tr> contient autant de cellules que de colonnes. Un tableau sert à afficher des données, jamais à placer la mise en page. Sans CSS, un tableau n’a pas de bordures : l’aperçu en ajoute pour la lisibilité, la mise en forme viendra avec le CSS.", "c": "<table>\n  <tr>\n    <th>Nom<\/th>\n    <th>Prénom<\/th>\n    <th>Ville<\/th>\n    <th>Âge<\/th>\n  <\/tr>\n  <tr>\n    <td>Alami<\/td>\n    <td>Sara<\/td>\n    <td>Rabat<\/td>\n    <td>20<\/td>\n  <\/tr>\n  <tr>\n    <td>Benani<\/td>\n    <td>Omar<\/td>\n    <td>Salé<\/td>\n    <td>22<\/td>\n  <\/tr>\n<\/table>"}, {"t": "colspan et rowspan", "r": "colspan=\"n\" fait occuper n colonnes à une cellule ; rowspan=\"n\" lui fait occuper n lignes. Les cellules absorbées ne s’écrivent plus.", "u": "Le tableau garde 4 colonnes : « HTML (4h) » a rowspan=\"2\", donc la ligne 3 n’a que 3 cellules ; « Pause déjeuner » a colspan=\"3\", donc sa ligne n’a que 2 cellules (1 + 3 = 4) ; « Projet » a colspan=\"2\" (1 + 2 + 1 = 4).", "c": "<table>\n  <tr>\n    <th>Horaire<\/th>\n    <th>Lundi<\/th>\n    <th>Mardi<\/th>\n    <th>Mercredi<\/th>\n  <\/tr>\n  <tr>\n    <td>08h–10h<\/td>\n    <td rowspan=\"2\">HTML (4h)<\/td>\n    <td>CSS<\/td>\n    <td>Bootstrap<\/td>\n  <\/tr>\n  <tr>\n    <td>10h–12h<\/td>\n    <td>JavaScript<\/td>\n    <td>TP<\/td>\n  <\/tr>\n  <tr>\n    <td>12h–14h<\/td>\n    <td colspan=\"3\">Pause déjeuner<\/td>\n  <\/tr>\n  <tr>\n    <td>14h–16h<\/td>\n    <td colspan=\"2\">Projet<\/td>\n    <td>Évaluation<\/td>\n  <\/tr>\n<\/table>"}];D.splice(D.findIndex(s=>s.id==='fo'),1,...([{"id": "fo", "t": "8.1 Formulaires : saisie", "l": "Tout formulaire commence par <form>. Chaque champ envoyé doit avoir un attribut name.", "items": [{"t": "<form>, <label>, <input>, <button>", "r": "form regroupe les champs et envoie les données (action = destination, method = get ou post) ; label décrit un champ ; input = saisie ; button = envoi.", "u": "Connexion, inscription, contact. method=\"post\" pour les données sensibles. Chaque champ envoyé doit avoir un name.", "c": "<form action=\"/envoyer\" method=\"post\">\n  <label for=\"nom\">Nom :<\/label>\n  <input type=\"text\" id=\"nom\" name=\"nom\" placeholder=\"Votre nom\" required>\n  <button type=\"submit\">Envoyer<\/button>\n<\/form>"}, {"t": "<input type=\"text\">", "r": "Champ de texte sur une ligne. L’attribut name est le nom sous lequel la valeur est envoyée au serveur.", "c": "<label>Nom :<\/label>\n<input type=\"text\" name=\"nom\">"}, {"t": "<input type=\"password\">", "r": "Masque les caractères saisis.", "c": "<label>Mot de passe :<\/label>\n<input type=\"password\" name=\"motdepasse\">"}, {"t": "<textarea>", "r": "Zone de texte sur plusieurs lignes (rows = hauteur).", "c": "<label>Message :<\/label>\n<textarea name=\"message\" rows=\"3\"><\/textarea>"}, {"t": "<input type=\"hidden\">", "r": "Champ invisible : transmet une valeur au serveur sans que l’utilisateur la voie. Rien ne s’affiche dans le résultat.", "c": "<input type=\"hidden\" name=\"nameofinput\" value=\"10\" >", "n": 1}]}, {"id": "fc", "t": "8.2 Formulaires : choix", "l": "Cases à cocher, boutons radio et listes déroulantes.", "items": [{"t": "<input type=\"checkbox\">", "r": "Plusieurs choix possibles. Le name avec [] regroupe les valeurs côté serveur (PHP).", "c": "<label>Choix multiple :<\/label><br>\n<input type=\"checkbox\" name=\"formations[]\" value=\"HTML\"> HTML\n<input type=\"checkbox\" name=\"formations[]\" value=\"CSS\"> CSS\n<input type=\"checkbox\" name=\"formations[]\" value=\"JavaScript\"> JavaScript"}, {"t": "<input type=\"radio\">", "r": "Un seul choix : tous les boutons du groupe partagent le même name.", "c": "<label>Genre :<\/label>\n<input type=\"radio\" name=\"genre\" value=\"H\"> Homme\n<input type=\"radio\" name=\"genre\" value=\"F\"> Femme"}, {"t": "<select> et <option>", "r": "Liste déroulante : la value est envoyée, le texte de l’option est affiché.", "c": "<label>Liste de pays :<\/label>\n<select name=\"pays\">\n    <option value=\"\">Choisissez<\/option>\n    <option value=\"MA\">Maroc<\/option>\n    <option value=\"FR\">France<\/option>\n    <option value=\"CA\">Canada<\/option>\n<\/select>"}]}, {"id": "fh", "t": "8.3 Types HTML5 de input", "l": "Le type active un clavier adapté. Pour email, url et number, le contrôle se fait à l’envoi : le champ doit être dans un &lt;form&gt; avec un bouton submit.", "items": [{"t": "type=\"search\"", "r": "Champ de recherche.", "c": "<label>Search :<\/label>\n<input type=\"search\" name=\"gsearch\">"}, {"t": "type=\"number\"", "r": "Nombres uniquement. Les flèches respectent min et max ; une valeur hors plage (ex. 150) est refusée à l’envoi.", "c": "<form>\n  <label>Nombre :<\/label>\n  <input type=\"number\" name=\"nombre\" min=\"0\" max=\"100\">\n  <button type=\"submit\">Envoyer<\/button>\n<\/form>"}, {"t": "type=\"email\"", "r": "Vérifie le format d’une adresse e-mail (présence de @) au moment de l’envoi. Écris un texte sans @ puis clique sur Envoyer.", "c": "<form>\n  <label>Email :<\/label>\n  <input type=\"email\" name=\"email\" placeholder=\"exemple@mail.com\">\n  <button type=\"submit\">Envoyer<\/button>\n<\/form>"}, {"t": "type=\"url\"", "r": "Vérifie qu’une URL commence par un protocole (https://) au moment de l’envoi. Écris « exemple.com » puis clique sur Envoyer.", "c": "<form>\n  <label>URL :<\/label>\n  <input type=\"url\" name=\"site\" placeholder=\"https://exemple.com\">\n  <button type=\"submit\">Envoyer<\/button>\n<\/form>"}, {"t": "type=\"color\"", "r": "Sélecteur de couleur ; la valeur envoyée est un code #rrggbb.", "c": "<label>Couleur :<\/label>\n<input type=\"color\" name=\"couleur\">"}, {"t": "type=\"tel\"", "r": "Clavier numérique sur mobile. Pas de contrôle de format : utiliser pattern.", "c": "<label>Téléphone :<\/label>\n<input type=\"tel\" name=\"tel\" placeholder=\"+212...\">"}, {"t": "type=\"range\"", "r": "Curseur ; min, max, value (et step) règlent la plage.", "c": "<label>Plage (range) :<\/label>\n<input type=\"range\" name=\"plage\" min=\"0\" max=\"10\" value=\"5\">"}, {"t": "type=\"datetime-local\"", "r": "Date et heure locales.", "c": "<label>Date et heure :<\/label>\n<input type=\"datetime-local\" name=\"datetime\">"}, {"t": "type=\"date\"", "r": "Calendrier pour choisir une date.", "c": "<label>Date :<\/label>\n<input type=\"date\" name=\"date\">"}, {"t": "type=\"month\"", "r": "Mois et année.", "c": "<label>Mois :<\/label>\n<input type=\"month\" name=\"mois\">"}, {"t": "type=\"week\"", "r": "Semaine de l’année.", "c": "<label>Semaine :<\/label>\n<input type=\"week\" name=\"semaine\">"}, {"t": "type=\"time\"", "r": "Heures et minutes.", "c": "<label>Heure :<\/label>\n<input type=\"time\" name=\"heure\">"}, {"t": "type=\"file\"", "r": "Sélection d’un fichier. Pour l’envoi réel, le form doit avoir method=\"post\" et enctype=\"multipart/form-data\".", "c": "<label>Fichier :<\/label>\n<input type=\"file\" name=\"fichier\">"}]}, {"id": "fa", "t": "8.4 Attributs des champs", "l": "Ils règlent le comportement et la validation sans JavaScript. Attention : required, minlength, pattern et step ne se vérifient qu’à l’envoi ; le champ doit être dans un &lt;form&gt; avec un bouton submit.", "items": [{"t": "value", "r": "Valeur initiale du champ.", "c": "<input type=\"text\" name=\"nom\" value=\"Imad\">"}, {"t": "placeholder", "r": "Texte d’aide grisé qui disparaît à la saisie (ne remplace pas le label).", "c": "<input type=\"text\" name=\"prenom\" placeholder=\"Votre prénom\">"}, {"t": "required", "r": "Champ obligatoire : l’envoi est bloqué s’il est vide.", "c": "<form>\n  <input type=\"email\" name=\"email\" required>\n  <button type=\"submit\">Envoyer<\/button>\n<\/form>", "u": "Champ obligatoire : l’envoi est bloqué s’il est vide. Clique sur Envoyer pour voir le contrôle : le navigateur bloque l’envoi et affiche un message. Sans <form> et sans bouton submit, aucune vérification n’est faite."}, {"t": "readonly", "r": "Lecture seule : visible, non modifiable, mais envoyé avec le formulaire.", "c": "<input type=\"text\" name=\"ville\" value=\"Casablanca\" readonly>"}, {"t": "disabled", "r": "Champ désactivé : grisé et non envoyé.", "c": "<input type=\"text\" name=\"pays\" value=\"Maroc\" disabled>"}, {"t": "maxlength", "r": "Nombre maximal de caractères.", "c": "<input type=\"text\" name=\"code\" maxlength=\"5\" placeholder=\"Max 5 caractères\">", "u": "Fonctionne même sans formulaire : la saisie est bloquée au-delà de la limite."}, {"t": "minlength", "r": "Nombre minimal de caractères (contrôlé à l’envoi).", "c": "<form>\n  <input type=\"password\" name=\"motdepasse\" minlength=\"6\" placeholder=\"Min 6 caractères\" required>\n  <button type=\"submit\">Envoyer<\/button>\n<\/form>", "u": "Écris 3 caractères puis clique sur Envoyer. Clique sur Envoyer pour voir le contrôle : le navigateur bloque l’envoi et affiche un message. Sans <form> et sans bouton submit, aucune vérification n’est faite. Attention : sans required, un champ vide est accepté."}, {"t": "pattern (code postal)", "r": "Expression régulière à respecter ; [0-9]{5} = exactement 5 chiffres.", "c": "<form>\n  <input type=\"text\" name=\"codepostal\" pattern=\"[0-9]{5}\" title=\"5 chiffres\" placeholder=\"Ex : 12345\" required>\n  <button type=\"submit\">Envoyer<\/button>\n<\/form>", "u": "Écris « abc » puis clique sur Envoyer ; le title complète le message d’erreur. Clique sur Envoyer pour voir le contrôle : le navigateur bloque l’envoi et affiche un message. Sans <form> et sans bouton submit, aucune vérification n’est faite. Attention : sans required, un champ vide est accepté."}, {"t": "pattern (mot de passe)", "r": "Expression régulière : .{6,16} = entre 6 et 16 caractères.", "c": "<form>\n  <input type=\"password\" name=\"pwdusr\" pattern=\".{6,16}\" title=\"Entre 6 et 16 caractères\" required>\n  <button type=\"submit\">Envoyer<\/button>\n<\/form>", "u": "Écris 3 caractères puis clique sur Envoyer. Clique sur Envoyer pour voir le contrôle : le navigateur bloque l’envoi et affiche un message. Sans <form> et sans bouton submit, aucune vérification n’est faite. Attention : sans required, un champ vide est accepté."}, {"t": "autofocus", "r": "Place le curseur dans ce champ au chargement (un seul par page ; peut être bloqué dans l’aperçu).", "c": "<input type=\"text\" name=\"focus\" autofocus>"}, {"t": "step", "r": "Pas d’incrémentation : ici de 3 en 3.", "c": "<form>\n  <input type=\"number\" name=\"n\" step=\"3\" min=\"0\" max=\"100\">\n  <button type=\"submit\">Envoyer<\/button>\n<\/form>", "u": "Les flèches avancent de 3 en 3. Écris 4 puis clique sur Envoyer : la valeur n’est pas un multiple de 3, l’envoi est refusé."}, {"t": "checked", "r": "Option cochée par défaut.", "c": "<input type=\"radio\" name=\"sexe\" value=\"homme\" checked> Homme  \n<input type=\"radio\" name=\"sexe\" value=\"femme\"> Femme"}, {"t": "multiple", "r": "Autorise la sélection de plusieurs fichiers.", "c": "<input type=\"file\" name=\"fichier\" multiple>"}, {"t": "list + <datalist>", "r": "Propose des suggestions pendant la saisie, avec texte libre autorisé.", "c": "<input type=\"text\" name=\"listattr\" list=\"browsers\">\n<datalist id=\"browsers\">\n    <option>Google chrome<\/option>\n    <option>Mozilla firefox<\/option>\n    <option value=\"Opera\">\n<\/datalist>"}]}, {"id": "fb", "t": "8.5 Boutons, fieldset et label", "l": "Envoyer, effacer, et bien structurer un formulaire.", "items": [{"t": "Boutons : submit, reset, button", "r": "submit envoie le formulaire, reset le vide, button ne fait rien sans JavaScript. Préférer la balise <button>, plus souple.", "c": "<input type=\"submit\" value=\"Envoyer\">\n<input type=\"reset\" value=\"Effacer\">\n<input type=\"button\" value=\"i'm a button Click me !\">\n<br><br>\n<button type=\"submit\">Envoyer<\/button>\n<button type=\"reset\">Effacer<\/button>\n<button type=\"button\" onclick=\"alert('Cliqué !')\">Clique-moi<\/button>"}, {"t": "<fieldset>, <legend> et <label for>", "r": "fieldset regroupe des champs liés, legend donne son titre ; label for=\"id\" relie le texte au champ : cliquer sur le texte active le champ.", "c": "<form action=\"process.php\" method=\"POST\">\n  <fieldset>\n    <legend>Informations personnelles<\/legend>\n    <label for=\"nom\">Nom :<\/label>\n    <input type=\"text\" id=\"nom\" name=\"name\" required><br><br>\n    <label for=\"email\">Email :<\/label>\n    <input type=\"email\" id=\"email\" name=\"email\" required>\n  <\/fieldset>\n  <fieldset>\n    <legend>Compte<\/legend>\n    <label for=\"username\">Identifiant :<\/label>\n    <input type=\"text\" id=\"username\" name=\"username\" value=\"u1233434\" readonly><br><br>\n    <label for=\"password\">Mot de passe :<\/label>\n    <input type=\"password\" id=\"password\" name=\"password\" required>\n  <\/fieldset>\n  <button type=\"submit\" title=\"Envoyer vos données\">Envoyer<\/button>\n<\/form>"}]}]));
D.find(s=>s.id==='sq').items[0].x=[["<!DOCTYPE html>", "Déclare que la page est en HTML5. Doit être la toute première ligne."], ["<html lang=\"fr\">", "Racine de la page : tout le reste est à l’intérieur. lang=\"fr\" indique la langue (lecteurs d’écran, traduction, référencement)."], ["<head>", "En-tête : informations techniques, non affichées dans la page."], ["<meta charset=\"UTF-8\">", "Encodage des caractères : affiche correctement les accents et l’arabe."], ["<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">", "Adapte la largeur de la page à l’écran du téléphone (site responsive)."], ["<meta name=\"description\" content=\"Ma première page\">", "Résumé de la page, parfois affiché par Google sous le titre."], ["<title>Ma page<\/title>", "Titre affiché dans l’onglet du navigateur et dans les favoris."], ["<\/head>", "Fin de l’en-tête."], ["<body>", "Corps de la page : tout ce qui est visible par l’utilisateur."], ["<h1>Bonjour<\/h1>", "Titre principal de la page."], ["<p>Ma première page web.<\/p>", "Un paragraphe de texte."], ["<\/body>", "Fin du contenu visible."], ["<\/html>", "Fin du document HTML."]];
D.find(s=>s.id==='tx').items[0]={"t": "<h1> à <h6> : les 6 niveaux de titres", "r": "Titres hiérarchiques : h1 est le plus important, h6 le moins important.", "u": "Un seul h1 par page (le titre principal), puis h2 pour les grandes parties, h3 pour leurs sous-parties, etc., sans sauter de niveau. On choisit le niveau selon la hiérarchie, pas selon la taille : la taille se règle plus tard avec le CSS. Utile pour le référencement (SEO) et les lecteurs d’écran.", "c": "<h1>Titre niveau 1<\/h1>\n<h2>Titre niveau 2<\/h2>\n<h3>Titre niveau 3<\/h3>\n<h4>Titre niveau 4<\/h4>\n<h5>Titre niveau 5<\/h5>\n<h6>Titre niveau 6<\/h6>"};
D.find(s=>s.id==='ln').items=[{"t": "<a href=\"…\"> : les types de liens", "r": "Crée un lien vers une page, un site, une ancre de la même page, une adresse e-mail ou un numéro de téléphone.", "u": "href indique la destination : un fichier (page2.html), une URL complète, #id pour une ancre, mailto: pour ouvrir le client mail, tel: pour appeler depuis un mobile (format international, sans espaces). target=\"_blank\" ouvre le lien dans un nouvel onglet.", "c": "<p><a href=\"page2.html\">Page 2 de mon site<\/a><\/p>\n<p><a href=\"https://www.ofppt.ma\" target=\"_blank\">OFPPT (nouvel onglet)<\/a><\/p>\n<p><a href=\"#bas\">Aller en bas de la page<\/a><\/p>\n<p><a href=\"mailto:akelimad25@gmail.com\">Écrire un e-mail<\/a><\/p>\n<p><a href=\"tel:+212537803107\">05 37 80 31 07<\/a><\/p>\n<p id=\"bas\">Ancre : le lien « Aller en bas » mène ici.<\/p>"}];
Object.assign(D.find(s=>s.id==='mm'),{t:'5. Médias',l:'Images, audio, vidéo et contenus intégrés. Les fichiers locaux se rangent dans le dossier du site (images/, data/).',items:[{"t": "Où ranger les fichiers ?", "r": "Les images, sons et vidéos locaux sont rangés dans le dossier du site, à côté de la page HTML ; src et data donnent le chemin relatif depuis cette page.", "u": "Un sous-dossier par type de fichier garde le site propre. Le nom et la casse doivent être exactement les mêmes dans le code et dans le dossier.", "c": "mon-site/\n  index.html\n  images/\n    workplaceg.png\n    mapped_img.png\n  data/\n    001.mp3\n    booking.mp4\n    info.html\n    chapitre7.pdf", "n": 1}, {"t": "<img> : image de ton dossier", "r": "Affiche une image. alt est obligatoire : texte de secours (image cassée, lecteur d’écran, référencement). width règle la largeur en pixels, sans « px ».", "u": "Le fichier doit être dans le dossier images/ à côté de la page. Le contour et les marges se règlent en CSS (l’attribut border est obsolète).", "c": "<img src=\"images/workplaceg.png\" width=\"500\" alt=\"workplace image\">", "n": 2}, {"t": "Image d’un site externe, cliquable", "r": "Utilise l’URL complète d’une image hébergée en ligne. Placée dans un lien <a>, l’image devient cliquable.", "u": "L’image reste chez l’autre site : si elle y est supprimée ou déplacée, elle disparaît de ta page. Préférer tes propres fichiers quand c’est possible.", "c": "<a href=\"https://www.ofppt.ma/\" target=\"_blank\">\n  <img src=\"https://www.dreamjob.ma/wp-content/uploads/2022/03/OFPPT-Concours-Emploi-Recrutement-14.png\"\n       alt=\"ofppt logo\" width=\"400\">\n<\/a>", "n": 2}, {"t": "<picture> : image responsive", "r": "Choisit l’image adaptée à la largeur de l’écran grâce aux <source media=\"…\">. Le navigateur prend la première condition vraie, sinon l’<img> par défaut.", "u": "Évite de charger une grande image sur un téléphone. L’<img> final est obligatoire.", "c": "<picture>\n  <!\u002d- affichée si l'écran fait 1280px ou plus -->\n  <source srcset=\"https://placehold.co/980x400?text=Extralarge(desktop)\"\n          media=\"(min-width: 1280px)\">\n  <!\u002d- 768px ou plus -->\n  <source srcset=\"https://placehold.co/700x300?text=large(pc+portable)\"\n          media=\"(min-width: 768px)\">\n  <!\u002d- 481px ou plus -->\n  <source srcset=\"https://placehold.co/500x300?text=medium(tablet)\"\n          media=\"(min-width: 481px)\">\n  <!\u002d- image par défaut : moins de 481px -->\n  <img src=\"https://placehold.co/300x200?text=small(default)\" alt=\"image responsive\">\n<\/picture>", "n": 2}, {"t": "<map> et <area> : image à zones cliquables", "r": "Rend plusieurs zones d’une même image cliquables, chacune avec son propre lien.", "u": "usemap=\"#image-map\" relie l’image à la <map> qui porte ce nom. coords : rect = x1,y1,x2,y2 ; circle = x,y,rayon ; poly = suite de points x,y. Chaque <area> a un alt.", "c": "<img src=\"images/mapped_img.png\" alt=\"mapped image\" usemap=\"#image-map\">\n<map name=\"image-map\">\n  <area shape=\"rect\" coords=\"32,103,380,260\"\n        href=\"https://google.com\" alt=\"Google\">\n  <area shape=\"circle\" coords=\"560,174,120\"\n        href=\"https://youtube.com\" alt=\"YouTube\">\n  <area shape=\"poly\" coords=\"735,132,880,130,885,85,1036,180,883,280,885,233,730,230\"\n        href=\"https://facebook.com\" alt=\"Facebook\">\n<\/map>", "n": 2}, {"t": "<audio> et <video>", "r": "Lecteurs intégrés ; controls affiche les boutons lecture, pause et volume. Plusieurs <source> permettent de proposer plusieurs formats.", "u": "Le texte à l’intérieur ne s’affiche que si le navigateur ne supporte pas la balise. Formats courants : mp3 (audio) et mp4 (vidéo). Fichiers rangés dans data/.", "c": "<p>\n  <audio controls>\n    <source src=\"data/001.mp3\" type=\"audio/mpeg\">\n    Votre navigateur ne supporte pas l'audio !\n  <\/audio>\n<\/p>\n<video controls width=\"600\" height=\"400\">\n  <source src=\"data/booking.mp4\" type=\"video/mp4\">\n  Votre navigateur ne supporte pas la vidéo !\n<\/video>", "n": 2}, {"t": "<iframe> : vidéo YouTube", "r": "Intègre une autre page web dans la tienne : ici le lecteur d’une vidéo YouTube.", "u": "Sur YouTube : Partager > Intégrer, puis copier l’URL en /embed/…. allowfullscreen autorise le plein écran. Ajouter un title pour l’accessibilité.", "c": "<iframe width=\"760\" height=\"315\"\n        src=\"https://www.youtube.com/embed/BzYMFd-lQL4\"\n        title=\"Vidéo YouTube\"\n        allowfullscreen><\/iframe>", "n": 2}, {"t": "<object> : une page HTML dans une page", "r": "Affiche une autre page HTML à l’intérieur de la page courante. Le contenu de la balise sert de secours si la ressource est introuvable.", "u": "Le fichier doit se trouver dans data/. type indique le format de la ressource.", "c": "<object data=\"data/info.html\" type=\"text/html\" width=\"800\" height=\"500\">\n  Ressource introuvable :\n  <a href=\"data/info.html\">ouvrir data/info.html<\/a>\n<\/object>", "n": 2}, {"t": "<object> : afficher un PDF", "r": "Affiche le contenu d’un PDF directement dans la page.", "u": "Le lien de secours permet de télécharger le PDF si le navigateur ne sait pas l’afficher (fréquent sur mobile).", "c": "<object data=\"data/chapitre7.pdf\" type=\"application/pdf\" width=\"600\" height=\"500\">\n  PDF introuvable :\n  <a href=\"data/chapitre7.pdf\">télécharger le PDF<\/a>\n<\/object>", "n": 2}]});
D.find(s=>s.id==='mm').items.forEach((i,k)=>{if(k>0)i.n=4});D.find(s=>s.id==='mm').items[0].u+=' Pour voir les résultats de cette section dans l’app : place le fichier index.html dans ce dossier, à côté de images/ et data/, puis ouvre-le depuis là.';
D.find(s=>s.id==='mm').items.forEach(i=>{if(i.t.indexOf('<iframe>')===0){i.c="<iframe width=\"560\" height=\"315\"\n        src=\"https://www.youtube.com/embed/RFy8It4RSzs?si=LGv8CbYhUapvIX5Z\"\n        title=\"YouTube video player\"\n        allow=\"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share\"\n        referrerpolicy=\"strict-origin-when-cross-origin\"\n        allowfullscreen><\/iframe>";i.u="Sur YouTube : Partager > Intégrer, puis copier le code fourni. width et height = taille du lecteur ; title = description pour l’accessibilité ; allow = fonctions autorisées au lecteur ; referrerpolicy = informations envoyées à YouTube ; allowfullscreen = plein écran. L’attribut frameborder=\"0\" donné par YouTube est obsolète : il est retiré ici (la bordure se règle en CSS)."}});
D.find(s=>s.id==='mm').items.forEach(i=>{if(i.t.indexOf('<iframe>')===0)i.w="<b>Erreur 153 « configuration du lecteur » ?<\/b> YouTube exige que la page indique d’où elle vient (en-tête Referer). Une page ouverte en double-clic (adresse file://) n’en envoie pas, et l’aperçu en ligne non plus : le lecteur est refusé. Pour que la vidéo s’affiche, ouvre la page depuis un serveur local (extension Live Server de VS Code, ou XAMPP avec <code>http://localhost/mon-site/<\/code>) ou depuis un site en ligne. En attendant : <a href=\"https://www.youtube.com/watch?v=RFy8It4RSzs\" target=\"_blank\">ouvrir la vidéo sur YouTube<\/a>."});
D.find(s=>s.id==='mm').items.forEach(i=>{if(i.t.indexOf('<iframe>')===0)i.d=1});
Object.assign(D.find(s=>s.id==='se').items[0],{"t": "Une vraie page : header, nav, main, section, aside, article, footer", "r": "Les balises sémantiques donnent un sens à chaque zone de la page, au lieu d’empiler des <div> sans signification. Structure : header (avec nav), main (avec section, aside et article), footer.", "u": "Elles servent au référencement (Google comprend la page), à l’accessibilité (lecteurs d’écran) et à la lisibilité du code. Elles sont toutes identiques à l’affichage : c’est le CSS qui les mettra en forme plus tard.", "c": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Mon blog<\/title>\n<\/head>\n<body>\n  <header>\n    <h1>Mon blog<\/h1>\n    <nav>\n      <a href=\"#\">Accueil<\/a>\n      <a href=\"#\">Articles<\/a>\n      <a href=\"#\">Contact<\/a>\n    <\/nav>\n  <\/header>\n  <main>\n    <section>\n      <h2>Bienvenue<\/h2>\n      <p>Présentation du site.<\/p>\n    <\/section>\n    <aside>\n      <h3>À propos<\/h3>\n      <p>Informations complémentaires.<\/p>\n    <\/aside>\n    <article>\n      <h2>Mon premier article<\/h2>\n      <p>Contenu de l'article.<\/p>\n    <\/article>\n  <\/main>\n  <footer>\n    <p>© 2026 Mon blog<\/p>\n  <\/footer>\n<\/body>\n<\/html>", "x": [["<header>", "En-tête de la page : logo, titre du site, et souvent le menu."], ["<nav>", "Menu de navigation : groupe les liens principaux du site."], ["<main>", "Contenu principal, propre à cette page. Un seul <main> par page."], ["<section>", "Bloc thématique de la page, généralement introduit par un titre (h2…)."], ["<aside>", "Contenu annexe, lié indirectement au reste : à-propos, publicité, liens utiles."], ["<article>", "Contenu autonome qui garde son sens seul : article de blog, actualité, commentaire."], ["<footer>", "Pied de page : copyright, contacts, liens légaux."]], "w": "Aperçu : l’app ajoute des contours pointillés et le nom de chaque balise pour que tu voies la structure. Sans CSS, ces balises s’affichent comme de simples blocs de texte, sans aucune mise en forme : leur rôle est de donner du sens à la page (référencement, lecteurs d’écran), pas de la décorer."});
D.find(s=>s.id==='se').l='Elles donnent du sens à la page (référencement, lecteurs d’écran) au lieu d’empiler des <div>.';
Object.assign(D.find(s=>s.id==='se').items[0],{c:"<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Mon blog<\/title>\n<\/head>\n<body>\n  <header>\n    <h1>Mon blog<\/h1>\n    <nav>\n      <a href=\"#\">Accueil<\/a>\n      <a href=\"#\">Articles<\/a>\n      <a href=\"#\">Contact<\/a>\n    <\/nav>\n  <\/header>\n  <main>\n    <section>\n      <h2>Derniers articles<\/h2>\n      <article>\n        <h3>Mon premier article<\/h3>\n        <p>Contenu de l'article.<\/p>\n      <\/article>\n      <article>\n        <h3>Mon deuxième article<\/h3>\n        <p>Contenu de l'article.<\/p>\n      <\/article>\n    <\/section>\n    <aside>\n      <h3>À propos<\/h3>\n      <p>Informations complémentaires.<\/p>\n    <\/aside>\n  <\/main>\n  <footer>\n    <p>© 2026 Mon blog<\/p>\n  <\/footer>\n<\/body>\n<\/html>",x:[["<header>", "En-tête de la page : logo, titre du site, et souvent le menu."], ["<nav>", "Menu de navigation : groupe les liens principaux du site."], ["<main>", "Contenu principal, propre à cette page. Un seul <main> par page."], ["<section>", "Bloc thématique qui regroupe des contenus liés (ici, des articles), généralement avec un titre."], ["<article>", "Contenu autonome qui garde son sens seul (article de blog, actualité). Souvent placé dans une <section>."], ["<aside>", "Contenu annexe, lié indirectement au reste : à-propos, infos utiles, publicité. Placé dans <main>, à côté de la section."], ["<footer>", "Pied de page : copyright, contacts, liens légaux."]],r:"Les balises sémantiques donnent un sens à chaque zone de la page, au lieu d’empiler des <div> sans signification. Structure : header (avec nav), main (avec une section qui contient des article, et un aside), footer."});
D.find(s=>s.id==='se').items.push({"t": "TP d’application : page d’accueil complète", "r": "Mise en pratique : construire une page d’accueil qui utilise toutes les balises sémantiques vues : header (logo cliquable et nav), main (une section de 3 articles et un aside), footer.", "u": "Crée un dossier mon-site/ avec index.html et un sous-dossier images/ contenant logo.png. Recopie la page, puis ouvre-la dans le navigateur. Les pages inscription.html, a_propos.html et contact.html seront créées plus tard : leurs liens ne mènent encore nulle part. La mise en forme (couleurs, fond, marges) viendra avec le CSS.", "c": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Mon Site Web<\/title>\n<\/head>\n<body>\n  <!\u002d- HEADER -->\n  <header>\n    <a href=\"index.html\">\n      <img src=\"images/logo.png\" alt=\"logo de mon site\" width=\"70\">\n    <\/a>\n    <nav>\n      <ul>\n        <li><a href=\"index.html\">Accueil<\/a><\/li>\n        <li><a href=\"inscription.html\">Inscription<\/a><\/li>\n        <li><a href=\"a_propos.html\">À propos<\/a><\/li>\n        <li><a href=\"contact.html\">Contact<\/a><\/li>\n      <\/ul>\n    <\/nav>\n  <\/header>\n\n  <!\u002d- CONTENU PRINCIPAL -->\n  <main>\n    <!\u002d- SECTION avec 3 articles -->\n    <section>\n      <article>\n        <h2>Article 1 : Introduction au Web<\/h2>\n        <p>Le web est un espace d'information relié par des liens hypertextes.\n           Il permet de partager des connaissances partout dans le monde.<\/p>\n        <p>Le mot <span>HTML<\/span> signifie <em>HyperText Markup Language<\/em>.<\/p>\n      <\/article>\n\n      <article>\n        <h2>Article 2 : Structure d'une page<\/h2>\n        <p>Une page web est structurée grâce à des balises comme\n           <span>&lt;header&gt;<\/span>, <span>&lt;main&gt;<\/span>\n           et <span>&lt;footer&gt;<\/span>.\n           Chacune a un rôle bien précis dans l'organisation du contenu.<\/p>\n      <\/article>\n\n      <article>\n        <h2>Article 3 : Mise en forme<\/h2>\n        <p>Les balises HTML définissent la structure, tandis que le\n           <span>CSS<\/span> gère l'apparence visuelle :\n           couleurs, marges, typographie, etc.<\/p>\n      <\/article>\n    <\/section>\n\n    <!\u002d- ASIDE -->\n    <aside>\n      <h3>Infos utiles<\/h3>\n      <ul>\n        <li>Formation HTML/CSS<\/li>\n        <li>Projet de fin de stage<\/li>\n        <li>Documentation W3C<\/li>\n      <\/ul>\n    <\/aside>\n  <\/main>\n\n  <!\u002d- FOOTER -->\n  <footer>\n    <p>&copy; 2025 MonSiteWeb — Tous droits réservés.<\/p>\n  <\/footer>\n<\/body>\n<\/html>", "n": 4});
const OB=[['<font color="red">','p { color: red; }'],['<center>','text-align: center; (ou margin: auto)'],['<big>, <strike>, <tt>','font-size, text-decoration: line-through, font-family: monospace'],['<acronym>','<abbr>'],['bgcolor="…" (body)','body { background: #eab676; }'],['align="…" (table, caption…)','text-align, margin, caption-side'],['<frame>, <frameset>','<iframe> ou mise en page CSS'],['<marquee>, <blink>','@keyframes + animation'],['<b>, <i> (pour le sens)','<strong>, <em>']];
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function hl(code){let st=false;return code.split('\n').map(l=>{
 if(/<style/.test(l)&&!/<\/style>/.test(l))st=true;
 if(st&&!/<style/.test(l)){if(/<\/style>/.test(l))st=false;
  if(/\{\s*$/.test(l)){return esc(l).replace(/^(\s*)(.*?)(\s*\{)\s*$/,'$1<span class="sl">$2<\/span>$3')}
  if(/\{/.test(l)&&!/<\/style/.test(l)){return esc(l).replace(/^(\s*)([^{]+)(\{)/,'$1<span class="sl">$2<\/span>$3').replace(/([\w-]+)(\s*:\s*)([^;}]+)/g,(m,p,c,v)=>'<span class="pr">'+p+'<\/span>'+c+'<span class="nu">'+v+'<\/span>')}
  return esc(l).replace(/^(\s*)([\w-]+)(\s*:\s*)([^;]+)/,'$1<span class="pr">$2<\/span>$3<span class="nu">$4<\/span>')}
 let e=esc(l);
 if(/^\s*(#|&lt;!--)/.test(l)&&!/^\s*&lt;/.test(e.trim()[0]==='&'?'':e))return '<span class="cm">'+e+'<\/span>';
 e=e.replace(/(&lt;!--.*?--&gt;)/g,'<span class="cm">$1<\/span>');
 e=e.replace(/(&lt;\/?)([\w!-]+)((?:\s[^&]*?)?)(\/?&gt;)/g,(m,a,t,at,z)=>'<span class="tg">'+a+t+'<\/span>'+at.replace(/([\w:-]+)(=)("[^"]*")/g,'<span class="at">$1<\/span>$2<span class="st">$3<\/span>')+'<span class="tg">'+z+'<\/span>');
 if(!/<span/.test(e)){e=e.replace(/^(\s*)(&lt;\/?[\w!-]+)/,'$1<span class="tg">$2<\/span>').replace(/([\w:-]+)(=)("[^"]*")/g,'<span class="at">$1<\/span>$2<span class="st">$3<\/span>')}
 return e}).join('\n')}
function cb(c){const d=document.createElement('div');d.className='cb';d.innerHTML='<pre>'+hl(c)+'<\/pre><button>Copier<\/button>';
 d.querySelector('button').onclick=function(){navigator.clipboard.writeText(c).then(()=>{this.textContent='Copié';setTimeout(()=>this.textContent='Copier',1400)}).catch(()=>{const r=document.createRange();r.selectNodeContents(d.querySelector('pre'));getSelection().removeAllRanges();getSelection().addRange(r)})};return d}
function direct(c){const d=document.createElement('div');d.style.cssText='max-width:100%;overflow-x:auto';d.innerHTML=c;return d}
function sema(c){return c.indexOf('<main')>-1?'<style>'+['header','nav','main','section','aside','article','footer'].map(t=>t+'{display:block;border:2px dashed #0b6e6e;margin:6px;padding:6px}'+t+'::before{content:"<'+t+'>";display:block;font:11px monospace;color:#0b6e6e}').join('')+'<\/style>':''}
function docOf(c){return '<!DOCTYPE html><meta charset=UTF-8><base href="'+new URL(window.ROOT||'.',location.href).href+'" target=_blank><style>body{font:15px/1.5 sans-serif;margin:12px;color:#111}table,th,td{border:1px solid #888;border-collapse:collapse;padding:4px 10px}<\/style>'+sema(c)+c+'<scr'+'ipt>addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");var h=a&&a.getAttribute("href");if(h&&h.charAt(0)==="#"){e.preventDefault();var t=document.getElementById(h.slice(1));if(t)t.scrollIntoView()}});addEventListener("submit",function(e){e.preventDefault();var o=document.getElementById("ok");if(!o){o=document.createElement("p");o.id="ok";o.style.cssText="color:#0a7a3d;font-weight:600";document.body.appendChild(o)}o.textContent="✔ Données valides : le formulaire serait envoyé."})<\/scr'+'ipt>';}
function res(c){const f=document.createElement('iframe');f.srcdoc=docOf(c);f.upd=c=>{f.srcdoc=docOf(c)};
 const fit=()=>{if(f.dataset.fx)return;try{f.style.height='0px';f.style.height=f.contentDocument.documentElement.scrollHeight+2+'px'}catch(e){}};f.onload=()=>{fit();setTimeout(fit,600);try{new ResizeObserver(()=>fit()).observe(f.contentDocument.body)}catch(e){}};return f}
function fmtCss(css){const o=[];let ind=0,buf='';const pad=()=>'  '.repeat(ind);
for(const ch of css){
 if(ch==='{'){o.push(pad()+buf.trim()+' {');buf='';ind++}
 else if(ch===';'){o.push(pad()+buf.trim()+';');buf=''}
 else if(ch==='}'){if(buf.trim()){o.push(pad()+buf.trim()+';');buf=''}ind=Math.max(0,ind-1);o.push(pad()+'}');if(ind===0)o.push('')}
 else buf+=ch}
return o.join('\n').trim()}
D.find(s=>s.id==='c10').html="<div id=\"sel\"><style>#sel{font-family: Arial;\n      padding: 20px;}\n#sel table{width: 100%;\n      border-collapse: collapse;\n      margin-bottom: 40px;}\n#sel th,\n#sel td{border: 1px solid #ccc;\n      padding: 12px;\n      vertical-align: top;}\n#sel th{background: #f0f0f0;}\n#sel .ex{border: 1px solid #aaa;\n      padding: 10px;\n      border-radius: 6px;\n      background: #fafafa;\n      font-size: 14px;}\n#sel .ex.elements p{color: green;}\n#sel .ex-descendant p{color: blue;\n      font-weight: bold;}\n#sel .ex-direct div>p{color: red;\n      font-weight: bold;}\n#sel .ex-adjacent h2+p{background: yellow;}\n#sel .ex-general h3~p{background: lightgreen;}\n#sel .ex-class .info{color: purple;\n      font-weight: bold;}\n#sel #special{background: orange;\n      font-weight: bold;}\n#sel .ex-attr input[type=\"text\"]{border: 2px solid blue;}\n#sel .ex-hover a:hover{background: yellow;}\n#sel .ex-active a:active{background: lightcoral;}\n#sel .ex-focus input:focus{outline: none;\n      border: 2px solid blue;}\n#sel .ex-visited a:visited{color: orange;}\n#sel .ex-empty p:empty{background: pink;\n      min-height: 4px;}\n#sel .ex-first-child p:first-child{background: lightblue;}\n#sel .ex-last-child p:last-child{background: lightcyan;}\n#sel .ex-first-letter p::first-letter{font-size: 1.5em;\n      color: red;\n      font-weight: bold;}\n#sel .ex-first-line p::first-line{text-transform: uppercase;\n      color: green;}\n#sel .ex-before p::before{content: \"Note: \";\n      color: red;}\n#sel .ex-after label::after{content: \" *\";\n      color: red;\n      font-weight: bold;}\n#sel input:invalid{border: 2px solid red;}\n#sel .no-effect{color: gray !important;\n      background: none !important;\n      font-style: italic !important;\n      border: none !important;}\n#sel label.required::after{content: \" *\";\n      color: red;\n      font-weight: bold;}\n#sel #cb1:checked+label{color: green;\n      font-weight: bold;}\n#sel input:disabled{background: #f0f0f0;\n      cursor: not-allowed;}\n#sel .ex-enabled input:enabled{border: 2px solid green;}\n#sel .ex-required input:required{border-left: 3px solid red;}\n#sel{background:#fff;color:#111;padding:20px;border-radius:8px;overflow-x:auto}<\/style>\n\n  \n\n  <table>\n    <tr>\n      <th>Sélecteur<\/th>\n      <th>HTML<\/th>\n      <th>CSS<\/th>\n      <th>Résultat<\/th>\n    <\/tr>\n\n    <tr>\n      <th colspan=\"4\" style=\"background:#d0d0ff; text-align: center;\">Sélecteurs\n        simples & Basiques<\/th>\n    <\/tr>\n\n    <tr>\n      <td><strong>Élément<\/strong><br><code>p<\/code><\/td>\n      <td>\n        <pre>\n&lt;p>Impacté 1&lt;/p>\n&lt;p>Impacté 2&lt;/p>\n&lt;div>\n  &lt;p>Impacté 3&lt;/p>\n&lt;/div>\n&lt;span>Non impacté&lt;/span>\n        <\/pre>\n      <\/td>\n      <td>\n        <pre>p {\n  color: green;\n}<\/pre>\n      <\/td>\n      <td class=\"ex elements\">\n        <p>Impacté 1<\/p>\n        <p>Impacté 2<\/p>\n        <div>\n          <p>Impacté 3<\/p>\n        <\/div>\n        <span>Non impacté<\/span>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>Classe<\/strong><br><code>.info<\/code><\/td>\n      <td>\n        <pre>&lt;p class=\"info\"&gt;Important 1&lt;/p&gt;\n&lt;p class=\"info\"&gt;Important 2&lt;/p&gt;\n&lt;p&gt;Normal&lt;/p&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>.info {\n  color: purple;\n  font-weight: bold;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-class\">\n        <p class=\"info\">Important 1<\/p>\n        <p class=\"info\">Important 2<\/p>\n        <p class=\"no-effect\">Normal<\/p>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>ID<\/strong><br><code>#special<\/code><\/td>\n      <td>\n        <pre>&lt;p id=\"special\"&gt;Élément unique&lt;/p&gt;\n&lt;p&gt;Non sélectionné&lt;/p&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>#special {\n  background: orange;\n  font-weight: bold;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <p id=\"special\">Élément unique<\/p>\n        <p class=\"no-effect\">Non sélectionné<\/p>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>Sélecteur multiple<\/strong><br><code>h1, h2, p<\/code><\/td>\n      <td>\n        <pre>&lt;h1&gt;Titre 1&lt;/h1&gt;\n&lt;h2&gt;Titre 2&lt;/h2&gt;\n&lt;p&gt;Paragraphe&lt;/p&gt;\n&lt;span&gt;Span&lt;/span&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>h1, h2, p {\n  color: blue;\n  border-left: 3px solid blue;\n  padding-left: 10px;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <h1\n            style=\"color: blue; border-left: 3px solid blue; padding-left: 10px; margin: 5px 0;\">\n          Titre 1<\/h1>\n        <h2\n            style=\"color: blue; border-left: 3px solid blue; padding-left: 10px; margin: 5px 0;\">\n          Titre 2<\/h2>\n        <p\n           style=\"color: blue; border-left: 3px solid blue; padding-left: 10px; margin: 5px 0;\">\n          Paragraphe<\/p>\n        <span>Span<\/span>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>Plusieurs classes<\/strong><br><code>.class1.class2<\/code><\/td>\n      <td>\n        <pre>&lt;p class=\"info\"&gt;Info seule&lt;/p&gt;\n&lt;p class=\"important\"&gt;Important seul&lt;/p&gt;\n&lt;p class=\"info important\"&gt;Les deux&lt;/p&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>.info.important {\n  background: orange;\n  color: white;\n  font-weight: bold;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <p>Info seule<\/p>\n        <p>Important seul<\/p>\n        <p\n           style=\"background: orange; color: white; font-weight: bold; padding: 5px;\">\n          Les deux<\/p>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>Élément avec classe<\/strong><br><code>p.warning<\/code><\/td>\n      <td>\n        <pre>&lt;p class=\"warning\"&gt;Attention p&lt;/p&gt;\n&lt;div class=\"warning\"&gt;Attention div&lt;/div&gt;\n&lt;p&gt;Normal&lt;/p&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>p.warning {\n  background: #fff3cd;\n  border: 2px solid orange;\n  padding: 10px;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <p\n           style=\"background: #fff3cd; border: 2px solid orange; padding: 10px;\">\n          Attention p<\/p>\n        <div class=\"warning\">Attention div<\/div>\n        <p>Normal<\/p>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>Universel<\/strong><br><code>*<\/code><\/td>\n      <td>\n        <pre>&lt;p&gt;Paragraphe&lt;/p&gt;\n&lt;span&gt;Span&lt;/span&gt;\n&lt;div&gt;Div&lt;/div&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>* {\n  margin: 0;\n  padding: 0;\n  box-sizing: border-box;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <p style=\"margin: 0; padding: 0;\">Tous les éléments sont impactés\n          (margin, padding réinitialisés)<\/p>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <th colspan=\"4\" style=\"background:#d0ffd0; text-align: center;\">Sélecteurs\n        complexes & Combinateurs<\/th>\n    <\/tr>\n\n    <tr>\n      <td><strong>Descendant<\/strong><br><code>div p<\/code><\/td>\n      <td>\n        <pre>&lt;p&gt;Non impacté&lt;/p&gt;\n&lt;div&gt;\n  &lt;p&gt;Impacté 1&lt;/p&gt;\n  &lt;header&gt;\n    &lt;p&gt;Impacté 2&lt;/p&gt;\n  &lt;/header&gt;\n&lt;/div&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>div p {\n  color: blue;\n  font-weight: bold;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-descendant\">\n        <p class=\"no-effect\">Non impacté<\/p>\n        <div>\n          <p style=\"color:blue\">Impacté 1<\/p>\n          <header>\n            <p style=\"color:blue\">Impacté 2<\/p>\n          <\/header>\n        <\/div>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>Enfant direct<\/strong><br><code>div > p<\/code><\/td>\n      <td>\n        <pre>&lt;div>\n  &lt;p>OUI&lt;/p>\n&lt;/div>\n\n&lt;div>\n  &lt;header>\n    &lt;p>NON&lt;/p>\n    &lt;div>\n      &lt;p>child parag&lt;/p>\n    &lt;/div>\n  &lt;/header>\n  &lt;p>another parag&lt;/p>\n  &lt;p>last parag&lt;/p>\n&lt;/div><\/pre>\n      <\/td>\n      <td>\n        <pre>div > p {\n  color: red;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-direct\">\n        <div>\n          <p>OUI<\/p>\n        <\/div>\n\n        <div>\n          <header>\n            <p>NON<\/p>\n            <div>\n              <p>child parag<\/p>\n            <\/div>\n          <\/header>\n          <p>another parag<\/p>\n          <p>last parag<\/p>\n        <\/div>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>Frère adjacent<\/strong><br><code>h2 + p<\/code><\/td>\n      <td>\n        <pre>&lt;h2&gt;Titre&lt;/h2&gt;\n&lt;span>lorem span&lt;/span>\n&lt;p>parag&lt;/p>\n&lt;h2&gt;autre h2&lt;/h2&gt;\n&lt;p&gt;lorem impacté&lt;/p&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>h2 + p {\n  background: yellow;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-adjacent\">\n        <h2>Titre<\/h2>\n        <span>lorem span<\/span>\n        <p>parag<\/p>\n        <h2>autre h2<\/h2>\n        <p>lorem impacté<\/p>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>Frères généraux<\/strong><br><code>h3 ~ p<\/code><\/td>\n      <td>\n        <pre>&lt;h3&gt;Sous-titre&lt;/h3&gt;\n&lt;p&gt;Impacté 1&lt;/p&gt;\n&lt;div&gt;\n  &lt;p&gt;Non impacté&lt;/p&gt;\n&lt;/div&gt;\n&lt;p&gt;Impacté 2&lt;/p&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>h3 ~ p {\n  background: lightgreen;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-general\">\n        <h3>Sous-titre<\/h3>\n        <p>Impacté 1<\/p>\n        <div>\n          <p>Non impacté<\/p>\n        <\/div>\n        <p>Impacté 2<\/p>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>Universel ciblé<\/strong><br><code>div *<\/code><\/td>\n      <td>\n        <pre>&lt;div&gt;\n  &lt;p&gt;Paragraphe&lt;/p&gt;\n  &lt;span&gt;Span&lt;/span&gt;\n&lt;/div&gt;\n&lt;p&gt;Hors div&lt;/p&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>div * {\n  color: purple;\n  font-style: italic;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <div style=\"border: 1px solid #ccc; padding: 10px;\">\n          <p style=\"color: purple; font-style: italic;\">Paragraphe<\/p>\n          <span style=\"color: purple; font-style: italic;\">Span<\/span>\n        <\/div>\n        <p>Hors div<\/p>\n      <\/td>\n    <\/tr>\n\n\n    <tr>\n      <th colspan=\"4\" style=\"background:#d0e0ff; text-align: center;\">Sélecteurs\n        d'attributs<\/th>\n    <\/tr>\n\n    <tr>\n      <td><strong>Sélecteur\n                    d'attribut<\/strong><br><code>input[type=\"text\"]<\/code><\/td>\n      <td>\n        <pre>&lt;input type=\"number\"&gt;\n&lt;input type=\"text\"&gt;\n&lt;input type=\"password\"&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>input[type=\"text\"] {\n  border: 2px solid blue;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-attr\">\n        <input type=\"number\" class=\"no-effect\" placeholder=\"Non\">\n        <input type=\"text\" placeholder=\"Impacté\">\n        <input type=\"password\" class=\"no-effect\" placeholder=\"Non\">\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>[attr^=\"value\"]<\/strong><br>Commence par<\/td>\n      <td>\n        <pre>&lt;a href=\"https://google.com\"&gt;Google&lt;/a&gt;\n&lt;a href=\"http://example.com\"&gt;Example&lt;/a&gt;\n&lt;a href=\"/page\"&gt;Interne&lt;/a&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>a[href^=\"https\"] {\n  color: green;\n  font-weight: bold;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\" style=\"font-size: 14px;\">\n        <a href=\"https://google.com\"\n           style=\"color: green; font-weight: bold;\">Google<\/a><br>\n        <a href=\"http://example.com\">Example<\/a><br>\n        <a href=\"/page\">Interne<\/a>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>[attr$=\"value\"]<\/strong><br>Se termine par<\/td>\n      <td>\n        <pre>&lt;a href=\"doc.pdf\"&gt;PDF&lt;/a&gt;\n&lt;a href=\"image.jpg\"&gt;Image&lt;/a&gt;\n&lt;a href=\"page.html\"&gt;Page&lt;/a&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>a[href$=\".pdf\"] {\n  color: red;\n  text-decoration: underline;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\" style=\"font-size: 14px;\">\n        <a href=\"doc.pdf\"\n           style=\"color: red; text-decoration: underline;\">PDF<\/a><br>\n        <a href=\"image.jpg\">Image<\/a><br>\n        <a href=\"page.html\">Page<\/a>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>[attr*=\"value\"]<\/strong><br>Contient<\/td>\n      <td>\n        <pre>&lt;p class=\"box-red\"&gt;Rouge&lt;/p&gt;\n&lt;p class=\"box-blue\"&gt;Bleu&lt;/p&gt;\n&lt;p class=\"container\"&gt;Normal&lt;/p&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>[class*=\"box\"] {\n  border: 2px solid black;\n  padding: 5px;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <p style=\"border: 2px solid black; padding: 5px;\">Rouge<\/p>\n        <p style=\"border: 2px solid black; padding: 5px;\">Bleu<\/p>\n        <p>Normal<\/p>\n      <\/td>\n    <\/tr>\n\n\n    <tr>\n      <th colspan=\"4\" style=\"background:#ffe0d0; text-align: center;\">\n        Pseudo-classes (Interaction & Formulaires)<\/th>\n    <\/tr>\n\n    <tr>\n      <td><strong>a:hover<\/strong><\/td>\n      <td>\n        <pre>&lt;a href=\"#\"&gt;Lien&lt;/a&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>a:hover {\n  background: yellow;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-hover\">\n        <a href=\"#\">Passe la souris ici<\/a>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>a:active<\/strong><\/td>\n      <td>\n        <pre>&lt;a href=\"#\"&gt;Lien&lt;/a&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>a:active {\n  background: lightcoral;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-active\">\n        <a href=\"#\">Cliquez ici<\/a>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>a:visited<\/strong><\/td>\n      <td>\n        <pre>&lt;a href=\"https://example.com\"&gt;Lien&lt;/a&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>a:visited {\n  color: orange;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-visited\">\n        <a href=\"https://example.com\">Visité<\/a>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>input:focus<\/strong><\/td>\n      <td>\n        <pre>&lt;input type=\"text\"&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>input:focus {\n  outline: none;\n  border: 2px solid blue;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-focus\">\n        <input type=\"text\" placeholder=\"Cliquez ici\">\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>input:invalid<\/strong><\/td>\n      <td>\n        <pre>&lt;input type=\"text\" pattern=\"[a-z]{5}\"&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>input:invalid {\n  border: 2px solid red;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <input type=\"text\" pattern=\"[a-z]{5}\" placeholder=\"Tape 5 lettres\">\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>:checked<\/strong><\/td>\n      <td>\n        <pre>&lt;input type=\"checkbox\" id=\"cb\"&gt;\n&lt;label for=\"cb\"&gt;Option&lt;/label&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>input:checked + label {\n  color: green;\n  font-weight: bold;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <style>#sel #cb1:checked+label{color: green;\n            font-weight: bold;}<\/style>\n        <input type=\"checkbox\" id=\"cb1\">\n        <label for=\"cb1\">Cochez-moi<\/label>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>:disabled<\/strong><\/td>\n      <td>\n        <pre>&lt;input type=\"text\" disabled&gt;\n&lt;input type=\"text\"&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>input:disabled {\n  background: #f0f0f0;\n  cursor: not-allowed;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <style>#sel input:disabled{background: #f0f0f0;\n            cursor: not-allowed;}<\/style>\n        <input type=\"text\" disabled placeholder=\"Désactivé\"><br><br>\n        <input type=\"text\" placeholder=\"Actif\">\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>:enabled<\/strong><\/td>\n      <td>\n        <pre>&lt;input type=\"text\" disabled&gt;\n&lt;input type=\"text\"&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>input:enabled {\n  border: 2px solid green;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <style>#sel .ex-enabled input:enabled{border: 2px solid green;}<\/style>\n        <div class=\"ex-enabled\">\n          <input type=\"text\" disabled placeholder=\"Désactivé\"><br><br>\n          <input type=\"text\" placeholder=\"Actif\">\n        <\/div>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>:required<\/strong><\/td>\n      <td>\n        <pre>&lt;input type=\"text\" required&gt;\n&lt;input type=\"text\"&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>input:required {\n  border-left: 3px solid red;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <style>#sel .ex-required input:required{border-left: 3px solid red;}<\/style>\n        <div class=\"ex-required\">\n          <input type=\"text\" required placeholder=\"Requis\"><br><br>\n          <input type=\"text\" placeholder=\"Optionnel\">\n        <\/div>\n      <\/td>\n    <\/tr>\n\n\n    <tr>\n      <th colspan=\"4\" style=\"background:#ffe0ff; text-align: center;\">\n        Pseudo-classes structurelles<\/th>\n    <\/tr>\n\n    <tr>\n      <td><strong>p:empty<\/strong><\/td>\n      <td>\n        <pre>&lt;p&gt;&lt;/p&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>p:empty {\n  background: pink;\n  min-height: 4px;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-empty\">\n        <p><\/p>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>p:first-child<\/strong><\/td>\n      <td>\n        <pre>&lt;div&gt;\n  &lt;p&gt;Premier&lt;/p&gt;\n  &lt;p&gt;Second&lt;/p&gt;\n&lt;/div&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>p:first-child {\n  background: lightblue;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-first-child\">\n        <div>\n          <p style=\"background:lightblue\">Premier<\/p>\n          <p>Second<\/p>\n        <\/div>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>p:last-child<\/strong><\/td>\n      <td>\n        <pre>&lt;div&gt;\n  &lt;p&gt;Premier&lt;/p&gt;\n  &lt;p&gt;Dernier&lt;/p&gt;\n&lt;/div&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>p:last-child {\n  background: lightcyan;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-last-child\">\n        <div>\n          <p>Premier<\/p>\n          <p style=\"background:lightcyan\">Dernier<\/p>\n        <\/div>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>:nth-child(n)<\/strong><br>Nième enfant<\/td>\n      <td>\n        <pre>&lt;ul&gt;\n  &lt;li&gt;Item 1&lt;/li&gt;\n  &lt;li&gt;Item 2&lt;/li&gt;\n  &lt;li&gt;Item 3&lt;/li&gt;\n  &lt;li&gt;Item 4&lt;/li&gt;\n&lt;/ul&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>li:nth-child(2) {\n  background: lightblue;\n  font-weight: bold;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <ul>\n          <li>Item 1<\/li>\n          <li style=\"background: lightblue; font-weight: bold;\">Item 2<\/li>\n          <li>Item 3<\/li>\n          <li>Item 4<\/li>\n        <\/ul>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>:nth-child(odd)<\/strong><br>Enfants impairs<\/td>\n      <td>\n        <pre>&lt;ul&gt;\n  &lt;li&gt;Ligne 1&lt;/li&gt;\n  &lt;li&gt;Ligne 2&lt;/li&gt;\n  &lt;li&gt;Ligne 3&lt;/li&gt;\n  &lt;li&gt;Ligne 4&lt;/li&gt;\n&lt;/ul&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>li:nth-child(odd) {\n  background: #f0f0f0;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <ul>\n          <li style=\"background: #f0f0f0;\">Ligne 1<\/li>\n          <li>Ligne 2<\/li>\n          <li style=\"background: #f0f0f0;\">Ligne 3<\/li>\n          <li>Ligne 4<\/li>\n        <\/ul>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>:nth-child(even)<\/strong><br>Enfants pairs<\/td>\n      <td>\n        <pre>&lt;ul&gt;\n  &lt;li&gt;Ligne 1&lt;/li&gt;\n  &lt;li&gt;Ligne 2&lt;/li&gt;\n  &lt;li&gt;Ligne 3&lt;/li&gt;\n  &lt;li&gt;Ligne 4&lt;/li&gt;\n&lt;/ul&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>li:nth-child(even) {\n  background: lightgreen;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <ul>\n          <li>Ligne 1<\/li>\n          <li style=\"background: lightgreen;\">Ligne 2<\/li>\n          <li>Ligne 3<\/li>\n          <li style=\"background: lightgreen;\">Ligne 4<\/li>\n        <\/ul>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>:nth-of-type(n)<\/strong><br>Nième du type<\/td>\n      <td>\n        <pre>&lt;div&gt;\n  &lt;p&gt;Paragraphe 1&lt;/p&gt;\n  &lt;span&gt;Span&lt;/span&gt;\n  &lt;p&gt;Paragraphe 2&lt;/p&gt;\n  &lt;p&gt;Paragraphe 3&lt;/p&gt;\n&lt;/div&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>p:nth-of-type(2) {\n  background: yellow;\n  font-weight: bold;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <div>\n          <p>Paragraphe 1<\/p>\n          <span>Span<\/span>\n          <p style=\"background: yellow; font-weight: bold;\">Paragraphe 2<\/p>\n          <p>Paragraphe 3<\/p>\n        <\/div>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>:only-child<\/strong><br>Enfant unique<\/td>\n      <td>\n        <pre>&lt;div&gt;\n  &lt;p&gt;Seul enfant&lt;/p&gt;\n&lt;/div&gt;\n&lt;div&gt;\n  &lt;p&gt;Pas seul&lt;/p&gt;\n  &lt;p&gt;Pas seul&lt;/p&gt;\n&lt;/div&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>p:only-child {\n  background: lightcoral;\n  padding: 10px;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <div>\n          <p style=\"background: lightcoral; padding: 10px;\">Seul enfant<\/p>\n        <\/div>\n        <div>\n          <p>Pas seul<\/p>\n          <p>Pas seul<\/p>\n        <\/div>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>:not(selector)<\/strong><br>Négation<\/td>\n      <td>\n        <pre>&lt;p&gt;Normal&lt;/p&gt;\n&lt;p class=\"special\"&gt;Spécial&lt;/p&gt;\n&lt;p&gt;Normal&lt;/p&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>p:not(.special) {\n  color: gray;\n  font-style: italic;\n}<\/pre>\n      <\/td>\n      <td class=\"ex\">\n        <p style=\"color: gray; font-style: italic;\">Normal<\/p>\n        <p>Spécial<\/p>\n        <p style=\"color: gray; font-style: italic;\">Normal<\/p>\n      <\/td>\n    <\/tr>\n\n\n    <tr>\n      <th colspan=\"4\" style=\"background:#ffd0f0; text-align: center;\">\n        Pseudo-éléments<\/th>\n    <\/tr>\n\n    <tr>\n      <td><strong>p::before<\/strong><\/td>\n      <td>\n        <pre>&lt;p&gt;Texte&lt;/p&gt;\n&lt;p&gt;Normal&lt;/p&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>p::before {\n  content: \"Note: \";\n  color: red;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-before\">\n        <p>Note: Texte<\/p>\n        <p>Note: Normal<\/p>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>label.required::after<\/strong><\/td>\n      <td>\n        <pre>&lt;label class=\"required\"&gt;Email&lt;/label&gt;\n&lt;input type=\"text\"&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>label.required::after {\n  content: \" *\";\n  color: red;\n  font-weight: bold;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-after\">\n        <label class=\"required\">Email<\/label><br>\n        <input type=\"text\">\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>p::first-letter<\/strong><\/td>\n      <td>\n        <pre>&lt;p&gt;Texte&lt;/p&gt;<\/pre>\n      <\/td>\n      <td>\n        <pre>p::first-letter {\n  font-size: 1.5em;\n  color: red;\n  font-weight: bold;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-first-letter\">\n        <p>Texte<\/p>\n      <\/td>\n    <\/tr>\n\n    <tr>\n      <td><strong>p::first-line<\/strong><\/td>\n      <td>\n        <pre>&lt;p&gt;Texte sur plusieurs lignes&lt;/p><\/pre>\n      <\/td>\n      <td>\n        <pre>p::first-line {\n  text-transform: uppercase;\n  color: green;\n}<\/pre>\n      <\/td>\n      <td class=\"ex ex-first-line\">\n        <p>Texte sur plusieurs lignes, Lorem ipsum dolor sit amet consectetur\n          adipisicing elit. Vero esse, pariatur consequuntur iste consectetur\n          dolorem dolor ipsa adipisci, numquam amet harum autem corporis\n          nesciunt tempora inventore officiis quas maiores libero.<\/p>\n      <\/td>\n    <\/tr>\n\n  <\/table>\n\n<\/div>";
D.find(s=>s.id==='c10').items.push({"t": "TP : styliser une page avec les sélecteurs", "r": "Mise en pratique : appliquer les sélecteurs simples, complexes, d’attributs, les pseudo-classes et les pseudo-éléments sur la page d’accueil du TP précédent (version enrichie ci-dessous).", "u": "Recopie la page dans index.html, puis écris les règles CSS dans la balise <style> en suivant les 16 consignes du tableau, dans l’ordre. Après chaque règle, enregistre et actualise le navigateur pour vérifier l’effet. Utilise uniquement les couleurs red, blue, green, yellow, orange, white, black, gray.", "c": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Mon Site Web<\/title>\n  <style>\n    /* Écris tes règles CSS ici */\n  <\/style>\n<\/head>\n<body>\n  <header>\n    <a href=\"index.html\" class=\"logo\">MonSite<\/a>\n    <nav>\n      <ul>\n        <li><a href=\"index.html\">Accueil<\/a><\/li>\n        <li><a href=\"inscription.html\">Inscription<\/a><\/li>\n        <li><a href=\"a_propos.html\">À propos<\/a><\/li>\n        <li><a href=\"contact.html\">Contact<\/a><\/li>\n      <\/ul>\n    <\/nav>\n  <\/header>\n\n  <main>\n    <section>\n      <article>\n        <h2>Article 1 : Introduction au Web<\/h2>\n        <p id=\"intro\">Le web est un espace d'information relié par des liens hypertextes.<\/p>\n        <p>Le mot <span class=\"info\">HTML<\/span> signifie HyperText Markup Language.<\/p>\n      <\/article>\n      <article>\n        <h2>Article 2 : Structure d'une page<\/h2>\n        <p>Une page web est structurée grâce à des balises comme <span class=\"info\">header<\/span>, <span class=\"info\">main<\/span> et <span class=\"info\">footer<\/span>.<\/p>\n      <\/article>\n      <article>\n        <h2>Article 3 : Mise en forme<\/h2>\n        <p>Le <span class=\"info\">CSS<\/span> gère l'apparence visuelle : couleurs, marges, typographie.<\/p>\n      <\/article>\n    <\/section>\n\n    <aside>\n      <h3>Infos utiles<\/h3>\n      <ul>\n        <li><a href=\"formation.html\">Formation HTML/CSS<\/a><\/li>\n        <li><a href=\"https://www.w3.org\">Documentation W3C<\/a><\/li>\n        <li><a href=\"cours.pdf\">Support de cours (PDF)<\/a><\/li>\n        <li>Projet de fin de stage<\/li>\n      <\/ul>\n      <form>\n        <label class=\"required\" for=\"email\">Email<\/label>\n        <input type=\"email\" id=\"email\" required>\n        <input type=\"text\" placeholder=\"Champ réservé\" disabled>\n        <button type=\"submit\">S'abonner<\/button>\n      <\/form>\n    <\/aside>\n  <\/main>\n\n  <footer>\n    <p>© 2026 MonSite — Tous droits réservés.<\/p>\n  <\/footer>\n<\/body>\n<\/html>", "xh": ["Sélecteur à utiliser", "Consigne"], "x": [["* (universel)", "Supprimer toutes les marges et espacements par défaut, et mettre box-sizing: border-box."], ["body (élément)", "Police Arial, sans-serif ; texte de couleur black."], ["header, footer (groupement)", "Fond blue, texte white, espacement intérieur de 15px."], [".logo (classe)", "Texte yellow, en gras, sans soulignement."], ["nav ul et nav li (descendant)", "Supprimer les puces (list-style: none) ; afficher les liens sur une ligne avec display: inline-block et une marge droite de 15px."], ["nav a (descendant)", "Liens du menu en white."], ["nav a:hover (pseudo-classe)", "Fond orange au survol d’un lien du menu."], ["section > article (enfant direct)", "Bordure noire de 1px, espacement intérieur de 10px, marge basse de 10px."], ["article h2 + p (frère adjacent)", "Le paragraphe qui suit directement le titre h2 est en italique."], ["#intro (id)", "Fond yellow pour le premier paragraphe uniquement."], [".info (classe)", "Les mots clés en red et en gras."], ["aside li:nth-child(odd) (pseudo-classe)", "Fond yellow une ligne sur deux dans la liste de l’aside."], ["aside li:last-child (pseudo-classe)", "Dernier élément de la liste en gras."], ["a[href^=\"https\"] et a[href$=\".pdf\"] (attributs)", "Liens externes en green ; liens vers un PDF en red."], ["input:focus, :required, :disabled (pseudo-classes)", "Au focus : bordure blue de 2px sans outline ; champ obligatoire : trait rouge à gauche ; champ désactivé : fond gray."], ["label.required::after et footer p::first-letter (pseudo-éléments)", "Ajouter une étoile rouge « * » après le label ; première lettre du pied de page agrandie (1.5em) et en gras."]]},{"t": "Correction du TP", "r": "Une solution possible : compare avec ton CSS. Plusieurs écritures sont correctes tant que le résultat est le même.", "u": "Survole le menu, clique dans le champ Email et observe : les sélecteurs :hover, :focus et :nth-child agissent en direct. Le lien PDF et le lien https sont repérés grâce aux sélecteurs d’attributs.", "c": "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Mon Site Web<\/title>\n  <style>\n    * { margin: 0; padding: 0; box-sizing: border-box; }\n    body { font-family: Arial, sans-serif; color: black; }\n    header, footer { background: blue; color: white; padding: 15px; }\n    .logo { color: yellow; font-weight: bold; text-decoration: none; }\n    nav ul { list-style: none; }\n    nav li { display: inline-block; margin-right: 15px; }\n    nav a { color: white; }\n    nav a:hover { background: orange; }\n    main, aside { padding: 15px; }\n    section > article { border: 1px solid black; padding: 10px; margin-bottom: 10px; }\n    article h2 + p { font-style: italic; }\n    #intro { background: yellow; }\n    .info { color: red; font-weight: bold; }\n    aside ul { padding-left: 20px; }\n    aside li:nth-child(odd) { background: yellow; }\n    aside li:last-child { font-weight: bold; }\n    a[href^=\"https\"] { color: green; }\n    a[href$=\".pdf\"] { color: red; }\n    input:focus { outline: none; border: 2px solid blue; }\n    input:required { border-left: 3px solid red; }\n    input:disabled { background: gray; }\n    label.required::after { content: \" *\"; color: red; }\n    footer p::first-letter { font-size: 1.5em; font-weight: bold; }\n  <\/style>\n<\/head>\n<body>\n  <header>\n    <a href=\"index.html\" class=\"logo\">MonSite<\/a>\n    <nav>\n      <ul>\n        <li><a href=\"index.html\">Accueil<\/a><\/li>\n        <li><a href=\"inscription.html\">Inscription<\/a><\/li>\n        <li><a href=\"a_propos.html\">À propos<\/a><\/li>\n        <li><a href=\"contact.html\">Contact<\/a><\/li>\n      <\/ul>\n    <\/nav>\n  <\/header>\n\n  <main>\n    <section>\n      <article>\n        <h2>Article 1 : Introduction au Web<\/h2>\n        <p id=\"intro\">Le web est un espace d'information relié par des liens hypertextes.<\/p>\n        <p>Le mot <span class=\"info\">HTML<\/span> signifie HyperText Markup Language.<\/p>\n      <\/article>\n      <article>\n        <h2>Article 2 : Structure d'une page<\/h2>\n        <p>Une page web est structurée grâce à des balises comme <span class=\"info\">header<\/span>, <span class=\"info\">main<\/span> et <span class=\"info\">footer<\/span>.<\/p>\n      <\/article>\n      <article>\n        <h2>Article 3 : Mise en forme<\/h2>\n        <p>Le <span class=\"info\">CSS<\/span> gère l'apparence visuelle : couleurs, marges, typographie.<\/p>\n      <\/article>\n    <\/section>\n\n    <aside>\n      <h3>Infos utiles<\/h3>\n      <ul>\n        <li><a href=\"formation.html\">Formation HTML/CSS<\/a><\/li>\n        <li><a href=\"https://www.w3.org\">Documentation W3C<\/a><\/li>\n        <li><a href=\"cours.pdf\">Support de cours (PDF)<\/a><\/li>\n        <li>Projet de fin de stage<\/li>\n      <\/ul>\n      <form>\n        <label class=\"required\" for=\"email\">Email<\/label>\n        <input type=\"email\" id=\"email\" required>\n        <input type=\"text\" placeholder=\"Champ réservé\" disabled>\n        <button type=\"submit\">S'abonner<\/button>\n      <\/form>\n    <\/aside>\n  <\/main>\n\n  <footer>\n    <p>© 2026 MonSite — Tous droits réservés.<\/p>\n  <\/footer>\n<\/body>\n<\/html>"});
D.forEach(s=>s.items.forEach(i=>{i.c=i.c.replace(/<style>([\s\S]*?)<\/style>/g,(m,c)=>'<style>\n'+fmtCss(c)+'\n<\/style>')}));
let uid=0;
const hsl=(r,g,b)=>{r/=255;g/=255;b/=255;const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2,s=d?d/(1-Math.abs(2*l-1)):0;let h=0;if(d){h=M===r?((g-b)/d)%6:M===g?(b-r)/d+2:(r-g)/d+4;h=Math.round(h*60);if(h<0)h+=360}return 'hsl('+h+', '+Math.round(s*100)+'%, '+Math.round(l*100)+'%)'};
function liveW(L){
 const w=document.createElement('div'),v={},bar=document.createElement('div'),cbx=document.createElement('div');
 bar.style.cssText='display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;margin:10px 0;padding:10px 12px;border:1px dashed var(--acc);border-radius:8px;font-size:14px';
 L.controls.forEach(c=>{v[c.k]=c.v;const lb=document.createElement('label');lb.style.cssText='display:flex;gap:6px;align-items:center';lb.append(c.label);let e,o;
  if(c.type==='select'){e=document.createElement('select');c.opts.forEach(x=>e.add(new Option(x,x)))}
  else{e=document.createElement('input');e.type=c.type==='check'?'checkbox':c.type;
   if(c.type==='range'){e.min=c.min;e.max=c.max;e.step=c.step||1}
   if(c.type==='text'){e.style.width='190px';if(c.opts){const dl=document.createElement('datalist');dl.id='dl'+(++uid);c.opts.forEach(x=>dl.appendChild(new Option(x)));lb.append(dl);e.setAttribute('list',dl.id)}}}
  if(c.type==='select'||c.type==='text')e.style.font='inherit';
  if(c.type==='check')e.checked=c.v;else e.value=c.v;
  if(c.type==='range'){o=document.createElement('code');o.textContent=c.v+(c.u||'')}
  e.oninput=e.onchange=()=>{v[c.k]=c.type==='check'?e.checked:c.type==='range'?+e.value:e.value;if(o)o.textContent=e.value+(c.u||'');draw()};
  lb.append(e);if(o)lb.append(o);bar.append(lb)});
 const GR='body{margin:0;min-height:100vh;background-image:linear-gradient(to right,#ccc 1px,transparent 1px),linear-gradient(to bottom,#ccc 1px,transparent 1px);background-size:10% 10%}';
 const docStr=o=>(L.grid?'<style>'+GR+'</style>':'')+'<style id="lv">'+(o.css||'')+'</style><div id="lvb">'+o.html+'</div>';
 const fr=res(docStr(L.build(v)));if(L.h){fr.dataset.fx=1;fr.style.height=L.h+'px'}
 function draw(){const o=L.build(v),css=o.css?'<style>\n'+fmtCss(o.css)+'\n</style>\n':'';
  cbx.replaceChildren(cb(o.code!=null?o.code:css+o.html+(o.note?'\n<!\-- '+o.note+' -->':'')));
  try{const d=fr.contentDocument,s=d.getElementById('lv');if(s){s.textContent=o.css||'';d.getElementById('lvb').innerHTML=o.html}else fr.upd(docStr(o))}catch(x){fr.upd(docStr(o))}}
 const rl=document.createElement('div');rl.className='res';rl.textContent='Résultat en direct (change les réglages ci-dessus)';
 draw();w.append(bar,cbx,rl,fr);return w}
function edW(code){const w=document.createElement('div'),t=document.createElement('textarea'),f=res(code);let h;
 t.value=code;t.spellcheck=false;t.rows=code.split('\n').length+1;
 t.style.cssText='display:block;width:100%;background:#0f172a;color:#e2e8f0;border:0;border-radius:8px;padding:14px;font:13.5px/1.55 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;resize:vertical;white-space:pre;overflow:auto';
 t.oninput=()=>{clearTimeout(h);h=setTimeout(()=>f.upd(t.value),150)};
 const b=document.createElement('button');b.textContent='Réinitialiser';b.style.cssText='margin:6px 0;padding:4px 10px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:6px;cursor:pointer';b.onclick=()=>{t.value=code;f.upd(code)};
 const a=document.createElement('div');a.className='res';a.textContent='Code modifiable : tape directement dedans';
 const rl=document.createElement('div');rl.className='res';rl.textContent='Résultat en direct';
 w.append(a,t,b,rl,f);return w}
const PG={"c1":"presentation","c2":"integration","c3":"couleurs","c4":"unites-mesure","c5":"positions","c6":"fonts","c7":"selecteurs-simples","c8":"selecteurs-complexes","c9":"pseudo-classes","c10":"selecteurs","ty":"typographie","bd":"bordures-ombres","mp":"marges-padding","ic":"images-css","bg":"arriere-plans","di":"display-css","pos":"positionnement-css","fl":"float-css","po":"flexbox"};
const SUBPAGES=['bg','di','pos','fl'],THEME_KEY='m104-theme',NAV_KEY='m104-nav-scroll';
function navScroll(){try{return parseInt(sessionStorage.getItem(NAV_KEY)||'0',10)||0}catch(e){return 0}}
function saveNavScroll(n){if(getComputedStyle(n).display==='none')return;try{sessionStorage.setItem(NAV_KEY,String(n.scrollTop))}catch(e){}}
function currentTheme(){const t=document.documentElement.dataset.theme;return (t==='dark'||t==='light')?t:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}
function syncThemeBtn(){const b=document.getElementById('thm');if(!b)return;const dark=currentTheme()==='dark';b.textContent=dark?'☀️ Mode clair':'🌙 Mode sombre';b.title='Basculer entre thème clair et thème sombre';b.onclick=()=>{const t=currentTheme()==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem(THEME_KEY,t)}catch(e){};syncThemeBtn()}}
(function(){try{const t=localStorage.getItem(THEME_KEY);if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch(e){}})();
function itemEl(i){const it=document.createElement('div');it.className='it';it.innerHTML='<h3>'+esc(i.t)+'<\/h3><p><b>À quoi ça sert :<\/b> '+esc(i.r)+'<\/p>'+(i.u?'<p><b>En pratique :<\/b> '+esc(i.u)+'<\/p>':'');
  if(i.L)it.appendChild(liveW(i.L));else if(i.E)it.appendChild(edW(i.E));else if(i.c!=='')it.appendChild(cb(i.c));if(i.w)it.insertAdjacentHTML('beforeend','<div class="note">'+i.w+'<\/div>');if(i.x){it.insertAdjacentHTML('beforeend','<div class="res">Explication ligne par ligne<\/div>');const t=document.createElement('table');t.className='ob';t.innerHTML='<tr><th>'+(i.xh?i.xh[0]:'Ligne')+'<\/th><th>'+(i.xh?i.xh[1]:'Rôle')+'<\/th><\/tr>'+i.x.map(r=>'<tr><td><code>'+esc(r[0])+'<\/code><\/td><td>'+esc(r[1])+'<\/td><\/tr>').join('');it.appendChild(t)}if(i.n===4)it.insertAdjacentHTML('beforeend','<div class="note">Le résultat s’affiche quand tu ouvres ce fichier index.html depuis ton dossier de travail, avec les dossiers images/ et data/ à côté (voir « Où ranger les fichiers ? »). Sur la version en ligne ces fichiers n’existent pas : l’exemple y apparaît vide.<\/div>');if(!i.n||i.n===4){it.insertAdjacentHTML('beforeend','<div class="res">Résultat<\/div>');it.appendChild(i.d?direct(i.c):res(i.c))}if(!i.band)return it;const fr=document.createDocumentFragment(),bd=document.createElement('div');bd.className='band '+(i.bk==='c'?'c':'p');const bh=document.createElement('b');bh.textContent=i.band;bd.append(bh);if(i.bs){const bsp=document.createElement('span');bsp.textContent=i.bs;bd.append(bsp)}fr.append(bd,it);return fr}

function page(id){const s=D.find(x=>x.id===id),app=document.getElementById('app');
 app.innerHTML='<h2 class="s"></h2><p class="lead"></p>';app.querySelector('h2').textContent=s.t;app.querySelector('.lead').textContent=s.l;
 if(s.html)app.insertAdjacentHTML('beforeend',s.html);
 s.items.forEach(i=>app.appendChild(itemEl(i)));
 const pn=document.getElementById('pn');pn.setAttribute('aria-label','Menu du cours');
 const links=D.map(x=>{
  const on=x.id===id,cls=on?'on':'';
  const href=PG[x.id]?PG[x.id]+'.html':'../index.html#'+x.id;
  return '<a'+(cls?' class="'+cls+'"':'')+' href="'+href+'"'+(on?' aria-current="page"':'')+'>'+esc(x.t)+'<\/a>';
 }).join('');
 pn.innerHTML='<a class="pnh" href="../index.html" title="Accueil du cours">M104 · Développer des sites web statiques</a>'+links+'<button type="button" class="thm" id="thm"><\/button>';
 let btn=document.getElementById('pnm');
 if(!btn){btn=document.createElement('button');btn.id='pnm';btn.className='pnm';btn.type='button';btn.setAttribute('aria-controls','pn');btn.setAttribute('aria-expanded','false');pn.parentNode.insertBefore(btn,pn)}
 btn.textContent='☰ Menu du cours';btn.onclick=()=>{const open=pn.classList.toggle('open');btn.setAttribute('aria-expanded',open);btn.textContent=open?'✕ Fermer le menu':'☰ Menu du cours';if(open)pn.scrollTop=navScroll()};
 pn.classList.remove('open');pn.scrollTop=navScroll();syncThemeBtn();
 if(!pn.dataset.scrollSaved){pn.dataset.scrollSaved='1';pn.addEventListener('scroll',()=>saveNavScroll(pn),{passive:true});addEventListener('pagehide',()=>saveNavScroll(pn))}
}
syncThemeBtn();
