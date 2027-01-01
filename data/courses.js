/* =========================================================
   Fiches de cours visuelles — Intro aux probabilités (2026-2027)
   Conventions exactes de Gabriel Rivière (CM + révision du 08/12)
   ========================================================= */

window.COURSES_DATA = [
  /* ===================== CHAPITRE 1A ===================== */
  {
    id: 'chap1a',
    shortTitle: 'Ch. 1A · Univers',
    title: 'Chapitre 1A — Univers, événements & opérations ensemblistes',
    subtitle: 'Poser le bon univers Ω et traduire sans erreur une phrase en français en langage mathématique.',
    priority: 'S',
    priorityLabel: 'Priorité S · Indispensable',
    mode: 'Présentiel',
    duration: '35 min',
    relatedExoFilter: 'univers',
    html: String.raw`
<h3>1. L’univers $\Omega$ et les événements</h3>

<div class="callout def">
  <div class="callout-title">📘 Définition</div>
  <p>L’<strong>univers</strong> $\Omega$ d’une expérience aléatoire est l’ensemble de <strong>toutes les issues possibles</strong>. Un élément $\omega \in \Omega$ est une <em>issue élémentaire</em>. Un <strong>événement</strong> $A$ est un <em>sous-ensemble</em> de $\Omega$ ($A \subset \Omega$), c’est-à-dire un élément de $\mathcal{P}(\Omega)$ (l’ensemble des parties de $\Omega$).</p>
</div>

<p>En examen, il y a <strong>3 grands types d’univers</strong> à savoir écrire instantanément :</p>
<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Situation</th>
        <th>Ordre important ?</th>
        <th>Univers $\Omega$</th>
        <th>Cardinal $|\Omega|$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$N$ lancers de pièce successifs</td>
        <td>Oui ($N$-uplet)</td>
        <td>$\{P, F\}^N = \{(x_1, \dots, x_N)\}$</td>
        <td>$2^N$</td>
      </tr>
      <tr>
        <td>$N$ lancers de dé à 6 faces</td>
        <td>Oui ($N$-uplet)</td>
        <td>$\{1, 2, 3, 4, 5, 6\}^N$</td>
        <td>$6^N$</td>
      </tr>
      <tr>
        <td>Tirage <strong>simultané</strong> de $k$ objets parmi $n$</td>
        <td><strong>Non</strong> (partie)</td>
        <td>$\mathcal{P}_k(\{1, \dots, n\})$</td>
        <td>$\binom{n}{k}$</td>
      </tr>
      <tr>
        <td>Lancer un dé jusqu’au 1<sup>er</sup> « 6 »</td>
        <td>Infini dénombrable</td>
        <td>$\mathbb{N}^* = \{1, 2, 3, \dots\}$</td>
        <td>Infini</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="callout trap">
  <div class="callout-title">⚠️ Piège classique : tirage sans remise avec boules de couleurs</div>
  <p>Si une urne contient <strong>5 boules rouges et 10 boules noires</strong> et qu’on tire <strong>7 boules à la suite</strong> sans remise, l’univers n’est <strong>PAS</strong> $\{N, R\}^7$ (car tirer 7 rouges est impossible !). On écrit soit $\{ (x_1,\dots,x_7) \in \{N,R\}^7 : \text{au plus } 5 \text{ coord. valent } R \}$, soit mieux : numéroter les 15 boules $E=\{B_1,\dots,B_{15}\}$ (et pour un tirage simultané, $\Omega = \mathcal{P}_7(E)$).</p>
</div>

<h3>2. Visualiser les opérations ensemblistes</h3>

<div class="figure-box">
  <svg viewBox="0 0 760 170" width="760" height="170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrammes de Venn : union, intersection, complémentaire, inclusion et incompatibilité">
    <style>
      .v-box { fill: #f8fafc; stroke: #94a3b8; stroke-width: 1.5; rx: 10; }
      .v-circ { fill: none; stroke: #475569; stroke-width: 2; }
      .v-fill { fill: #6366f1; fill-opacity: 0.48; }
      .v-lbl { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12px; font-weight: 700; fill: #0f172a; text-anchor: middle; }
      .v-sub { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 10.5px; fill: #475569; text-anchor: middle; }
      .v-tag { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px; font-weight: 700; fill: #1e293b; text-anchor: middle; }
    </style>

    <!-- 1. Union -->
    <rect x="8" y="8" width="174" height="122" class="v-box"/>
    <circle cx="72" cy="69" r="36" class="v-fill"/>
    <circle cx="118" cy="69" r="36" class="v-fill"/>
    <circle cx="72" cy="69" r="36" class="v-circ"/>
    <circle cx="118" cy="69" r="36" class="v-circ"/>
    <text x="58" y="73" class="v-tag">A</text>
    <text x="132" y="73" class="v-tag">B</text>
    <text x="95" y="149" class="v-lbl">A ∪ B (Union)</text>
    <text x="95" y="164" class="v-sub">« A ou B » (au moins un)</text>

    <!-- 2. Intersection -->
    <g transform="translate(198,0)">
      <rect x="8" y="8" width="174" height="122" class="v-box"/>
      <clipPath id="clipA1"><circle cx="72" cy="69" r="36"/></clipPath>
      <circle cx="118" cy="69" r="36" class="v-fill" clip-path="url(#clipA1)"/>
      <circle cx="72" cy="69" r="36" class="v-circ"/>
      <circle cx="118" cy="69" r="36" class="v-circ"/>
      <text x="58" y="73" class="v-tag">A</text>
      <text x="132" y="73" class="v-tag">B</text>
      <text x="95" y="149" class="v-lbl">A ∩ B (Intersection)</text>
      <text x="95" y="164" class="v-sub">« A et B » simultanément</text>
    </g>

    <!-- 3. Complémentaire -->
    <g transform="translate(396,0)">
      <rect x="8" y="8" width="174" height="122" fill="#6366f1" fill-opacity="0.32" stroke="#94a3b8" stroke-width="1.5" rx="10"/>
      <circle cx="95" cy="69" r="36" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
      <text x="95" y="73" class="v-tag">A</text>
      <text x="30" y="29" class="v-tag" style="fill:#3730a3;">Ω</text>
      <text x="95" y="149" class="v-lbl"><tspan text-decoration="overline">A</tspan> (Complémentaire)</text>
      <text x="95" y="164" class="v-sub">« A ne se produit pas »</text>
    </g>

    <!-- 4. Disjoints -->
    <g transform="translate(594,0)">
      <rect x="8" y="8" width="158" height="122" class="v-box"/>
      <circle cx="54" cy="69" r="32" fill="#f43f5e" fill-opacity="0.28" stroke="#e11d48" stroke-width="2"/>
      <circle cx="122" cy="69" r="32" fill="#10b981" fill-opacity="0.28" stroke="#059669" stroke-width="2"/>
      <text x="54" y="73" class="v-tag">A</text>
      <text x="122" y="73" class="v-tag">B</text>
      <text x="87" y="149" class="v-lbl">A ∩ B = ∅</text>
      <text x="87" y="164" class="v-sub">Disjoints / incompatibles</text>
    </g>
  </svg>
  <div class="figure-caption">Figure 1 — Les 4 configurations fondamentales dans l’univers $\Omega$. On note aussi $A \subset B$ lorsque « $A$ implique $B$ ».</div>
</div>

<h3>3. Dictionnaire Français $\leftrightarrow$ Ensembles (pour 3 événements $A_1, A_2, A_3$)</h3>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Phrase dans l’énoncé</th>
        <th>Écriture ensembliste</th>
        <th>Astuce</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>« $A_1$ seul se produit »</td>
        <td>$A_1 \cap \overline{A_2} \cap \overline{A_3}$</td>
        <td>Ne pas oublier les $\overline{A_i}$ !</td>
      </tr>
      <tr>
        <td>« Les trois se produisent »</td>
        <td>$A_1 \cap A_2 \cap A_3$</td>
        <td>ET = intersection $\cap$</td>
      </tr>
      <tr>
        <td>« L’un au moins se produit »</td>
        <td>$A_1 \cup A_2 \cup A_3$</td>
        <td>OU = union $\cup$</td>
      </tr>
      <tr>
        <td>« Aucun ne se produit »</td>
        <td>$\overline{A_1} \cap \overline{A_2} \cap \overline{A_3} = \overline{A_1 \cup A_2 \cup A_3}$</td>
        <td>Loi de De Morgan !</td>
      </tr>
      <tr>
        <td>« Au moins deux se produisent »</td>
        <td>$(A_1 \cap A_2) \cup (A_1 \cap A_3) \cup (A_2 \cap A_3)$</td>
        <td>Réunion des paires</td>
      </tr>
      <tr>
        <td>« Au plus deux se produisent »</td>
        <td>$\overline{A_1 \cap A_2 \cap A_3} = \overline{A_1} \cup \overline{A_2} \cup \overline{A_3}$</td>
        <td>Contraire de « les 3 »</td>
      </tr>
      <tr>
        <td>« Exactement deux se produisent »</td>
        <td>$(A_1 \cap A_2 \cap \overline{A_3}) \cup (A_1 \cap \overline{A_2} \cap A_3) \cup (\overline{A_1} \cap A_2 \cap A_3)$</td>
        <td>3 cas disjoints</td>
      </tr>
      <tr>
        <td>« Un au plus se produit »</td>
        <td>$(\overline{A_1} \cap \overline{A_2}) \cup (\overline{A_1} \cap \overline{A_3}) \cup (\overline{A_2} \cap \overline{A_3})$</td>
        <td>Contraire d’« au moins 2 »</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="callout formula">
  <div class="callout-title">🔑 Lois de De Morgan (toujours utiles)</div>
  <p>$$\overline{A \cup B} = \overline{A} \cap \overline{B} \qquad \text{et} \qquad \overline{A \cap B} = \overline{A} \cup \overline{B}$$</p>
  <p>En français : « le contraire de <em>au moins un</em> est <em>aucun</em> » ; « le contraire de <em>tous</em> est <em>au moins un ne l’est pas</em> ».</p>
</div>

<div class="callout method">
  <div class="callout-title">✅ Méthode pas à pas pour décrire un événement complexe</div>
  <ol>
    <li>Définir explicitement $\Omega$ (uplet si ordre, ensemble $\mathcal{P}_k$ si simultané).</li>
    <li>Vérifier le nombre de parties : si $|\Omega| = n$, alors $|\mathcal{P}(\Omega)| = 2^n$ (ne jamais oublier $\emptyset$ et $\Omega$ !).</li>
    <li>Pour une phrase contenant « <strong>au plus</strong> » ou « <strong>au moins</strong> », toujours se demander si le <strong>complémentaire</strong> est plus court à écrire.</li>
    <li>Si la phrase dit « <strong>exactement $k$</strong> », décomposer en cas <strong>incompatibles</strong> (disjoints) en fixant explicitement lesquels réussissent ($A_i$) et lesquels échouent ($\overline{A_j}$).</li>
  </ol>
</div>
`
  },

  /* ===================== CHAPITRE 1B ===================== */
  {
    id: 'chap1b',
    shortTitle: 'Ch. 1B · Dénombrement',
    title: 'Chapitre 1B — Dénombrement & formules du binôme',
    subtitle: 'La boîte à outils ultra-rentable (2 exercices sur 4 concernent le Chapitre 1 à l’examen !).',
    priority: 'S',
    priorityLabel: 'Priorité S · Poids maximal',
    mode: 'Présentiel',
    duration: '50 min',
    relatedExoFilter: 'denombrement',
    html: String.raw`
<h3>1. L’arbre de décision du dénombrement</h3>
<p>Devant n’importe quel exercice de comptage, pose-toi <strong>2 questions dans l’ordre</strong> avant d’écrire une formule :</p>

<div class="figure-box">
  <svg viewBox="0 0 760 270" width="760" height="270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arbre de décision du dénombrement">
    <style>
      .nd-q { fill: #eef2ff; stroke: #4338ca; stroke-width: 2; }
      .nd-r1 { fill: #ecfdf5; stroke: #059669; stroke-width: 2; }
      .nd-r2 { fill: #fffbeb; stroke: #d97706; stroke-width: 2; }
      .nd-r3 { fill: #fff1f2; stroke: #e11d48; stroke-width: 2; }
      .t-h { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; font-weight: 800; fill: #0f172a; text-anchor: middle; }
      .t-s { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px; fill: #475569; text-anchor: middle; }
      .t-m { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 700; fill: #0f172a; text-anchor: middle; }
      .t-e { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11.5px; font-weight: 700; fill: #4338ca; }
      .ln { stroke: #64748b; stroke-width: 2; fill: none; }
    </style>

    <!-- Root -->
    <rect x="260" y="10" width="240" height="48" rx="12" class="nd-q"/>
    <text x="380" y="31" class="t-h">1. L’ORDRE compte-t-il ?</text>
    <text x="380" y="48" class="t-s">(ex : (1,2) ≠ (2,1) ?)</text>

    <!-- Branches from root -->
    <path d="M 320 58 L 210 96" class="ln"/>
    <path d="M 440 58 L 610 156" class="ln"/>
    <text x="115" y="76" class="t-e">OUI (liste ordonnée)</text>
    <text x="536" y="102" class="t-e" style="fill:#e11d48;">NON (simultané / partie)</text>

    <!-- Q2 -->
    <rect x="90" y="96" width="240" height="48" rx="12" class="nd-q"/>
    <text x="210" y="117" class="t-h">2. Répétitions autorisées ?</text>
    <text x="210" y="134" class="t-s">(tirage avec remise ?)</text>

    <!-- Branches from Q2 -->
    <path d="M 160 144 L 118 184" class="ln"/>
    <path d="M 260 144 L 350 184" class="ln"/>
    <text x="98" y="166" class="t-e" style="fill:#059669;">OUI</text>
    <text x="316" y="166" class="t-e" style="fill:#d97706;">NON</text>

    <!-- Leaf 1: n^k -->
    <rect x="16" y="184" width="204" height="74" rx="12" class="nd-r1"/>
    <text x="118" y="206" class="t-h" style="fill:#047857;">Produit cartésien</text>
    <text x="118" y="228" class="t-m">nᵏ</text>
    <text x="118" y="246" class="t-s">Ex : mot de 4 lettres → 26⁴</text>

    <!-- Leaf 2: Arrangement -->
    <rect x="242" y="184" width="222" height="74" rx="12" class="nd-r2"/>
    <text x="353" y="206" class="t-h" style="fill:#b45309;">Arrangement (k ≤ n)</text>
    <text x="353" y="228" class="t-m">Aₙᵏ = n! / (n−k)!</text>
    <text x="353" y="246" class="t-s">Si k = n : permutation → n!</text>

    <!-- Leaf 3: Combinaison -->
    <rect x="492" y="156" width="252" height="102" rx="12" class="nd-r3"/>
    <text x="618" y="180" class="t-h" style="fill:#be123c;">Combinaison (sans répétition)</text>
    <text x="618" y="204" class="t-m">C(n,k) = n! / (k!(n−k)!)</text>
    <text x="618" y="226" class="t-s">Sous-ensemble de k éléments parmi n</text>
    <text x="618" y="244" class="t-s">Ex : main de 5 cartes → C(32, 5)</text>
  </svg>
  <div class="figure-caption">Figure 2 — Arbre de décision : choisir entre $n^k$, $A_n^k$, $n!$ et $\binom{n}{k}$ en 5 secondes.</div>
</div>

<h3>2. Les formules exactes (questions de cours #1 et #2)</h3>

<div class="callout formula">
  <div class="callout-title">🔑 À savoir restituer sans hésitation</div>
  <p>Pour tous entiers $0 \le k \le n$ :</p>
  <p>$$A_n^k = \frac{n!}{(n-k)!} = n(n-1)\cdots(n-k+1) \qquad \text{et} \qquad \binom{n}{k} = \frac{n!}{k!(n-k)!} = \frac{A_n^k}{k!}$$</p>
  <p>Conventions indispensables : $0! = 1$, $\binom{n}{0} = \binom{n}{n} = 1$, $\binom{n}{1} = n$, $A_n^0 = 1$, $A_n^n = n!$.</p>
</div>

<p><strong>Propriétés utiles du coefficient binomial et formule du binôme :</strong></p>
<ul>
  <li>Symétrie : $\binom{n}{k} = \binom{n}{n-k}$ (très pratique pour calculer $\binom{10}{8} = \binom{10}{2} = 45$).</li>
  <li>Relation de Pascal : $\binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1}$.</li>
  <li>Somme d’une ligne : $\sum_{k=0}^n \binom{n}{k} = 2^n$ (nombre total de sous-ensembles d’un ensemble à $n$ éléments).</li>
  <li>Binôme de Newton : $(a+b)^n = \sum_{k=0}^n \binom{n}{k} a^k b^{n-k}$.</li>
</ul>

<h3>3. Les 4 méthodologies qui tombent en TD et en partiel</h3>

<div class="callout method">
  <div class="callout-title">✅ Méthode 1 — Remplir case par case en commençant par la contrainte</div>
  <p><strong>Cas type (TD1 Exo 7) :</strong> Combien de nombres de 3 chiffres <em>distincts</em> pairs peut-on former avec $\{2, 3, 5, 6, 7, 9\}$ ?</p>
  <ol>
    <li><strong>Contrainte d’abord</strong> : le chiffre des unités doit être pair ($\{2, 6\}$) → <strong>2 choix</strong>.</li>
    <li>Dizaine : n’importe quel chiffre restant → <strong>5 choix</strong>.</li>
    <li>Centaine : n’importe quel chiffre restant → <strong>4 choix</strong>.</li>
    <li>Total : $2 \times 5 \times 4 = \mathbf{40}$ nombres.</li>
  </ol>
</div>

<div class="callout method">
  <div class="callout-title">✅ Méthode 2 — Le « super-bloc » (objets qui doivent rester groupés)</div>
  <p><strong>Cas type (TD1 Exo 10) :</strong> 13 livres distincts (4 maths, 6 physique, 3 info). Rangements en regroupant les 4 maths ?</p>
  <ol>
    <li>Soude les 4 livres de maths en <strong>1 seul gros bloc</strong>. Il reste $1 + 6 + 3 = 10$ objets à ordonner → $10!$ façons.</li>
    <li>À l’intérieur du bloc maths, on peut permuter les 4 livres → $4!$ façons.</li>
    <li>Total : $10! \times 4!$. (Si on regroupe <em>chaque</em> matière : $3! \times 4! \times 6! \times 3!$.)</li>
  </ol>
</div>

<div class="callout method">
  <div class="callout-title">✅ Méthode 3 — Placer des lettres identiques (anagrammes)</div>
  <p><strong>Cas type (TD1 Exo 11) :</strong> Combien de mots de 6 lettres avec exactement 3 <code>D</code> et 3 <code>H</code> ?</p>
  <p>Il suffit de <strong>choisir les 3 emplacements</strong> des <code>D</code> parmi les 6 positions (les <code>H</code> prennent automatiquement les 3 places restantes) : $\binom{6}{3} = \frac{6 \times 5 \times 4}{3 \times 2 \times 1} = \mathbf{20}$.</p>
</div>

<div class="callout method">
  <div class="callout-title">✅ Méthode 4 — Tirage simultané dans plusieurs catégories</div>
  <p>On multiplie les combinaisons de chaque catégorie : pour tirer <strong>simultanément</strong> 3 boules blanches parmi 8 et 2 noires parmi 6 :</p>
  <p>$$\binom{8}{3} \times \binom{6}{2} = 56 \times 15 = \mathbf{840} \text{ tirages possibles.}$$</p>
</div>
`
  },

  /* ===================== CHAPITRE 2 ===================== */
  {
    id: 'chap2',
    shortTitle: 'Ch. 2 · Probas finies',
    title: 'Chapitre 2 — Expériences aléatoires & probabilités finies',
    subtitle: 'Axiomes, formule de Poincaré, passage au complémentaire et tirages équiprobables.',
    priority: 'S',
    priorityLabel: 'Priorité S · Fondamental',
    mode: 'Distanciel',
    duration: '35 min',
    relatedExoFilter: 'probas',
    html: String.raw`
<h3>1. Qu’est-ce qu’un espace probabilisé $(\Omega, \mathcal{T}, \mathbb{P})$ ?</h3>
<p>Une expérience aléatoire est modélisée par <strong>3 objets</strong> :</p>
<ul>
  <li>un <strong>univers</strong> $\Omega$ (les issues possibles),</li>
  <li>une <strong>tribu</strong> $\mathcal{T}$ d’événements (dans le cas fini, on prend simplement $\mathcal{T} = \mathcal{P}(\Omega)$),</li>
  <li>une <strong>mesure de probabilité</strong> $\mathbb{P} : \mathcal{T} \to [0, 1]$ qui vérifie :
    <ol>
      <li>$\mathbb{P}(\Omega) = 1$,</li>
      <li>Pour toute famille $(A_n)_{n \ge 1}$ d’événements <strong>deux à deux disjoints</strong> ($i \ne j \Rightarrow A_i \cap A_j = \emptyset$), $\mathbb{P}\!\left(\bigcup_{n \ge 1} A_n\right) = \sum_{n=1}^{+\infty} \mathbb{P}(A_n)$.</li>
    </ol>
  </li>
</ul>

<div class="callout def">
  <div class="callout-title">📘 Cas particulier clé : probabilité uniforme (équiprobabilité)</div>
  <p>Si $\Omega$ est fini et que toutes les issues ont la même chance de sortir (pièce/dé équilibré, cartes bien battues, boules indiscernables), alors :</p>
  <p>$$\forall A \subset \Omega, \qquad \mathbb{P}(A) = \frac{|A|}{|\Omega|} = \frac{\text{nombre de cas favorables}}{\text{nombre de cas possibles}}$$</p>
</div>

<h3>2. Les 5 formules vitales du Chapitre 2 (Q3, Q4, Q5, Q7 du programme)</h3>

<div class="callout formula">
  <div class="callout-title">🔑 À savoir démontrer et appliquer sans erreur</div>
  <ul>
    <li>$\mathbb{P}(\emptyset) = 0$</li>
    <li><strong>Complémentaire (Q4) :</strong> $\mathbb{P}(A) = 1 - \mathbb{P}(\overline{A})$</li>
    <li><strong>Croissance (Q5) :</strong> si $A \subset B$ (i.e. $A$ implique $B$), alors $\mathbb{P}(A) \le \mathbb{P}(B)$</li>
    <li><strong>Propriété de Poincaré (Q3) :</strong> $\mathbb{P}(A \cup B) = \mathbb{P}(A) + \mathbb{P}(B) - \mathbb{P}(A \cap B)$</li>
    <li><strong>Partition / décomposition (Q7) :</strong> $\mathbb{P}(A) = \mathbb{P}(A \cap \overline{B}) + \mathbb{P}(A \cap B)$</li>
  </ul>
  <p style="margin-top:0.45rem;"><em>Bonus (3 événements, TD1 Exo 14) :</em> $\mathbb{P}(A \cup B \cup C) = \mathbb{P}(A) + \mathbb{P}(B) + \mathbb{P}(C) - \mathbb{P}(A\cap B) - \mathbb{P}(A\cap C) - \mathbb{P}(B\cap C) + \mathbb{P}(A\cap B\cap C)$.</p>
</div>

<div class="figure-box">
  <svg viewBox="0 0 680 180" width="680" height="180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Décomposition de A et chevauchement de Poincaré">
    <style>
      .p-box { fill: #f8fafc; stroke: #94a3b8; stroke-width: 1.5; rx: 12; }
      .p-t { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12px; font-weight: 800; fill: #0f172a; text-anchor: middle; }
      .p-s { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 10.5px; fill: #334155; text-anchor: middle; }
    </style>

    <!-- Left: Decomposition A = (A∩\overline{B}) ⊔ (A∩B) -->
    <rect x="10" y="10" width="315" height="135" class="p-box"/>
    <circle cx="132" cy="78" r="46" fill="#0284c7" fill-opacity="0.30" stroke="#0284c7" stroke-width="2"/>
    <clipPath id="cpB"><circle cx="132" cy="78" r="46"/></clipPath>
    <circle cx="198" cy="78" r="46" fill="#4338ca" fill-opacity="0.45" clip-path="url(#cpB)"/>
    <circle cx="198" cy="78" r="46" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="5,4"/>
    <text x="112" y="82" class="p-t" style="fill:#0369a1;">A∩<tspan text-decoration="overline">B</tspan></text>
    <text x="165" y="82" class="p-t" style="fill:#1e1b4b;">A∩B</text>
    <text x="224" y="82" class="p-s">B</text>
    <text x="167" y="166" class="p-t">ℙ(A) = ℙ(A ∩ <tspan text-decoration="overline">B</tspan>) + ℙ(A ∩ B)</text>

    <!-- Right: Poincaré -->
    <g transform="translate(355,0)">
      <rect x="10" y="10" width="305" height="135" class="p-box"/>
      <circle cx="128" cy="78" r="46" fill="#10b981" fill-opacity="0.28" stroke="#059669" stroke-width="2"/>
      <circle cx="192" cy="78" r="46" fill="#f59e0b" fill-opacity="0.28" stroke="#d97706" stroke-width="2"/>
      <text x="104" y="82" class="p-t" style="fill:#047857;">+ℙ(A)</text>
      <text x="216" y="82" class="p-t" style="fill:#b45309;">+ℙ(B)</text>
      <text x="160" y="75" class="p-s" style="font-weight:800; fill:#be123c;">compté 2×</text>
      <text x="160" y="90" class="p-s" style="font-weight:800; fill:#be123c;">−ℙ(A∩B)</text>
      <text x="162" y="166" class="p-t">ℙ(A ∪ B) = ℙ(A) + ℙ(B) − ℙ(A ∩ B)</text>
    </g>
  </svg>
  <div class="figure-caption">Figure 3 — Pourquoi on soustrait $\mathbb{P}(A \cap B)$ dans Poincaré, et comment découper $A$ en deux morceaux disjoints.</div>
</div>

<h3>3. Les 3 réflexes qui sauvent des points en exercice</h3>

<div class="callout method">
  <div class="callout-title">✅ Réflexe 1 — « Au moins un » $\longrightarrow$ passer au complémentaire !</div>
  <p>Calculer directement « au moins un cœur » ou « au moins deux personnes ont le même anniversaire » oblige à additionner plein de cas. Passe par :</p>
  <p>$$\mathbb{P}(\text{au moins un}) = 1 - \mathbb{P}(\text{aucun})$$</p>
  <p><em>Exemple du cours (anniversaires parmi $N$ étudiants) :</em> $\mathbb{P}(A) = 1 - \mathbb{P}(\overline{A}) = 1 - \frac{A_{365}^N}{365^N} = 1 - \frac{365!}{365^N(365-N)!}$.</p>
</div>

<div class="callout method">
  <div class="callout-title">✅ Réflexe 2 — Double critère qui se chevauche $\longrightarrow$ partitionner !</div>
  <p>Dans <em>« tirer 1 as et 2 carreaux parmi 5 cartes »</em> (TD1 Exo 16 Q6), l’<strong>as de carreau</strong> appartient aux deux familles ! On sépare donc en 2 cas <strong>disjoints</strong> : « la main contient l’as de carreau » ($+1$ autre carreau et $3$ cartes hors as/carreau) OU « elle ne le contient pas » ($1$ as non-carreau, $2$ carreaux non-as, $2$ autres).</p>
</div>

<div class="callout trap">
  <div class="callout-title">⚠️ Piège classique : tirage SANS remise vs AVEC remise</div>
  <p>Pour 8 blanches et 6 noires (14 boules), tirer <strong>3 blanches et 2 noires</strong> (dans n’importe quel ordre) :</p>
  <ul>
    <li><strong>Simultané (sans remise) :</strong> $\dfrac{\binom{8}{3}\binom{6}{2}}{\binom{14}{5}}$ (quotient de combinaisons).</li>
    <li><strong>Successif avec remise :</strong> $\binom{5}{3}\left(\dfrac{8}{14}\right)^3\left(\dfrac{6}{14}\right)^2$ (loi binomiale ! Ne pas oublier le $\binom{5}{3}$ pour l’ordre !).</li>
  </ul>
</div>
`
  },

  /* ===================== CHAPITRE 3 ===================== */
  {
    id: 'chap3',
    shortTitle: 'Ch. 3 · Cond. & Indép.',
    title: 'Chapitre 3 — Probabilités conditionnelles, Bayes & indépendance',
    subtitle: 'Arbres pondérés, inversion des conditionnements et pièges classiques sur l’indépendance.',
    priority: 'S',
    priorityLabel: 'Priorité S · Très fréquent',
    mode: 'Distanciel',
    duration: '45 min',
    relatedExoFilter: 'cond',
    html: String.raw`
<h3>1. Probabilité conditionnelle & conditionnements successifs</h3>

<div class="callout formula">
  <div class="callout-title">🔑 Définition (Q6 du programme)</div>
  <p>Soit $B$ un événement tel que $\mathbb{P}(B) > 0$. La probabilité de $A$ <strong>sachant $B$</strong> est :</p>
  <p>$$\mathbb{P}(A \mid B) = \frac{\mathbb{P}(A \cap B)}{\mathbb{P}(B)} \qquad \Longleftrightarrow \qquad \mathbb{P}(A \cap B) = \mathbb{P}(A \mid B)\,\mathbb{P}(B)$$</p>
  <p><strong>Propriété fondamentale :</strong> $A \mapsto \mathbb{P}(A \mid B)$ est une <em>vraie probabilité</em> ! Donc à $B$ fixé, toutes les formules du Ch. 2 restent vraies : $\mathbb{P}(\overline{A} \mid B) = 1 - \mathbb{P}(A \mid B)$, Poincaré conditionné, etc.</p>
</div>

<p><strong>Formule des probabilités totales (cas général) :</strong> si $(F_1, \dots, F_n)$ forment une partition de $\Omega$ (deux à deux disjoints, union $= \Omega$, $\mathbb{P}(F_i) > 0$), alors :</p>
<p>$$\mathbb{P}(E) = \sum_{i=1}^n \mathbb{P}(E \cap F_i) = \sum_{i=1}^n \mathbb{P}(E \mid F_i)\,\mathbb{P}(F_i)$$</p>
<p><strong>Formule de Bayes (inverser le conditionnement) :</strong></p>
<p>$$\mathbb{P}(F_k \mid E) = \frac{\mathbb{P}(F_k \cap E)}{\mathbb{P}(E)} = \frac{\mathbb{P}(E \mid F_k)\,\mathbb{P}(F_k)}{\sum_{i=1}^n \mathbb{P}(E \mid F_i)\,\mathbb{P}(F_i)}$$</p>

<h3>2. Visualiser un arbre pondéré (exemple du cours : lunettes dans l’amphi)</h3>
<p>Dans un amphi, <strong>40 %</strong> sont des femmes ($F$) et <strong>60 %</strong> des hommes ($H$). Une étudiante sur 3 porte des lunettes ($L$), contre une personne sur 2 chez les hommes. Quelle est la probabilité qu’un porteur de lunettes soit une femme, $\mathbb{P}(F \mid L)$ ?</p>

<div class="figure-box">
  <svg viewBox="0 0 720 230" width="720" height="230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arbre pondéré Bayes exemple du cours">
    <style>
      .br { stroke: #64748b; stroke-width: 2; fill: none; }
      .br-hi { stroke: #4338ca; stroke-width: 2.6; fill: none; }
      .lbl-n { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 13px; font-weight: 800; fill: #0f172a; }
      .lbl-p { font-family: 'JetBrains Mono', monospace; font-size: 11.5px; font-weight: 700; fill: #4338ca; }
      .lbl-res { font-family: 'JetBrains Mono', monospace; font-size: 11.5px; font-weight: 700; fill: #0f172a; }
      .box-hi { fill: #eef2ff; stroke: #4338ca; stroke-width: 1.5; rx: 8; }
      .box-ok { fill: #ecfdf5; stroke: #059669; stroke-width: 1.5; rx: 8; }
      .box-n { fill: #f1f5f9; stroke: #cbd5e1; stroke-width: 1; rx: 8; }
    </style>

    <!-- Root dot -->
    <circle cx="38" cy="115" r="6" fill="#4338ca"/>

    <!-- Level 1 edges -->
    <path d="M 44 112 L 195 62" class="br-hi"/>
    <path d="M 44 118 L 195 168" class="br"/>
    <text x="86" y="72" class="lbl-p">ℙ(F) = 0,4</text>
    <text x="82" y="160" class="lbl-p" style="fill:#475569;">ℙ(H) = 0,6</text>

    <!-- Level 1 nodes -->
    <text x="206" y="66" class="lbl-n">F</text>
    <text x="206" y="172" class="lbl-n">H</text>

    <!-- Level 2 edges -->
    <path d="M 226 56 L 395 34" class="br-hi"/>
    <path d="M 226 68 L 395 88" class="br"/>
    <path d="M 226 162 L 395 142" class="br-hi"/>
    <path d="M 226 174 L 395 196" class="br"/>

    <text x="276" y="34" class="lbl-p">ℙ(L|F) = 1/3</text>
    <text x="274" y="95" class="lbl-p" style="fill:#64748b;">ℙ(<tspan text-decoration="overline">L</tspan>|F) = 2/3</text>
    <text x="276" y="143" class="lbl-p">ℙ(L|H) = 1/2</text>
    <text x="274" y="203" class="lbl-p" style="fill:#64748b;">ℙ(<tspan text-decoration="overline">L</tspan>|H) = 1/2</text>

    <!-- Level 2 nodes -->
    <text x="405" y="38" class="lbl-n" style="fill:#4338ca;">L</text>
    <text x="405" y="92" class="lbl-n" style="fill:#64748b;"><tspan text-decoration="overline">L</tspan></text>
    <text x="405" y="146" class="lbl-n" style="fill:#4338ca;">L</text>
    <text x="405" y="200" class="lbl-n" style="fill:#64748b;"><tspan text-decoration="overline">L</tspan></text>

    <!-- Leaf probabilities -->
    <rect x="435" y="18" width="265" height="30" class="box-hi"/>
    <text x="448" y="38" class="lbl-res">ℙ(F∩L) = 0,4 × 1/3 = 2/15</text>

    <rect x="435" y="72" width="265" height="30" class="box-n"/>
    <text x="448" y="92" class="lbl-res" style="fill:#64748b;">ℙ(F∩<tspan text-decoration="overline">L</tspan>) = 0,4 × 2/3 = 4/15</text>

    <rect x="435" y="126" width="265" height="30" class="box-ok"/>
    <text x="448" y="146" class="lbl-res" style="fill:#047857;">ℙ(H∩L) = 0,6 × 1/2 = 3/10</text>

    <rect x="435" y="180" width="265" height="30" class="box-n"/>
    <text x="448" y="200" class="lbl-res" style="fill:#64748b;">ℙ(H∩<tspan text-decoration="overline">L</tspan>) = 0,6 × 1/2 = 3/10</text>
  </svg>
  <div class="figure-caption">Figure 4 — Règle d’or : on <strong>multiplie</strong> le long d’une branche, et on <strong>additionne</strong> les feuilles menant au même événement $L$.</div>
</div>

<p>On lit immédiatement : $\mathbb{P}(L) = \frac{2}{15} + \frac{3}{10} = \frac{4+9}{30} = \frac{13}{30}$, puis $\mathbb{P}(F \mid L) = \frac{2/15}{13/30} = \mathbf{\frac{4}{13}}$.</p>

<div class="callout method">
  <div class="callout-title">✅ Recette en 4 étapes pour tout exercice de Bayes</div>
  <ol>
    <li><strong>Nommer</strong> clairement les événements de la partition (ex : $M$ malade / $\overline{M}$ sain) et le test/résultat ($T$ positif).</li>
    <li><strong>Traduire</strong> chaque pourcentage en probabilité conditionnelle (ne jamais inverser $\mathbb{P}(T \mid M)$ et $\mathbb{P}(M \mid T)$ !).</li>
    <li>Calculer d’abord $\mathbb{P}(T)$ par la <strong>formule des probabilités totales</strong>.</li>
    <li>Conclure avec $\mathbb{P}(M \mid T) = \dfrac{\mathbb{P}(T \mid M)\mathbb{P}(M)}{\mathbb{P}(T)}$ (penser au résultat contre-intuitif des maladies rares : TD2 Exo 3 !).</li>
  </ol>
</div>

<h3>3. Indépendance d’événements (Q8 du programme)</h3>

<div class="callout formula">
  <div class="callout-title">🔑 Définition</div>
  <p>Deux événements $A$ et $B$ sont <strong>indépendants</strong> si et seulement si :</p>
  <p>$$\mathbb{P}(A \cap B) = \mathbb{P}(A) \times \mathbb{P}(B)$$</p>
  <p>Lorsque $\mathbb{P}(B) > 0$, cela équivaut à $\mathbb{P}(A \mid B) = \mathbb{P}(A)$ (savoir que $B$ s’est réalisé ne change rien à la chance que $A$ se réalise).</p>
</div>

<div class="callout trap">
  <div class="callout-title">⚠️ Les 2 pièges mortels sur l’indépendance</div>
  <ol>
    <li><strong>Incompatibles $\ne$ indépendants !</strong> Si $A$ et $B$ sont incompatibles ($A \cap B = \emptyset$) avec $\mathbb{P}(A) > 0$ et $\mathbb{P}(B) > 0$, alors $\mathbb{P}(A \cap B) = 0 \ne \mathbb{P}(A)\mathbb{P}(B)$. Ils ne sont <strong>JAMAIS</strong> indépendants ! (Savoir que $A$ s’est réalisé garantit que $B$ ne se réalisera pas.)</li>
    <li><strong>Indépendants 2 à 2 $\not\Rightarrow$ mutuellement indépendants !</strong> Pour 3 événements $A_1, A_2, A_3$, il faut vérifier les <strong>4 égalités</strong> : les 3 paires <strong>ET</strong> $\mathbb{P}(A_1 \cap A_2 \cap A_3) = \mathbb{P}(A_1)\mathbb{P}(A_2)\mathbb{P}(A_3)$. Contre-exemple officiel (TD2 Exo 7) : 4 billets <code>112, 121, 211, 222</code>.</li>
  </ol>
</div>
`
  },

  /* ===================== CHAPITRES 4 & 5 ===================== */
  {
    id: 'chap45',
    shortTitle: 'Ch. 4–5 · Lois & Couples',
    title: 'Chapitres 4 & 5 — Variables aléatoires, 5 lois usuelles & couples',
    subtitle: 'Reconnaître immédiatement la bonne loi dans un énoncé et lire un tableau de loi conjointe.',
    priority: 'A',
    priorityLabel: 'Priorité A · Essentiel',
    mode: 'Distanciel',
    duration: '45 min',
    relatedExoFilter: 'va',
    html: String.raw`
<h3>1. Variable aléatoire discrète & loi de probabilité</h3>
<p>Une <strong>variable aléatoire (v.a.)</strong> est une fonction $X : \Omega \to \mathbb{R}$ qui associe un nombre à chaque issue de l’expérience (ex : nombre de « pile » en 3 lancers). Sa <strong>loi</strong> est la donnée des probabilités $\mathbb{P}(X = x_k)$ pour chaque valeur $x_k$ prise par $X$, avec $\sum_k \mathbb{P}(X = x_k) = 1$.</p>

<div class="callout trap">
  <div class="callout-title">⚠️ Attention : même loi $\not\Rightarrow X = Y$ !</div>
  <p>On lance 2 dés équilibrés : $X$ = résultat du dé 1, $Y$ = résultat du dé 2. Ils suivent exactement la même loi uniforme sur $\{1,\dots,6\}$, pourtant $X \ne Y$ (par exemple pour l’issue $(1, 2)$, $X = 1 \ne 2 = Y$).</p>
</div>

<h3>2. Le tableau maître des 5 lois usuelles (Q9 à Q13 du programme)</h3>

<div class="figure-box">
  <svg viewBox="0 0 760 140" width="760" height="140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Profils graphiques des 5 lois usuelles">
    <style>
      .ax { stroke: #94a3b8; stroke-width: 1.4; }
      .bar1 { fill: #4338ca; rx: 3; }
      .bar2 { fill: #0284c7; rx: 3; }
      .bar3 { fill: #059669; rx: 3; }
      .bar4 { fill: #d97706; rx: 3; }
      .bar5 { fill: #e11d48; rx: 3; }
      .gt { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11px; font-weight: 800; fill: #0f172a; text-anchor: middle; }
      .gs { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 9.5px; fill: #64748b; text-anchor: middle; }
    </style>

    <!-- 1. Uniforme -->
    <g transform="translate(10,8)">
      <line x1="10" y1="88" x2="132" y2="88" class="ax"/>
      <rect x="18" y="38" width="14" height="50" class="bar1"/>
      <rect x="38" y="38" width="14" height="50" class="bar1"/>
      <rect x="58" y="38" width="14" height="50" class="bar1"/>
      <rect x="78" y="38" width="14" height="50" class="bar1"/>
      <rect x="98" y="38" width="14" height="50" class="bar1"/>
      <text x="68" y="108" class="gt">Uniforme U({1..n})</text>
      <text x="68" y="122" class="gs">toutes égales (1/n)</text>
    </g>

    <!-- 2. Bernoulli -->
    <g transform="translate(160,8)">
      <line x1="10" y1="88" x2="132" y2="88" class="ax"/>
      <rect x="36" y="54" width="22" height="34" class="bar2"/>
      <rect x="80" y="24" width="22" height="64" class="bar2"/>
      <text x="47" y="49" class="gs">1−p</text>
      <text x="91" y="19" class="gs">p</text>
      <text x="68" y="108" class="gt">Bernoulli B(p)</text>
      <text x="68" y="122" class="gs">0 ou 1 (1 essai)</text>
    </g>

    <!-- 3. Binomiale -->
    <g transform="translate(310,8)">
      <line x1="10" y1="88" x2="132" y2="88" class="ax"/>
      <rect x="16" y="80" width="14" height="8" class="bar3"/>
      <rect x="34" y="58" width="14" height="30" class="bar3"/>
      <rect x="52" y="24" width="14" height="64" class="bar3"/>
      <rect x="70" y="30" width="14" height="58" class="bar3"/>
      <rect x="88" y="64" width="14" height="24" class="bar3"/>
      <rect x="106" y="81" width="14" height="7" class="bar3"/>
      <text x="68" y="108" class="gt">Binomiale B(n,p)</text>
      <text x="68" y="122" class="gs">pic autour de np</text>
    </g>

    <!-- 4. Géométrique -->
    <g transform="translate(460,8)">
      <line x1="10" y1="88" x2="132" y2="88" class="ax"/>
      <rect x="16" y="20" width="14" height="68" class="bar4"/>
      <rect x="34" y="44" width="14" height="44" class="bar4"/>
      <rect x="52" y="60" width="14" height="28" class="bar4"/>
      <rect x="70" y="70" width="14" height="18" class="bar4"/>
      <rect x="88" y="77" width="14" height="11" class="bar4"/>
      <rect x="106" y="81" width="14" height="7" class="bar4"/>
      <text x="68" y="108" class="gt">Géométrique G(p)</text>
      <text x="68" y="122" class="gs">k ∈ ℕ* (décroît)</text>
    </g>

    <!-- 5. Poisson -->
    <g transform="translate(610,8)">
      <line x1="10" y1="88" x2="132" y2="88" class="ax"/>
      <rect x="16" y="70" width="14" height="18" class="bar5"/>
      <rect x="34" y="36" width="14" height="52" class="bar5"/>
      <rect x="52" y="24" width="14" height="64" class="bar5"/>
      <rect x="70" y="42" width="14" height="46" class="bar5"/>
      <rect x="88" y="66" width="14" height="22" class="bar5"/>
      <rect x="106" y="80" width="14" height="8" class="bar5"/>
      <text x="68" y="108" class="gt">Poisson P(λ)</text>
      <text x="68" y="122" class="gs">k ∈ ℕ (pic ≈ λ)</text>
    </g>
  </svg>
  <div class="figure-caption">Figure 5 — Forme visuelle des 5 lois usuelles au programme de janvier 2027.</div>
</div>

<div class="table-wrap">
  <table class="data-table">
    <thead>
      <tr>
        <th>Loi &amp; paramètres</th>
        <th>Valeurs prises</th>
        <th>Formule $\mathbb{P}(X = k)$</th>
        <th>$\mathbb{E}(X)$</th>
        <th>Quand la reconnaître ?</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Uniforme</strong><br/>$\mathcal{U}(\{1,\dots,n\})$</td>
        <td>$k \in \{1,\dots,n\}$</td>
        <td>$\dfrac{1}{n}$</td>
        <td>$\dfrac{n+1}{2}$</td>
        <td>Dé équilibré, tirage équiprobable d’un numéro</td>
      </tr>
      <tr>
        <td><strong>Bernoulli</strong><br/>$\mathcal{B}(p),\ p\in[0,1]$</td>
        <td>$k \in \{0, 1\}$</td>
        <td>$\mathbb{P}(X=1)=p$<br/>$\mathbb{P}(X=0)=1-p$</td>
        <td>$p$</td>
        <td>1 seule épreuve : succès (1) ou échec (0)</td>
      </tr>
      <tr>
        <td><strong>Binomiale</strong><br/>$\mathcal{B}(n, p),\ n\in\mathbb{N}^*,\ p\in[0,1]$</td>
        <td>$k \in \{0,\dots,n\}$</td>
        <td>$\binom{n}{k} p^k (1-p)^{n-k}$</td>
        <td>$np$</td>
        <td>Nb de succès sur $n$ essais <strong>indépendants</strong> (avec remise)</td>
      </tr>
      <tr>
        <td><strong>Géométrique</strong><br/>$\mathcal{G}(p),\ p\in\,]0,1[$</td>
        <td>$k \in \mathbb{N}^* = \{1,2,\dots\}$</td>
        <td>$(1-p)^{k-1} p$</td>
        <td>$\dfrac{1}{p}$</td>
        <td>Nb d’essais jusqu’au <strong>1<sup>er</sup> succès inclus</strong></td>
      </tr>
      <tr>
        <td><strong>Poisson</strong><br/>$\mathcal{P}(\lambda),\ \lambda > 0$</td>
        <td>$k \in \mathbb{N} = \{0,1,\dots\}$</td>
        <td>$e^{-\lambda}\dfrac{\lambda^k}{k!}$</td>
        <td>$\lambda$</td>
        <td>Nb d’événements rares sur un intervalle donné</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="callout trap">
  <div class="callout-title">⚠️ Convention Nantes 2026–2027 pour la loi géométrique</div>
  <p>Dans le cours de Gabriel Rivière, $\mathcal{G}(p)$ commence bien à <strong>$k = 1$</strong> ($\mathbb{N}^*$), donc l’exposant est <strong>$k - 1$</strong> (et non $k$), et l’espérance vaut <strong>$\dfrac{1}{p}$</strong> (et non $\frac{1-p}{p}$).</p>
</div>

<h3>3. Couples / vecteurs aléatoires $(X, Y)$ &amp; indépendance (Q15 du programme)</h3>
<p>Reprenons l’<strong>exemple du cours</strong> : une urne contient <strong>2 boules bleues, 2 vertes et 3 rouges</strong> (7 boules). On en tire 3 simultanément ($\binom{7}{3} = 35$). Soient $X$ = nb de bleues et $Y$ = nb de rouges.</p>

<div class="table-wrap">
  <table class="data-table center">
    <thead>
      <tr>
        <th>$X \backslash Y$</th>
        <th>$Y = 0$</th>
        <th>$Y = 1$</th>
        <th>$Y = 2$</th>
        <th>$Y = 3$</th>
        <th>Loi marginale de $X$<br/>(somme de la ligne)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th>$X = 0$</th>
        <td class="cell-zero-trap">$0$</td>
        <td>$3/35$</td>
        <td>$6/35$</td>
        <td>$1/35$</td>
        <td class="cell-marginal">$10/35 = 2/7$</td>
      </tr>
      <tr>
        <th>$X = 1$</th>
        <td>$2/35$</td>
        <td>$12/35$</td>
        <td>$6/35$</td>
        <td>$0$</td>
        <td class="cell-marginal">$20/35 = 4/7$</td>
      </tr>
      <tr>
        <th>$X = 2$</th>
        <td>$2/35$</td>
        <td>$3/35$</td>
        <td>$0$</td>
        <td>$0$</td>
        <td class="cell-marginal">$5/35 = 1/7$</td>
      </tr>
      <tr>
        <th>Loi marginale de $Y$<br/>(somme colonne)</th>
        <td class="cell-marginal">$4/35$</td>
        <td class="cell-marginal">$18/35$</td>
        <td class="cell-marginal">$12/35$</td>
        <td class="cell-marginal">$1/35$</td>
        <td class="cell-total">Total = $1$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="callout formula">
  <div class="callout-title">🔑 Indépendance de deux v.a. discrètes (Q15 du programme)</div>
  <p>$X$ et $Y$ sont <strong>indépendantes</strong> si et seulement si :</p>
  <p>$$\forall x_i \in X(\Omega),\ \forall y_j \in Y(\Omega), \qquad \mathbb{P}(X = x_i,\ Y = y_j) = \mathbb{P}(X = x_i)\,\mathbb{P}(Y = y_j)$$</p>
</div>

<div class="callout method">
  <div class="callout-title">✅ Astuce express sur un tableau de loi conjointe</div>
  <ul>
    <li><strong>Toujours vérifier</strong> que la somme des marginales de $X$ vaut $1$ ET celle de $Y$ vaut $1$ (contrôle anti-erreur de calcul !).</li>
    <li><strong>Pour prouver NON-indépendantes :</strong> un seul contre-exemple suffit ! Cherche en priorité une <strong>case égale à $0$</strong> (comme la case rouge $(X=0, Y=0)$ ci-dessus) : $\mathbb{P}(X=0, Y=0) = 0 \ne \frac{2}{7} \times \frac{4}{35}$ → donc <strong>non indépendantes</strong> en 2 secondes !</li>
    <li><strong>Pour prouver indépendantes :</strong> il faut vérifier la formule produit sur <strong>TOUTES les cases</strong> du tableau.</li>
  </ul>
</div>
`
  },

  /* ===================== CHAPITRE 6 ===================== */
  {
    id: 'chap6',
    shortTitle: 'Ch. 6 · Espérance',
    title: 'Chapitre 6 — Espérance & propriétés',
    subtitle: 'Calculer la moyenne théorique d’une variable aléatoire sans faire de calcul inutile grâce à la linéarité.',
    priority: 'A',
    priorityLabel: 'Priorité A · Gain de temps',
    mode: 'Distanciel',
    duration: '25 min',
    relatedExoFilter: 'va',
    html: String.raw`
<h3>1. Définition de l’espérance (Q14 du programme)</h3>

<div class="callout formula">
  <div class="callout-title">🔑 Définition</div>
  <p>Soit $X$ une variable aléatoire discrète prenant les valeurs $(x_1, x_2, \dots, x_K)$ :</p>
  <p>$$\mathbb{E}(X) = \sum_{k=1}^K x_k\,\mathbb{P}(X = x_k)$$</p>
  <p style="font-size:0.88rem; margin-top:0.35rem;">Si $K = +\infty$, la somme devient $\lim_{N\to+\infty}\sum_{k=1}^N x_k\mathbb{P}(X=x_k)$, sous réserve de convergence absolue ($\sum_{k=1}^{+\infty} |x_k|\mathbb{P}(X=x_k) < +\infty$).</p>
</div>

<p><strong>Intuition :</strong> c’est une moyenne pondérée des valeurs prises par $X$, où chaque valeur $x_k$ a pour poids sa probabilité $\mathbb{P}(X = x_k)$.</p>

<div class="figure-box">
  <svg viewBox="0 0 640 120" width="640" height="120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Espérance vue comme centre de gravité">
    <style>
      .t { font-family: 'Plus Jakarta Sans', sans-serif; font-size: 11.5px; font-weight: 700; fill: #0f172a; text-anchor: middle; }
      .s { font-family: 'JetBrains Mono', monospace; font-size: 11px; fill: #4338ca; text-anchor: middle; font-weight: 700; }
    </style>
    <line x1="70" y1="68" x2="570" y2="68" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
    <!-- Pivot -->
    <polygon points="390,71 372,102 408,102" fill="#e11d48"/>
    <text x="390" y="116" class="t" style="fill:#e11d48;">𝔼(X) = 1,7 (centre de gravité)</text>
    <!-- Weights -->
    <rect x="135" y="42" width="46" height="24" rx="5" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
    <text x="158" y="58" class="s" style="fill:#0f172a;">1/3</text>
    <text x="158" y="34" class="t">x₁ = 1</text>

    <rect x="445" y="20" width="54" height="46" rx="5" fill="#c7d2fe" stroke="#4338ca" stroke-width="1.8"/>
    <text x="472" y="48" class="s">2/3</text>
    <text x="472" y="13" class="t">x₂ = 2</text>
  </svg>
  <div class="figure-caption">Figure 6 — L’espérance est le point d’équilibre (ici exemple Monty Hall : $\mathbb{P}(X=1)=1/3$, $\mathbb{P}(X=2)=2/3 \Rightarrow \mathbb{E}(X)=5/3 \approx 1{,}67$).</div>
</div>

<h3>2. Propriétés indispensables de l’espérance</h3>

<div class="callout method">
  <div class="callout-title">✅ Propriétés clés (à utiliser systématiquement !)</div>
  <ul>
    <li><strong>Linéarité :</strong> pour tous réels $a, b$ et toutes v.a. $X, Y$ d’espérance finie :
      $$\mathbb{E}(aX + bY) = a\,\mathbb{E}(X) + b\,\mathbb{E}(Y)$$
      <strong>C’est TOUJOURS vrai, même si $X$ et $Y$ ne sont PAS indépendantes !</strong>
    </li>
    <li><strong>Constante :</strong> $\mathbb{E}(1) = 1$, donc $\mathbb{E}(c) = c$.</li>
    <li><strong>Positivité &amp; croissance :</strong> si $X \ge 0$ alors $\mathbb{E}(X) \ge 0$ ; si $X \le Y$ alors $\mathbb{E}(X) \le \mathbb{E}(Y)$.</li>
    <li><strong>Inégalité triangulaire :</strong> $|\mathbb{E}(X)| \le \mathbb{E}(|X|)$.</li>
  </ul>
</div>

<div class="callout example">
  <div class="callout-title">💡 Application magique de la linéarité</div>
  <p>Si $X \sim \mathcal{B}(n, p)$, alors $X = X_1 + \dots + X_n$ où chaque $X_i \sim \mathcal{B}(p)$ vaut $1$ en cas de succès. Au lieu de calculer une somme compliquée de coefficients binomiaux :</p>
  <p>$$\mathbb{E}(X) = \mathbb{E}(X_1) + \dots + \mathbb{E}(X_n) = \underbrace{p + \dots + p}_{n \text{ fois}} = np$$</p>
  <p>De même, pour $Y = n - X$ (nombre d’échecs) : $\mathbb{E}(Y) = n - \mathbb{E}(X) = n(1-p)$ en 1 ligne !</p>
</div>

<h3>3. Mémo flash des 5 espérances usuelles</h3>
<div class="table-wrap">
  <table class="data-table center">
    <thead>
      <tr>
        <th>$\mathcal{U}(\{1,\dots,n\})$</th>
        <th>$\mathcal{B}(p)$</th>
        <th>$\mathcal{B}(n, p)$</th>
        <th>$\mathcal{G}(p)$ sur $\mathbb{N}^*$</th>
        <th>$\mathcal{P}(\lambda)$ sur $\mathbb{N}$</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>$\dfrac{n+1}{2}$</td>
        <td>$p$</td>
        <td>$np$</td>
        <td>$\dfrac{1}{p}$</td>
        <td>$\lambda$</td>
      </tr>
    </tbody>
  </table>
</div>

<div class="callout def">
  <div class="callout-title">📎 Compléments vus en fin de Chapitre 6 (pour culture / bonus)</div>
  <ul>
    <li><strong>Théorème de transfert :</strong> $\mathbb{E}(f(X)) = \sum_k f(x_k)\,\mathbb{P}(X = x_k)$.</li>
    <li><strong>Inégalité de Markov :</strong> si $X \ge 0$ et $\mathbb{E}(X)$ est définie, alors $\forall t > 0,\ \mathbb{P}(X > t) \le \dfrac{\mathbb{E}(X)}{t}$.</li>
  </ul>
  <p style="font-size:0.86rem; margin-top:0.35rem;"><em>Note : la variance, la covariance, Tchebychev et la loi des grands nombres ne figurent pas dans la fiche officielle de révision du 7 janvier 2027.</em></p>
</div>
`
  }
];
