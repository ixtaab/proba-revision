/* =========================================================
   Les 16 exercices types officiels (MADOC 2026-2027)
   TD1 : Exos 1, 4, 5, 7, 10, 11, 14, 16, 17
   TD2 : Exos 2, 3, 4, 7, 9, 13, 16
   ========================================================= */

window.EXERCISES_DATA = [
  /* ===================== TD1 : UNIVERS & ENSEMBLES ===================== */
  {
    id: 'td1_1',
    td: 'TD1',
    num: 1,
    title: 'Univers et ensemble des parties (entier entre 1 et 3)',
    category: 'univers',
    categoryLabel: 'Univers & Ensembles',
    mode: 'Présentiel',
    statement: String.raw`<p>On choisit au hasard un nombre entier entre $1$ et $3$ (inclus). Décrire l’univers $\Omega$ et l’ensemble des parties de l’univers $\mathcal{P}(\Omega)$.</p>`,
    hint: String.raw`<p>Combien y a-t-il de sous-ensembles d’un ensemble à $n = 3$ éléments ? Exactement $2^3 = 8$ ! N’oublie ni $\emptyset$ (événement impossible) ni $\Omega$ (événement certain).</p>`,
    solution: String.raw`
<p><strong>Univers :</strong> $\Omega = \{1, 2, 3\}$ (cardinal $|\Omega| = 3$).</p>
<p><strong>Ensemble des parties</strong> ($2^3 = 8$ sous-ensembles) :</p>
<p>$$\mathcal{P}(\Omega) = \big\{\, \emptyset,\ \{1\},\ \{2\},\ \{3\},\ \{1,2\},\ \{1,3\},\ \{2,3\},\ \{1,2,3\} \,\big\}$$</p>
<p><em>Vérification :</em> compte les éléments (1 vide + 3 singletons + 3 paires + 1 total = 8).</p>`
  },
  {
    id: 'td1_4',
    td: 'TD1',
    num: 4,
    title: 'Lot de 3 processeurs (fonctionnels / défectueux)',
    category: 'univers',
    categoryLabel: 'Univers & Ensembles',
    mode: 'Présentiel',
    statement: String.raw`
<p>Dans une fabrique de processeurs, on prélève les trois derniers processeurs produits. Ceux-ci sont classés en deux catégories : fonctionnel (codé $1$) ou défectueux (codé $0$).</p>
<ol>
  <li>Décrire l’univers $\Omega$ associé à cette expérience aléatoire.</li>
  <li>Écrire en extension les ensembles correspondant aux événements suivants :
    <ul>
      <li>$A$ : « le premier processeur est défectueux »</li>
      <li>$B$ : « le dernier est fonctionnel »</li>
      <li>$C$ : « deux processeurs exactement sont défectueux »</li>
      <li>$D$ : « au moins deux processeurs sont fonctionnels »</li>
    </ul>
  </li>
</ol>`,
    hint: String.raw`<p>L’ordre compte (1<sup>er</sup>, 2<sup>e</sup>, 3<sup>e</sup> processeur) → $\Omega$ est un produit cartésien de taille $2^3 = 8$. Pour écrire $A, B, C, D$, vérifie bien chaque coordonnée (0 = défectueux, 1 = fonctionnel).</p>`,
    solution: String.raw`
<ol>
  <li>$\Omega = \{0, 1\}^3$ (composé de $2^3 = 8$ triplets : $(x_1, x_2, x_3)$ avec $x_i \in \{0, 1\}$).</li>
  <li>En extension :
    <ul>
      <li>$A = \{(0,0,0),\ (0,0,1),\ (0,1,0),\ (0,1,1)\}$ (4 issues, $x_1 = 0$).</li>
      <li>$B = \{(1,1,1),\ (1,0,1),\ (0,1,1),\ (0,0,1)\}$ (4 issues, $x_3 = 1$).</li>
      <li>$C = \{(0,0,1),\ (0,1,0),\ (1,0,0)\}$ (3 issues, exactement deux « 0 »).</li>
      <li>$D = \{(1,1,0),\ (1,0,1),\ (0,1,1),\ (1,1,1)\}$ (4 issues, deux ou trois « 1 »).</li>
    </ul>
  </li>
</ol>`
  },
  {
    id: 'td1_5',
    td: 'TD1',
    num: 5,
    title: 'Traduire 9 phrases avec 3 événements A₁, A₂, A₃',
    category: 'univers',
    categoryLabel: 'Univers & Ensembles',
    mode: 'Présentiel',
    statement: String.raw`
<p>Soient $A_1, A_2, A_3$ trois événements. Exprimer en fonction de $A_1, A_2, A_3$ et des opérations ensemblistes :</p>
<ol>
  <li>$A_1$ seul se produit.</li>
  <li>$A_1$ et $A_3$ se produisent, mais non $A_2$.</li>
  <li>Les trois événements se produisent.</li>
  <li>L’un au moins des événements se produit.</li>
  <li>Deux événements au moins se produisent.</li>
  <li>Un événement au plus se produit.</li>
  <li>Aucun des trois événements ne se produit.</li>
  <li>Exactement deux événements se produisent.</li>
  <li>Au plus deux événements se produisent.</li>
</ol>`,
    hint: String.raw`<p>Pense aux contraires ! Q6 (« un au plus ») est le contraire de Q5 (« au moins deux »), et Q9 (« au plus deux ») est le contraire de Q3 (« les trois »). Utilise les lois de De Morgan.</p>`,
    solution: String.raw`
<ol>
  <li>$A_1 \cap \overline{A_2} \cap \overline{A_3}$</li>
  <li>$A_1 \cap \overline{A_2} \cap A_3$</li>
  <li>$A_1 \cap A_2 \cap A_3$</li>
  <li>$A_1 \cup A_2 \cup A_3$</li>
  <li>$(A_1 \cap A_2) \cup (A_1 \cap A_3) \cup (A_2 \cap A_3)$</li>
  <li>$(\overline{A_1} \cap \overline{A_2}) \cup (\overline{A_1} \cap \overline{A_3}) \cup (\overline{A_2} \cap \overline{A_3})$ <em>(plus court que lister les 4 cas disjoints !)</em></li>
  <li>$\overline{A_1} \cap \overline{A_2} \cap \overline{A_3} = \overline{A_1 \cup A_2 \cup A_3}$</li>
  <li>$(A_1 \cap A_2 \cap \overline{A_3}) \cup (A_1 \cap \overline{A_2} \cap A_3) \cup (\overline{A_1} \cap A_2 \cap A_3)$</li>
  <li>$\overline{A_1} \cup \overline{A_2} \cup \overline{A_3} = \overline{A_1 \cap A_2 \cap A_3}$</li>
</ol>`
  },

  /* ===================== TD1 : DÉNOMBREMENT ===================== */
  {
    id: 'td1_7',
    td: 'TD1',
    num: 7,
    title: 'Nombres de 3 chiffres sous contraintes',
    category: 'denombrement',
    categoryLabel: 'Dénombrement',
    mode: 'Présentiel',
    statement: String.raw`
<p><strong>1.</strong> Avec les chiffres de $1$ à $6$, combien de nombres de $3$ chiffres <em>distincts</em> peut-on réaliser ? <em>(On donnera aussi le cas avec répétitions pour comparer.)</em></p>
<p><strong>2.</strong> Sans répétitions, combien de nombres de $3$ chiffres peut-on former à l’aide des six chiffres $\{2, 3, 5, 6, 7, 9\}$ ? Et parmi eux, combien sont :</p>
<ul>
  <li>(a) inférieurs à $500$ ?</li>
  <li>(b) impairs ?</li>
  <li>(c) pairs ?</li>
  <li>(d) multiples de $5$ ?</li>
</ul>`,
    hint: String.raw`<p>Remplis toujours les cases en commençant par la position qui porte la <strong>contrainte</strong> (centaines pour $< 500$, unités pour pair/impair/multiple de 5), puis multiplie par les choix restants.</p>`,
    solution: String.raw`
<p><strong>1.</strong> Avec $\{1, 2, 3, 4, 5, 6\}$ :</p>
<ul>
  <li><strong>Sans répétition (chiffres distincts) :</strong> $A_6^3 = 6 \times 5 \times 4 = \mathbf{120}$.</li>
  <li><em>(Bonus — avec répétitions autorisées : $6^3 = 216$.)</em></li>
</ul>
<p><strong>2.</strong> Sans répétition avec $\{2, 3, 5, 6, 7, 9\}$ : toujours $A_6^3 = 6 \times 5 \times 4 = \mathbf{120}$ nombres au total.</p>
<ul>
  <li><strong>(a) Inférieurs à $500$ :</strong> centaine $\in \{2, 3\}$ (2 choix), puis $5$ et $4$ choix → $2 \times 5 \times 4 = \mathbf{40}$.</li>
  <li><strong>(b) Impairs :</strong> unité $\in \{3, 5, 7, 9\}$ (4 choix), puis $5$ et $4$ choix → $4 \times 5 \times 4 = \mathbf{80}$.</li>
  <li><strong>(c) Pairs :</strong> unité $\in \{2, 6\}$ (2 choix), puis $5$ et $4$ choix → $2 \times 5 \times 4 = \mathbf{40}$. <em>(Vérification : $80 + 40 = 120$ !)</em></li>
  <li><strong>(d) Multiples de $5$ :</strong> unité $= 5$ (1 choix), puis $5$ et $4$ choix → $1 \times 5 \times 4 = \mathbf{20}$.</li>
</ul>
<p style="font-size:0.86rem;"><em>Note : le PDF officiel comporte deux petites coquilles de rédaction (il répond avec répétition en Q1 et écrit « impair » au lieu de « pair » en Q3c). Les calculs ci-dessus sont corrigés.</em></p>`
  },
  {
    id: 'td1_10',
    td: 'TD1',
    num: 10,
    title: 'Ranger 13 livres sur une étagère (méthode du super-bloc)',
    category: 'denombrement',
    categoryLabel: 'Dénombrement',
    mode: 'Présentiel',
    statement: String.raw`
<p>On dispose de $13$ livres différents : $4$ de mathématiques, $6$ de physique et $3$ d’informatique.</p>
<ol>
  <li>Combien de façons y a-t-il de les ranger sur une même étagère ?</li>
  <li>Combien de façons y a-t-il de les ranger en regroupant les livres de mathématiques ?</li>
  <li>Combien de façons y a-t-il de les ranger en les regroupant par matière ?</li>
</ol>`,
    hint: String.raw`<p>Dès qu’un groupe doit rester côte à côte, « colle » tous ses livres en un <strong>unique super-bloc</strong>, ordonne les blocs, puis multiplie par les permutations internes à chaque bloc.</p>`,
    solution: String.raw`
<ol>
  <li><strong>Sans contrainte :</strong> ce sont toutes les permutations de $13$ objets distincts → $\mathbf{13!}$.</li>
  <li><strong>Maths regroupés :</strong> on voit les $4$ livres de maths comme <strong>1 bloc</strong>. On ordonne donc $1 + 6 + 3 = 10$ objets ($10!$ façons), puis on permute les $4$ livres de maths à l’intérieur du bloc ($4!$ façons) → $\mathbf{10! \times 4!}$.</li>
  <li><strong>Regroupés par matière :</strong> on forme 3 blocs thématiques (maths, physique, info) : $3!$ ordres possibles pour les blocs, multiplié par les permutations internes de chaque bloc ($4!$, $6!$, $3!$) → $\mathbf{3! \times 4! \times 6! \times 3!}$.</li>
</ol>`
  },
  {
    id: 'td1_11',
    td: 'TD1',
    num: 11,
    title: 'Mots / anagrammes avec et sans répétitions',
    category: 'denombrement',
    categoryLabel: 'Dénombrement',
    mode: 'Présentiel',
    statement: String.raw`
<p><strong>A.</strong> Combien de mots de $6$ lettres peut-on écrire en utilisant $3$ lettres <code>D</code> et $3$ lettres <code>H</code> ?</p>
<p><strong>B.</strong> Combien de mots de $4$ lettres peut-on former avec les $26$ lettres de l’alphabet :</p>
<ol>
  <li>En admettant les répétitions de lettres ?</li>
  <li>Sans lettres répétées ?</li>
  <li>Quelle est la probabilité qu’un mot de $4$ lettres n’ait pas de lettres répétées ?</li>
  <li>Combien de mots de $5$ lettres comportent exactement $4$ lettres distinctes ?</li>
</ol>`,
    hint: String.raw`<p>Pour A : choisis simplement les 3 positions des <code>D</code> parmi 6 ! Pour B.4 : il y a exactement <strong>une</strong> lettre répétée 2 fois, et 3 autres lettres distinctes : choisis d’abord les lettres, puis leurs positions dans le mot.</p>`,
    solution: String.raw`
<p><strong>A.</strong> Il suffit de choisir les $3$ emplacements de la lettre <code>D</code> parmi $6$ (les <code>H</code> vont dans les $3$ autres) :</p>
<p>$$\binom{6}{3} = \frac{6!}{3!3!} = \frac{6 \times 5 \times 4}{6} = \mathbf{20}$$</p>
<p><strong>B.</strong></p>
<ol>
  <li><strong>Avec répétitions :</strong> $26^4 = \mathbf{456\,976}$.</li>
  <li><strong>Sans répétitions :</strong> $A_{26}^4 = 26 \times 25 \times 24 \times 23 = \mathbf{358\,800}$.</li>
  <li><strong>Probabilité (loi uniforme) :</strong> $\dfrac{A_{26}^4}{26^4} = \dfrac{358\,800}{456\,976} \approx \mathbf{0{,}785}$.</li>
  <li><strong>Mots de 5 lettres avec exactement 4 lettres distinctes</strong> (1 lettre répétée 2 fois + 3 autres distinctes) :
    <ul>
      <li>Choix de la lettre doublée : $26$ possibilités.</li>
      <li>Choix des $3$ autres lettres (sans ordre) : $\binom{25}{3} = 2\,300$.</li>
      <li>Choix des $2$ positions de la lettre doublée : $\binom{5}{2} = 10$.</li>
      <li>Placement ordonné des $3$ lettres distinctes restantes : $3! = 6$.</li>
    </ul>
    Total : $26 \times \binom{25}{3} \times \binom{5}{2} \times 3! = 26 \times 2\,300 \times 10 \times 6 = \mathbf{3\,588\,000}$.
  </li>
</ol>`
  },

  /* ===================== TD1 : PROBABILITÉS FINIES ===================== */
  {
    id: 'td1_14',
    td: 'TD1',
    num: 14,
    title: 'Calculs d’opérations sur 3 événements (Poincaré)',
    category: 'probas',
    categoryLabel: 'Probas finies',
    mode: 'Distanciel',
    statement: String.raw`
<p>Soient $A, B, C$ trois événements d’un espace probabilisé tels que :</p>
<p>$$\mathbb{P}(A) = \frac{1}{2},\quad \mathbb{P}(B) = \frac{7}{10},\quad \mathbb{P}(C) = \frac{1}{2},\quad \mathbb{P}(A \cup B) = \frac{9}{10},\quad \mathbb{P}(A \cap C) = \frac{1}{5},\quad \mathbb{P}(B \cap C) = \frac{3}{10},\quad \mathbb{P}(A \cap B \cap C) = \frac{1}{10}$$</p>
<p>Exprimer en fonction de $A, B, C$ puis calculer la probabilité de :</p>
<ol>
  <li>$A$ et $B$ se réalisent ;</li>
  <li>les trois événements se réalisent ;</li>
  <li>$A$ et $B$ se réalisent mais non $C$ ;</li>
  <li>$A$ seul se réalise ;</li>
  <li>l’un au moins des trois événements se réalise ;</li>
  <li>aucun des trois événements ne se réalise ;</li>
  <li>pas plus de deux événements ne se réalisent.</li>
</ol>`,
    hint: String.raw`<p>Pour Q3 et Q4, utilise la décomposition disjointe : $\mathbb{P}(X) = \mathbb{P}(X \cap Y) + \mathbb{P}(X \cap \overline{Y})$ ! Et pour Q5, applique la formule de Poincaré à 3 événements.</p>`,
    solution: String.raw`
<ol>
  <li>$A \cap B$ : par Poincaré, $\mathbb{P}(A\cap B) = \mathbb{P}(A)+\mathbb{P}(B)-\mathbb{P}(A\cup B) = 0{,}5 + 0{,}7 - 0{,}9 = \mathbf{0{,}3}$.</li>
  <li>$A \cap B \cap C$ : donné directement → $\mathbf{0{,}1}$.</li>
  <li>$A \cap B \cap \overline{C}$ : $\mathbb{P}(A\cap B) - \mathbb{P}(A\cap B\cap C) = 0{,}3 - 0{,}1 = \mathbf{0{,}2}$.</li>
  <li>$A \cap \overline{B} \cap \overline{C}$ : $\mathbb{P}(A) - \mathbb{P}(A\cap B) - \mathbb{P}(A\cap C) + \mathbb{P}(A\cap B\cap C) = 0{,}5 - 0{,}3 - 0{,}2 + 0{,}1 = \mathbf{0{,}1}$.</li>
  <li>$A \cup B \cup C$ : par Poincaré à 3 événements :
    $$\mathbb{P}(A\cup B\cup C) = 0{,}5 + 0{,}7 + 0{,}5 - 0{,}3 - 0{,}2 - 0{,}3 + 0{,}1 = \mathbf{1}$$
    <em>($A \cup B \cup C$ est presque sûr !)</em></li>
  <li>$\overline{A} \cap \overline{B} \cap \overline{C} = \overline{A \cup B \cup C}$ : $1 - \mathbb{P}(A\cup B\cup C) = 1 - 1 = \mathbf{0}$.</li>
  <li>$\overline{A \cap B \cap C}$ : $1 - \mathbb{P}(A\cap B\cap C) = 1 - 0{,}1 = \mathbf{0{,}9}$.</li>
</ol>`
  },
  {
    id: 'td1_16',
    td: 'TD1',
    num: 16,
    title: 'Jeu de 32 cartes (main de 5 cartes simultanées)',
    category: 'probas',
    categoryLabel: 'Probas finies',
    mode: 'Distanciel',
    statement: String.raw`
<p>On tire simultanément $5$ cartes d’un jeu de $32$ cartes ($4$ couleurs $\times$ $8$ valeurs).</p>
<ol>
  <li>Décrire $\Omega$ et calculer $|\Omega|$.</li>
  <li>Probabilité de tirer un carré d’as (4 as).</li>
  <li>Probabilité de tirer un carré (4 as, 4 rois, etc.).</li>
  <li>Probabilité de tirer exactement un cœur.</li>
  <li>Probabilité de tirer au moins un cœur.</li>
  <li>Probabilité de tirer exactement un as et deux carreaux.</li>
</ol>`,
    hint: String.raw`<p>Q5 : passe au complémentaire (« aucun cœur ») ! Q6 : attention au <strong>piège de l’as de carreau</strong> : sépare en 2 cas disjoints (la main contient l’as de carreau vs elle ne le contient pas).</p>`,
    solution: String.raw`
<ol>
  <li>Tirage simultané (sans ordre, sans remise) : $\Omega = \mathcal{P}_5(\text{jeu de 32 cartes})$, donc $|\Omega| = \binom{32}{5} = \mathbf{201\,376}$.</li>
  <li><strong>Carré d’as :</strong> les 4 as + 1 carte parmi les 28 restantes → $\dfrac{1 \times \binom{28}{1}}{\binom{32}{5}} = \dfrac{28}{201\,376} = \dfrac{1}{7\,192}$.</li>
  <li><strong>Un carré quelconque :</strong> 8 valeurs possibles → $\dfrac{8 \times \binom{28}{1}}{\binom{32}{5}} = \dfrac{224}{201\,376} = \dfrac{1}{899}$.</li>
  <li><strong>Exactement un cœur :</strong> 1 cœur parmi 8, et 4 cartes parmi les 24 non-cœurs → $\dfrac{\binom{8}{1}\binom{24}{4}}{\binom{32}{5}} = \dfrac{8 \times 10\,626}{201\,376} = \dfrac{85\,008}{201\,376} \approx 0{,}422$.</li>
  <li><strong>Au moins un cœur :</strong> $1 - \mathbb{P}(\text{aucun cœur}) = 1 - \dfrac{\binom{24}{5}}{\binom{32}{5}} = 1 - \dfrac{42\,504}{201\,376} = \dfrac{158\,872}{201\,376} \approx 0{,}789$.</li>
  <li><strong>Exactement 1 as et 2 carreaux (partition autour de l’as de carreau !) :</strong>
    <ul>
      <li><em>Cas 1 — Avec l’as de carreau :</em> il faut encore $1$ carreau parmi les $7$ autres, et $3$ cartes hors as et hors carreaux (il en reste $32 - 8 - 3 = 21$) → $\binom{7}{1}\binom{21}{3} = 7 \times 1\,330 = 9\,310$.</li>
      <li><em>Cas 2 — Sans l’as de carreau :</em> $1$ as parmi $3$, $2$ carreaux parmi $7$, et $2$ cartes parmi $21$ → $\binom{3}{1}\binom{7}{2}\binom{21}{2} = 3 \times 21 \times 210 = 13\,230$.</li>
    </ul>
    Total : $\dfrac{9\,310 + 13\,230}{201\,376} = \dfrac{22\,540}{201\,376} \approx \mathbf{0{,}112}$.
  </li>
</ol>`
  },
  {
    id: 'td1_17',
    td: 'TD1',
    num: 17,
    title: 'Urne bicolore : sans remise vs avec remise',
    category: 'probas',
    categoryLabel: 'Probas finies',
    mode: 'Distanciel',
    statement: String.raw`
<p>Une urne contient $8$ boules blanches et $6$ boules noires ($14$ boules équiprobables).</p>
<ol>
  <li>On tire <strong>simultanément</strong> $5$ boules. Quelle est la probabilité d’obtenir :
    <ul>
      <li>(a) $3$ blanches et $2$ noires ?</li>
      <li>(b) des boules de couleurs différentes (au moins 1 blanche ET au moins 1 noire) ?</li>
    </ul>
  </li>
  <li>On tire <strong>successivement $5$ boules avec remise</strong>. Quelle est la probabilité d’obtenir :
    <ul>
      <li>(a) $3$ blanches puis $2$ noires (dans cet ordre) ?</li>
      <li>(b) $3$ blanches et $2$ noires dans un ordre quelconque ?</li>
    </ul>
  </li>
</ol>`,
    hint: String.raw`<p>Pour 1(b), le contraire de « des boules de couleurs différentes » est « toutes blanches OU toutes noires » — beaucoup plus rapide que de sommer 4 cas ! Pour 2(b), pense au coefficient $\binom{5}{3}$.</p>`,
    solution: String.raw`
<ol>
  <li><strong>Tirage simultané (sans remise) :</strong> $|\Omega| = \binom{14}{5} = 2\,002$.
    <ul>
      <li>(a) $\dfrac{\binom{8}{3}\binom{6}{2}}{\binom{14}{5}} = \dfrac{56 \times 15}{2\,002} = \dfrac{840}{2\,002} = \mathbf{\dfrac{60}{143}} \approx 0{,}420$.</li>
      <li>(b) Méthode rapide par le complémentaire (les événements « 5 blanches » et « 5 noires » sont disjoints) :
        $$1 - \frac{\binom{8}{5} + \binom{6}{5}}{\binom{14}{5}} = 1 - \frac{56 + 6}{2\,002} = 1 - \frac{62}{2\,002} = \mathbf{\frac{970}{1\,001}} \approx 0{,}969$$
        <em>(On retrouve la même valeur en sommant $\sum_{k=1}^{4} \frac{\binom{8}{k}\binom{6}{5-k}}{\binom{14}{5}}$ — attention, le PDF officiel oubliait de diviser par $\binom{14}{5}$ !)</em></li>
    </ul>
  </li>
  <li><strong>Tirage successif avec remise</strong> (tirages indépendants, $\mathbb{P}(B)=\frac{8}{14}=\frac{4}{7}$, $\mathbb{P}(N)=\frac{6}{14}=\frac{3}{7}$) :
    <ul>
      <li>(a) Ordre imposé ($B,B,B,N,N$) : $\left(\dfrac{8}{14}\right)^3\left(\dfrac{6}{14}\right)^2 = \left(\dfrac{4}{7}\right)^3\left(\dfrac{3}{7}\right)^2 = \dfrac{576}{16\,807} \approx 0{,}034$.</li>
      <li>(b) Ordre quelconque : on choisit les $3$ rangs des blanches parmi $5$ → $\binom{5}{3}\left(\dfrac{4}{7}\right)^3\left(\dfrac{3}{7}\right)^2 = 10 \times \dfrac{576}{16\,807} = \mathbf{\dfrac{5\,760}{16\,807}} \approx 0{,}343$.</li>
    </ul>
  </li>
</ol>`
  },

  /* ===================== TD2 : PROBABILITÉS CONDITIONNELLES ===================== */
  {
    id: 'td2_2',
    td: 'TD2',
    num: 2,
    title: 'Paradoxe des deux enfants',
    category: 'cond',
    categoryLabel: 'Conditionnement & Bayes',
    mode: 'Distanciel',
    statement: String.raw`
<p>On vous présente un homme. Au cours de la conversation, vous apprenez qu’il a deux enfants, dont au moins une fille.</p>
<ol>
  <li>Quelle est la probabilité qu’il ait deux filles ? Justifier en introduisant un espace de probabilité et des événements convenables.</li>
  <li>Vous apprenez que l’aîné est une fille. Comment change la probabilité qu’il ait deux filles ?</li>
</ol>`,
    hint: String.raw`<p>Modélise les 4 couples ordonnés (aîné, cadet) : $\Omega = \{(F,F), (F,G), (G,F), (G,G)\}$ équiprobables. Puis applique $\mathbb{P}(A \mid B) = \dfrac{\mathbb{P}(A \cap B)}{\mathbb{P}(B)}$.</p>`,
    solution: String.raw`
<p>Soit $\Omega = \{(F,F),\ (F,G),\ (G,F),\ (G,G)\}$ muni de la probabilité uniforme (chaque issue vaut $1/4$). Notons $A = \{(F,F)\}$ (« deux filles »).</p>
<ol>
  <li>Soit $B = \{(F,F), (F,G), (G,F)\}$ (« au moins une fille »), $\mathbb{P}(B) = \frac{3}{4}$. Comme $A \subset B$, $A \cap B = A$ :
    $$\mathbb{P}(A \mid B) = \frac{\mathbb{P}(A \cap B)}{\mathbb{P}(B)} = \frac{1/4}{3/4} = \mathbf{\frac{1}{3}}$$</li>
  <li>Soit $C = \{(F,F), (F,G)\}$ (« l’aîné est une fille »), $\mathbb{P}(C) = \frac{2}{4} = \frac{1}{2}$. Comme $A \subset C$, $A \cap C = A$ :
    $$\mathbb{P}(A \mid C) = \frac{\mathbb{P}(A \cap C)}{\mathbb{P}(C)} = \frac{1/4}{1/2} = \mathbf{\frac{1}{2}}$$</li>
</ol>`
  },
  {
    id: 'td2_3',
    td: 'TD2',
    num: 3,
    title: 'Test médical & faux positifs (paradoxe de Bayes)',
    category: 'cond',
    categoryLabel: 'Conditionnement & Bayes',
    mode: 'Distanciel',
    statement: String.raw`
<p>Une maladie touche une personne sur $10\,000$. Un test de dépistage vérifie :</p>
<ul>
  <li>si une personne porteuse de la maladie passe le test, celui-ci est positif à $99\,\%$ ;</li>
  <li>si une personne saine passe le test, celui-ci est négatif à $99{,}9\,\%$.</li>
</ul>
<ol>
  <li>Calculer le taux de faux positifs $\mathbb{P}(T \mid \overline{M})$ (et préciser la différence avec $\mathbb{P}(T \cap \overline{M})$).</li>
  <li>Calculer la probabilité qu’une personne soit à la fois malade et testée négative (faux négatif).</li>
  <li>Calculer la probabilité qu’une personne dont le test est positif soit réellement malade.</li>
  <li>Le test est-il fiable ?</li>
</ol>`,
    hint: String.raw`<p>Pose $M$ = « malade » ($\mathbb{P}(M) = 10^{-4}$) et $T$ = « test positif ». Applique la formule des probabilités totales pour trouver $\mathbb{P}(T)$, puis Bayes pour $\mathbb{P}(M \mid T)$.</p>`,
    solution: String.raw`
<p>Données : $\mathbb{P}(M) = 10^{-4}$, $\mathbb{P}(\overline{M}) = 1 - 10^{-4}$, $\mathbb{P}(T \mid M) = 0{,}99$, $\mathbb{P}(\overline{T} \mid \overline{M}) = 0{,}999$.</p>
<ol>
  <li><strong>Taux de faux positifs :</strong> $\mathbb{P}(T \mid \overline{M}) = 1 - \mathbb{P}(\overline{T} \mid \overline{M}) = 1 - 0{,}999 = \mathbf{10^{-3}}$ (soit $0{,}1\,\%$).<br/>
    <em>(La proba conjointe d’être sain ET positif vaut $\mathbb{P}(T \cap \overline{M}) = 10^{-3}(1 - 10^{-4}) \approx 10^{-3}$.)</em></li>
  <li><strong>Faux négatif :</strong> $\mathbb{P}(\overline{T} \mid M) = 1 - 0{,}99 = 10^{-2}$, donc $\mathbb{P}(\overline{T} \cap M) = 10^{-2} \times 10^{-4} = \mathbf{10^{-6}}$.</li>
  <li><strong>Probabilités totales :</strong>
    $$\mathbb{P}(T) = \mathbb{P}(T \mid M)\mathbb{P}(M) + \mathbb{P}(T \mid \overline{M})\mathbb{P}(\overline{M}) = 0{,}99 \times 10^{-4} + 10^{-3} \times (1 - 10^{-4}) \approx 1{,}099 \times 10^{-3}$$
    <strong>Formule de Bayes :</strong>
    $$\mathbb{P}(M \mid T) = \frac{\mathbb{P}(T \mid M)\mathbb{P}(M)}{\mathbb{P}(T)} \approx \frac{0{,}99 \times 10^{-4}}{1{,}099 \times 10^{-3}} \approx \mathbf{9{,}0\,\%}$$</li>
  <li><strong>Non !</strong> Malgré $99\,\%$ et $99{,}9\,\%$ d’efficacité apparente, plus de $9$ tests positifs sur $10$ sont des faux positifs car la maladie est très rare ($10^{-4}$ est 10 fois plus petit que le taux de faux positifs $10^{-3}$).</li>
</ol>`
  },
  {
    id: 'td2_4',
    td: 'TD2',
    num: 4,
    title: 'Les 3 urnes (Hommes, Femmes, Enfants) — Bayes',
    category: 'cond',
    categoryLabel: 'Conditionnement & Bayes',
    mode: 'Distanciel',
    statement: String.raw`
<p>Une fête réunit $35$ hommes, $40$ femmes et $25$ enfants. On dispose de $3$ urnes $H, F, E$ contenant respectivement $10\,\%$, $40\,\%$ et $80\,\%$ de boules noires. On choisit une personne au hasard, elle tire une boule dans son urne : la boule tirée est <strong>noire</strong> ($N$).</p>
<ol>
  <li>Quelle est la probabilité que la boule ait été tirée par un homme ? une femme ? un enfant ?</li>
  <li>Pour minimiser le risque d’erreur, que doit pronostiquer le présentateur ?</li>
</ol>`,
    hint: String.raw`<p>Calcule d’abord $\mathbb{P}(N)$ via la formule des probabilités totales avec la partition $(H, F, E)$, puis applique Bayes 3 fois (vérifie que la somme des 3 probabilités vaut $1$ !).</p>`,
    solution: String.raw`
<ol>
  <li>On a $35 + 40 + 25 = 100$ personnes, donc $\mathbb{P}(H) = 0{,}35$, $\mathbb{P}(F) = 0{,}40$, $\mathbb{P}(E) = 0{,}25$, et $\mathbb{P}(N|H) = 0{,}1$, $\mathbb{P}(N|F) = 0{,}4$, $\mathbb{P}(N|E) = 0{,}8$.
    <p><strong>Probabilités totales :</strong></p>
    $$\mathbb{P}(N) = 0{,}1 \times 0{,}35 + 0{,}4 \times 0{,}40 + 0{,}8 \times 0{,}25 = 0{,}035 + 0{,}160 + 0{,}200 = \mathbf{0{,}395}$$
    <p><strong>Formule de Bayes :</strong></p>
    <ul>
      <li>$\mathbb{P}(H \mid N) = \dfrac{0{,}035}{0{,}395} = \dfrac{7}{79} \approx \mathbf{0{,}0886}$ ($8{,}9\,\%$)</li>
      <li>$\mathbb{P}(F \mid N) = \dfrac{0{,}160}{0{,}395} = \dfrac{32}{79} \approx \mathbf{0{,}4051}$ ($40{,}5\,\%$)</li>
      <li>$\mathbb{P}(E \mid N) = \dfrac{0{,}200}{0{,}395} = \dfrac{40}{79} \approx \mathbf{0{,}5063}$ ($50{,}6\,\%$)</li>
    </ul>
    <em>(Vérification : $\frac{7+32+40}{79} = \frac{79}{79} = 1$ !)</em>
  </li>
  <li>Il doit pronostiquer un <strong>enfant</strong> ($E$), car c’est l’événement de probabilité maximale ($\approx 50{,}6\,\%$).</li>
</ol>`
  },

  /* ===================== TD2 : INDÉPENDANCE ===================== */
  {
    id: 'td2_7',
    td: 'TD2',
    num: 7,
    title: 'Indépendance 2 à 2 vs mutuelle (4 billets)',
    category: 'indep',
    categoryLabel: 'Indépendance',
    mode: 'Distanciel',
    statement: String.raw`
<p>On place quatre billets dans un chapeau portant les numéros <code>112</code>, <code>121</code>, <code>211</code>, <code>222</code>. On tire un billet au hasard et on considère :</p>
<ul>
  <li>$A_1$ : « le chiffre $1$ occupe la 1<sup>re</sup> place » ;</li>
  <li>$A_2$ : « le chiffre $1$ occupe la 2<sup>e</sup> place » ;</li>
  <li>$A_3$ : « le chiffre $1$ occupe la 3<sup>e</sup> place ».</li>
</ul>
<p>Vérifier que $A_1, A_2, A_3$ sont <strong>indépendants deux à deux</strong>, mais <strong>ne sont pas mutuellement indépendants</strong>.</p>`,
    hint: String.raw`<p>Calcule $\mathbb{P}(A_i)$, puis les 3 intersections doubles $\mathbb{P}(A_i \cap A_j)$, puis l’intersection triple $\mathbb{P}(A_1 \cap A_2 \cap A_3)$.</p>`,
    solution: String.raw`
<p>Tirage uniforme sur $4$ billets ($\Omega$ de cardinal $4$) :</p>
<ul>
  <li><strong>Probabilités individuelles :</strong> $A_1 = \{112, 121\}$, $A_2 = \{112, 211\}$, $A_3 = \{121, 211\}$, donc $\mathbb{P}(A_1) = \mathbb{P}(A_2) = \mathbb{P}(A_3) = \frac{2}{4} = \frac{1}{2}$.</li>
  <li><strong>Intersections 2 à 2 :</strong> $A_1 \cap A_2 = \{112\}$, $A_1 \cap A_3 = \{121\}$, $A_2 \cap A_3 = \{211\}$. Donc pour tous $i \ne j$ :
    $$\mathbb{P}(A_i \cap A_j) = \frac{1}{4} = \frac{1}{2} \times \frac{1}{2} = \mathbb{P}(A_i)\,\mathbb{P}(A_j)$$
    Les événements sont donc bien <strong>indépendants deux à deux</strong>.</li>
  <li><strong>Intersection triple :</strong> aucun billet ne vaut <code>111</code>, donc $A_1 \cap A_2 \cap A_3 = \emptyset$ :
    $$\mathbb{P}(A_1 \cap A_2 \cap A_3) = 0 \ne \frac{1}{8} = \mathbb{P}(A_1)\,\mathbb{P}(A_2)\,\mathbb{P}(A_3)$$
    Ils ne sont donc <strong>pas mutuellement indépendants</strong> !</li>
</ul>`
  },
  {
    id: 'td2_9',
    td: 'TD2',
    num: 9,
    title: 'Famille Potter : indépendance avec 2, 3 et n enfants',
    category: 'indep',
    categoryLabel: 'Indépendance',
    mode: 'Distanciel',
    statement: String.raw`
<p>La famille Potter comporte $2$ enfants. Les événements :</p>
<ul>
  <li>$A$ : « il y a deux enfants de sexes différents chez les Potter » ;</li>
  <li>$B$ : « la famille Potter a au plus une fille » ;</li>
</ul>
<p>sont-ils indépendants ? Même question si la famille comporte $3$ enfants. Généraliser à $n \ge 2$ enfants.</p>`,
    hint: String.raw`<p>Écris $\Omega = \{G, F\}^n$ ($2^n$ issues équiprobables). Calcule $\mathbb{P}(A)$, $\mathbb{P}(B)$ et $\mathbb{P}(A \cap B)$ puis compare $\mathbb{P}(A \cap B)$ à $\mathbb{P}(A)\mathbb{P}(B)$.</p>`,
    solution: String.raw`
<p><strong>Cas $n = 2$ :</strong> $\Omega = \{(G,G),(G,F),(F,G),(F,F)\}$ ($4$ issues).</p>
<ul>
  <li>$A = \{(G,F),(F,G)\} \Rightarrow \mathbb{P}(A) = \frac{2}{4} = \frac{1}{2}$.</li>
  <li>$B = \{(G,G),(G,F),(F,G)\} \Rightarrow \mathbb{P}(B) = \frac{3}{4}$.</li>
  <li>$A \cap B = A \Rightarrow \mathbb{P}(A \cap B) = \frac{2}{4} = \frac{1}{2}$.</li>
</ul>
<p>Comme $\mathbb{P}(A)\mathbb{P}(B) = \frac{3}{8} \ne \frac{1}{2} = \mathbb{P}(A \cap B)$, $A$ et $B$ <strong>ne sont pas indépendants</strong>.</p>

<p><strong>Cas $n = 3$ :</strong> $|\Omega| = 2^3 = 8$.</p>
<ul>
  <li>$\mathbb{P}(A) = 1 - \mathbb{P}(\{(G,G,G),(F,F,F)\}) = 1 - \frac{2}{8} = \frac{6}{8} = \frac{3}{4}$.</li>
  <li>$B$ = « $0$ ou $1$ fille » → $\mathbb{P}(B) = \frac{1 + 3}{8} = \frac{1}{2}$.</li>
  <li>$A \cap B$ = « exactement $1$ fille » (les $3$ garçons sont exclus de $A$) → $\mathbb{P}(A \cap B) = \frac{3}{8}$.</li>
</ul>
<p>On a $\mathbb{P}(A)\mathbb{P}(B) = \frac{3}{4} \times \frac{1}{2} = \frac{3}{8} = \mathbb{P}(A \cap B)$ → $A$ et $B$ <strong>sont indépendants</strong> !</p>

<p><strong>Généralisation ($n \ge 2$) :</strong> $\mathbb{P}(A) = 1 - \frac{2}{2^n}$, $\mathbb{P}(B) = \frac{1+n}{2^n}$, $\mathbb{P}(A\cap B) = \frac{n}{2^n}$.</p>
<p>$$\mathbb{P}(A)\mathbb{P}(B) = \mathbb{P}(A \cap B) \iff \left(1 - \frac{2}{2^n}\right)\frac{1+n}{2^n} = \frac{n}{2^n} \iff (2^n - 2)(1+n) = n\,2^n \iff 2^n = 2(n+1) \iff \mathbf{n = 3}$$</p>
<p><em>(Car $n=2$ donne $4 \ne 6$, $n=3$ donne $8 = 8$, et pour $n \ge 4$, $2^n > 2(n+1)$.)</em></p>`
  },

  /* ===================== TD2 : VARIABLES ALÉATOIRES ===================== */
  {
    id: 'td2_13',
    td: 'TD2',
    num: 13,
    title: 'Complémentaire d’une loi binomiale (Y = n − X)',
    category: 'va',
    categoryLabel: 'Variables aléatoires',
    mode: 'Distanciel',
    statement: String.raw`
<p>Soient $p \in\, ]0, 1[$ et $n \in \mathbb{N}^*$. On considère une variable aléatoire $X$ suivant une loi binomiale $\mathcal{B}(n, p)$. On pose $Y = n - X$. Quelle loi usuelle suit la variable aléatoire $Y$ ?</p>`,
    hint: String.raw`<p>Détermine d’abord les valeurs prises par $Y$, puis calcule $\mathbb{P}(Y = k) = \mathbb{P}(X = n - k)$ en utilisant la symétrie $\binom{n}{n-k} = \binom{n}{k}$.</p>`,
    solution: String.raw`
<p>Puisque $X$ prend ses valeurs dans $\{0, \dots, n\}$, $Y = n - X$ prend également ses valeurs dans $\{0, \dots, n\}$.</p>
<p>Pour tout $k \in \{0, \dots, n\}$ :</p>
<p>$$\mathbb{P}(Y = k) = \mathbb{P}(n - X = k) = \mathbb{P}(X = n - k) = \binom{n}{n-k}\,p^{n-k}\,(1-p)^{n-(n-k)}$$</p>
<p>Or $\binom{n}{n-k} = \binom{n}{k}$ et $n - (n-k) = k$, donc :</p>
<p>$$\mathbb{P}(Y = k) = \binom{n}{k}\,(1-p)^k\,p^{n-k}$$</p>
<p>Conclusion : $\mathbf{Y \sim \mathcal{B}(n,\ 1 - p)}$ (si $X$ compte les succès, $Y$ compte les échecs !). Et $\mathbb{E}(Y) = n(1-p)$.</p>`
  },
  {
    id: 'td2_16',
    td: 'TD2',
    num: 16,
    title: 'Modéliser des graines de maïs par une loi binomiale',
    category: 'va',
    categoryLabel: 'Variables aléatoires',
    mode: 'Distanciel',
    statement: String.raw`
<p>Chaque graine d’une variété de maïs pousse une fois semée avec une probabilité de $0{,}9$ (de façon indépendante entre les graines). On sème $20$ graines. Soit $X$ la variable aléatoire égale au nombre de graines qui vont pousser. Déterminer la loi de $X$ (et calculer en bonus $\mathbb{E}(X)$).</p>`,
    hint: String.raw`<p>Combien de répétitions indépendantes ? Quelle est la probabilité de succès $p$ à chaque graine ? Écris $X = X_1 + \dots + X_{20}$ avec $X_i \sim \mathcal{B}(0{,}9)$.</p>`,
    solution: String.raw`
<p>Pour chaque graine $i \in \{1, \dots, 20\}$, soit $X_i$ la variable de Bernoulli indiquant si la graine pousse ($X_i = 1$ avec proba $p = 0{,}9$, $X_i = 0$ avec proba $1 - p = 0{,}1$). Les $X_i$ sont <strong>mutuellement indépendantes</strong> et de même loi $\mathcal{B}(0{,}9)$.</p>
<p>Comme $X = X_1 + \dots + X_{20}$, la variable $X$ suit la <strong>loi binomiale</strong> $\mathbf{\mathcal{B}(20,\ 0{,}9)}$ :</p>
<p>$$\forall k \in \{0, 1, \dots, 20\}, \qquad \mathbb{P}(X = k) = \binom{20}{k}\,0{,}9^k\,0{,}1^{20-k}$$</p>
<p><strong>Bonus espérance :</strong> $\mathbb{E}(X) = np = 20 \times 0{,}9 = \mathbf{18}$ graines qui poussent en moyenne.</p>`
  }
];
