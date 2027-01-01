/* =========================================================
   Intégralité des feuilles TD1 (1–21) & TD2 (1–30) — 51 exos
   Les 16 exos prioritaires viennent de data/exercises.js.
   Ce fichier ajoute les 35 exercices restants et construit
   window.ALL_TD_DATA trié par (feuille, numéro).
   ========================================================= */

window.EXTRA_TD_DATA = [
  /* ===================== TD1 — UNIVERS Ω ===================== */
  {
    id: 'td1_2',
    td: 'TD1',
    num: 2,
    rubric: 'Univers Ω, ensemble des parties de Ω',
    status: 'bonus',
    title: 'Lancer un dé jusqu’au premier 6',
    category: 'univers',
    categoryLabel: 'Univers Ω',
    mode: 'Présentiel',
    statement: String.raw`<p>On lance un dé et on note le nombre de lancers nécessaires pour obtenir la première fois un $6$. Décrire l’univers $\Omega$ et l’ensemble des parties de l’univers $\mathcal{P}(\Omega)$.</p>`,
    hint: String.raw`<p>Le 6 peut arriver au 1<sup>er</sup> lancer, au 2<sup>e</sup>, au 3<sup>e</sup>… ou arbitrairement tard : $\Omega$ est donc infini dénombrable (il ne contient pas $0$).</p>`,
    solution: String.raw`
<p><strong>Univers :</strong> $\Omega = \mathbb{N}^* = \{1, 2, 3, \dots\}$ (infini dénombrable).</p>
<p><strong>Ensemble des parties :</strong> $\mathcal{P}(\Omega) = \mathcal{P}(\mathbb{N}^*)$, l’ensemble de tous les sous-ensembles de $\mathbb{N}^*$. Par exemple, l’événement $\{1, 2, 3, 4\}$ correspond à « obtenir un $6$ pour la première fois au cours des $4$ premiers lancers ».</p>`
  },
  {
    id: 'td1_3',
    td: 'TD1',
    num: 3,
    rubric: 'Univers Ω, ensemble des parties de Ω',
    status: 'bonus',
    title: 'Temps d’attente d’un bus (univers continu)',
    category: 'univers',
    categoryLabel: 'Univers Ω',
    mode: 'Présentiel',
    statement: String.raw`<p>On note le temps d’attente en minutes d’un bus qui met au plus $4$ minutes pour arriver. Décrire l’univers $\Omega$ et l’ensemble des parties de l’univers.</p>`,
    hint: String.raw`<p>Le temps d’attente est une grandeur continue comprise entre $0$ et $4$ minutes incluses.</p>`,
    solution: String.raw`
<p><strong>Univers :</strong> $\Omega = [0, 4]$ (intervalle réel, infini non dénombrable).</p>
<p><strong>Ensemble des parties :</strong> $\mathcal{P}([0, 4])$. En pratique, les événements considérés sont des intervalles ou des réunions finies ou dénombrables d’intervalles, par exemple $[0, 1]$ (« le bus arrive durant la 1<sup>re</sup> minute ») ou $[0, 1] \cup [3, 4]$.</p>`
  },

  /* ===================== TD1 — ÉVÉNEMENTS ===================== */
  {
    id: 'td1_6',
    td: 'TD1',
    num: 6,
    rubric: 'Évènements, opérations ensemblistes',
    status: 'bonus',
    title: 'n lancers de pile ou face (événements Bᵢ)',
    category: 'univers',
    categoryLabel: 'Événements',
    mode: 'Présentiel',
    statement: String.raw`
<p>Soit $n \ge 2$ un entier. On tire à pile ou face $n$ fois.</p>
<ol>
  <li>Donner une représentation de l’univers $\Omega$.</li>
  <li>Écrire l’événement $A$ = « pile n’a pas été obtenu lors des $2$ premiers lancers » comme sous-ensemble de $\Omega$.</li>
  <li>Pour $i \in \{1, \dots, n\}$, décrire les éléments de $B_i$ = « le résultat du $i$-ième lancer est pile ».</li>
  <li>Écrire $A$ à l’aide des événements $B_i$.</li>
  <li>Écrire $G$ = « la pièce est tombée au moins une fois sur pile » à l’aide des $B_i$.</li>
  <li>Écrire $H$ = « la pièce est tombée au moins deux fois sur pile » à l’aide des $B_i$.</li>
</ol>`,
    hint: String.raw`<p>Utilise $P$ et $F$ pour coder les $n$-uplets. Pour « au moins une fois », pense à l’union $\bigcup$ ; pour « au moins deux fois », pense à l’union des intersections $B_i \cap B_j$ ($i < j$).</p>`,
    solution: String.raw`
<ol>
  <li>$\Omega = \{P, F\}^n = \{(a_1, \dots, a_n) : \forall i,\ a_i \in \{P, F\}\}$.</li>
  <li>$A = \{(F, F, a_3, \dots, a_n) : a_3, \dots, a_n \in \{P, F\}\}$.</li>
  <li>$B_i = \{(a_1, \dots, a_n) \in \Omega : a_i = P\}$.</li>
  <li>$A = \overline{B_1} \cap \overline{B_2}$.</li>
  <li>$G = \bigcup_{i=1}^n B_i$.</li>
  <li>Forme simple : $H = \bigcup_{1 \le i < j \le n} (B_i \cap B_j)$ <em>(équivalent à $G \cap \overline{\bigcup_{i=1}^n (B_i \cap \bigcap_{j \ne i} \overline{B_j})}$)</em>.</li>
</ol>`
  },

  /* ===================== TD1 — DÉNOMBREMENT ===================== */
  {
    id: 'td1_8',
    td: 'TD1',
    num: 8,
    rubric: 'Dénombrement',
    status: 'bonus',
    title: 'Ranger 5 craies de couleur dans 3 boîtes',
    category: 'denombrement',
    categoryLabel: 'Dénombrement',
    mode: 'Présentiel',
    statement: String.raw`
<p>On dispose de trois boîtes (distinctes) et de cinq craies de couleur : bleue, rouge, jaune, verte et orange.</p>
<ol>
  <li>De combien de façons distinctes peut-on ranger les cinq craies dans les trois boîtes ?</li>
  <li>Même question en laissant l’une des boîtes vides (on précisera « au moins une » et « exactement une »).</li>
  <li>Même question si la bleue et la rouge sont rangées ensemble.</li>
  <li>Même question si la bleue et la rouge sont rangées ensemble, mais seules.</li>
</ol>`,
    hint: String.raw`<p>Pour chaque craie, choisis la boîte dans laquelle elle va : c’est une application de l’ensemble des $5$ craies vers les $3$ boîtes. Attention aux doublons quand deux boîtes sont vides en Q2 !</p>`,
    solution: String.raw`
<ol>
  <li>Chaque craie a $3$ choix de boîte (répétitions autorisées) : $3^5 = \mathbf{243}$ rangements.</li>
  <li><ul>
    <li><strong>Si on autorise au moins une boîte vide</strong> (i.e. toutes les craies tiennent dans 2 boîtes) : $3 \times 2^5 - 3 = 96 - 3 = \mathbf{93}$ (les $3$ rangements où tout va dans une seule boîte sont comptés 2 fois dans $3 \times 2^5$, on retire donc $3$).</li>
    <li><strong>Si exactement une boîte est vide</strong> : on choisit la boîte vide ($3$ choix), on place les $5$ craies dans les $2$ autres ($2^5 = 32$) et on retire les $2$ cas où tout va dans une seule de ces $2$ boîtes → $3 \times (2^5 - 2) = \mathbf{90}$.</li>
  </ul></li>
  <li><strong>Bleue et rouge ensemble :</strong> on colle les craies bleue et rouge en $1$ seul bloc → $4$ objets à ranger dans $3$ boîtes → $3^4 = \mathbf{81}$.</li>
  <li><strong>Bleue et rouge ensemble et seules :</strong> on choisit leur boîte ($3$ choix), puis les $3$ autres craies vont dans les $2$ boîtes restantes ($2^3 = 8$ choix) → $3 \times 2^3 = \mathbf{24}$.</li>
</ol>`
  },
  {
    id: 'td1_9',
    td: 'TD1',
    num: 9,
    rubric: 'Dénombrement',
    status: 'bonus',
    title: 'Constituer une équipe de football (11 postes)',
    category: 'denombrement',
    categoryLabel: 'Dénombrement',
    mode: 'Présentiel',
    statement: String.raw`
<p>Pour constituer une équipe de football ($11$ joueurs à des postes distincts), on a le choix entre $20$ postulants.</p>
<ol>
  <li>En supposant chaque joueur polyvalent (il peut jouer à tous les postes), combien peut-on constituer d’équipes différentes (i.e. qui joue à quel poste) ?</li>
  <li>Si parmi les $20$ postulants, $17$ sont joueurs de champ et $3$ sont gardiens, combien d’équipes distinctes peut-on constituer ?</li>
</ol>`,
    hint: String.raw`<p>Comme on distingue « qui joue à quel poste », l’ordre compte et un joueur ne peut pas occuper deux postes : c’est un arrangement $A_n^k$.</p>`,
    solution: String.raw`
<ol>
  <li>On choisit une liste ordonnée de $11$ joueurs distincts parmi $20$ :
    $$A_{20}^{11} = \frac{20!}{9!} = 20 \times 19 \times \cdots \times 10$$</li>
  <li>On choisit d’abord le gardien ($3$ choix), puis les $10$ joueurs de champ ordonnés parmi $17$ ($A_{17}^{10}$) :
    $$3 \times A_{17}^{10} = 3 \times \frac{17!}{7!} = 3 \times 17 \times 16 \times \cdots \times 8$$</li>
</ol>`
  },

  /* ===================== TD1 — PROBABILITÉS FINIES ===================== */
  {
    id: 'td1_12',
    td: 'TD1',
    num: 12,
    rubric: 'Probabilités finies',
    status: 'bonus',
    title: 'Formule de Poincaré à 3 événements',
    category: 'probas',
    categoryLabel: 'Probas finies',
    mode: 'Distanciel',
    statement: String.raw`<p>Soient $A, B$ et $C$ trois événements. Exprimer $\mathbb{P}(A \cup B \cup C)$ en fonction des probabilités de $A, B, C$ et de leurs intersections (et justifier à partir du cas à $2$ événements).</p>`,
    hint: String.raw`<p>Écris $A \cup B \cup C = (A \cup B) \cup C$, applique Poincaré à $2$ événements, puis utilise la distributivité $(A \cup B) \cap C = (A \cap C) \cup (B \cap C)$.</p>`,
    solution: String.raw`
<p>En regroupant $(A \cup B) \cup C$ et en appliquant deux fois la formule de Poincaré :</p>
$$\begin{aligned}
\mathbb{P}(A \cup B \cup C) &= \mathbb{P}((A \cup B) \cup C) \\
&= \mathbb{P}(A \cup B) + \mathbb{P}(C) - \mathbb{P}((A \cup B) \cap C) \\
&= \mathbb{P}(A) + \mathbb{P}(B) - \mathbb{P}(A \cap B) + \mathbb{P}(C) - \mathbb{P}((A \cap C) \cup (B \cap C)) \\
&= \mathbb{P}(A) + \mathbb{P}(B) + \mathbb{P}(C) - \mathbb{P}(A \cap B) - \big[\mathbb{P}(A \cap C) + \mathbb{P}(B \cap C) - \mathbb{P}(A \cap B \cap C)\big] \\
&= \mathbf{\mathbb{P}(A) + \mathbb{P}(B) + \mathbb{P}(C) - \mathbb{P}(A \cap B) - \mathbb{P}(A \cap C) - \mathbb{P}(B \cap C) + \mathbb{P}(A \cap B \cap C)}
\end{aligned}$$`
  },
  {
    id: 'td1_13',
    td: 'TD1',
    num: 13,
    rubric: 'Probabilités finies',
    status: 'bonus',
    title: 'Dé truqué (pairs deux fois plus probables)',
    category: 'probas',
    categoryLabel: 'Probas finies',
    mode: 'Distanciel',
    statement: String.raw`
<p>On lance un dé truqué tel que les numéros pairs (tous équiprobables entre eux) sont deux fois plus probables que les numéros impairs (tous équiprobables entre eux).</p>
<ol>
  <li>Décrire $\Omega$ puis calculer la probabilité de chaque événement élémentaire.</li>
  <li>On lance deux dés truqués identiques de façon indépendante. Décrire $\Omega$ puis calculer la probabilité de $A$ : « la somme des deux résultats est égale à $4$ ».</li>
</ol>`,
    hint: String.raw`<p>Pose $p_i$ la proba d’un impair et $p_p = 2p_i$ celle d’un pair, puis utilise $\mathbb{P}(\Omega) = 1$ pour trouver $p_i$ et $p_p$.</p>`,
    solution: String.raw`
<ol>
  <li>$\Omega = \{1, 2, 3, 4, 5, 6\}$. On a $3$ impairs et $3$ pairs avec $p_p = 2p_i$ :
    $$3p_i + 3p_p = 1 \implies 3p_i + 6p_i = 9p_i = 1 \implies p_i = \mathbf{\frac{1}{9}},\quad p_p = \mathbf{\frac{2}{9}}$$
    Donc $\mathbb{P}(\{1\})=\mathbb{P}(\{3\})=\mathbb{P}(\{5\})=\frac{1}{9}$ et $\mathbb{P}(\{2\})=\mathbb{P}(\{4\})=\mathbb{P}(\{6\})=\frac{2}{9}$.</li>
  <li>Pour deux lancers : $\Omega = \{1, 2, 3, 4, 5, 6\}^2$. L’événement $A$ s’écrit $A = \{(1,3),\ (3,1),\ (2,2)\}$. Par indépendance :
    <ul>
      <li>$\mathbb{P}(\{(1,3)\}) = \mathbb{P}(\{(3,1)\}) = \frac{1}{9} \times \frac{1}{9} = \frac{1}{81}$</li>
      <li>$\mathbb{P}(\{(2,2)\}) = \frac{2}{9} \times \frac{2}{9} = \frac{4}{81}$</li>
    </ul>
    Finalement, $\mathbb{P}(A) = \frac{1}{81} + \frac{1}{81} + \frac{4}{81} = \frac{6}{81} = \mathbf{\frac{2}{27}}$.</li>
</ol>`
  },
  {
    id: 'td1_15',
    td: 'TD1',
    num: 15,
    rubric: 'Probabilités finies',
    status: 'bonus',
    title: 'Manipulations de complémentaires (A et B)',
    category: 'probas',
    categoryLabel: 'Probas finies',
    mode: 'Distanciel',
    statement: String.raw`
<p>Soient $A$ et $B$ deux événements vérifiant : $\mathbb{P}(\overline{A}) = 0{,}6$, $\mathbb{P}(\overline{B}) = 0{,}7$ et $\mathbb{P}(\overline{A} \cap \overline{B}) = 0{,}55$.</p>
<ol>
  <li>Calculer $\mathbb{P}(A \cup B)$ et $\mathbb{P}(A \cap B)$.</li>
  <li>Calculer la probabilité que $A$ se réalise mais pas $B$.</li>
  <li>Calculer la probabilité que $A$ se réalise ou que $B$ ne se réalise pas.</li>
</ol>`,
    hint: String.raw`<p>Utilise la loi de De Morgan : $\overline{A} \cap \overline{B} = \overline{A \cup B}$, puis Poincaré pour retrouver $\mathbb{P}(A \cap B)$.</p>`,
    solution: String.raw`
<p>On a d’abord $\mathbb{P}(A) = 1 - 0{,}6 = 0{,}4$ et $\mathbb{P}(B) = 1 - 0{,}7 = 0{,}3$.</p>
<ol>
  <li>Par De Morgan, $\overline{A \cup B} = \overline{A} \cap \overline{B}$, donc $\mathbb{P}(A \cup B) = 1 - \mathbb{P}(\overline{A} \cap \overline{B}) = 1 - 0{,}55 = \mathbf{0{,}45}$.<br/>
    Par Poincaré, $\mathbb{P}(A \cap B) = \mathbb{P}(A) + \mathbb{P}(B) - \mathbb{P}(A \cup B) = 0{,}4 + 0{,}3 - 0{,}45 = \mathbf{0{,}25}$.</li>
  <li>$\mathbb{P}(A \cap \overline{B}) = \mathbb{P}(A) - \mathbb{P}(A \cap B) = 0{,}4 - 0{,}25 = \mathbf{0{,}15}$.</li>
  <li>Par Poincaré : $\mathbb{P}(A \cup \overline{B}) = \mathbb{P}(A) + \mathbb{P}(\overline{B}) - \mathbb{P}(A \cap \overline{B}) = 0{,}4 + 0{,}7 - 0{,}15 = \mathbf{0{,}95}$.</li>
</ol>`
  },
  {
    id: 'td1_18',
    td: 'TD1',
    num: 18,
    rubric: 'Probabilités finies',
    status: 'bonus',
    title: 'Groupe mixte dans une assemblée (14 H, 10 F)',
    category: 'probas',
    categoryLabel: 'Probas finies',
    mode: 'Distanciel',
    statement: String.raw`
<p>Une assemblée de $24$ personnes comprend $14$ hommes et $10$ femmes. On choisit au hasard un groupe de $n$ individus ($1 \le n \le 24$).</p>
<ol>
  <li>Quelle est la probabilité que ce groupe contienne au moins une femme et un homme ?</li>
  <li>Quelle est la plus petite valeur de l’entier $n$ telle que cette probabilité soit supérieure ou égale à $0{,}9$ ?</li>
</ol>`,
    hint: String.raw`<p>Passe au complémentaire : « n’avoir que des femmes » ou « n’avoir que des hommes » (deux événements disjoints). Pour Q2, teste les petites valeurs de $n$ ($n=3, 4, 5$).</p>`,
    solution: String.raw`
<ol>
  <li>Le nombre total de groupes de $n$ personnes est $\binom{24}{n}$. Les deux cas contraires (« uniquement des femmes » et « uniquement des hommes ») sont disjoints :
    $$p_n = 1 - \frac{\binom{10}{n} + \binom{14}{n}}{\binom{24}{n}}$$
    <em>(avec la convention $\binom{k}{n} = 0$ si $n > k$).</em></li>
  <li>On évalue $p_n$ pour les premières valeurs de $n$ :
    <ul>
      <li>$n = 3$ : $p_3 = 1 - \dfrac{120 + 364}{2\,024} = 1 - \dfrac{484}{2\,024} \approx 0{,}761 < 0{,}9$</li>
      <li>$n = 4$ : $p_4 = 1 - \dfrac{210 + 1\,001}{10\,626} = 1 - \dfrac{1\,211}{10\,626} \approx 0{,}886 < 0{,}9$</li>
      <li>$n = 5$ : $p_5 = 1 - \dfrac{252 + 2\,002}{42\,504} = 1 - \dfrac{2\,254}{42\,504} \approx \mathbf{0{,}947 \ge 0{,}9}$</li>
    </ul>
    Comme $p_n$ est croissante avec $n$, la plus petite valeur cherchée est $\mathbf{n = 5}$.</li>
</ol>`
  },
  {
    id: 'td1_19',
    td: 'TD1',
    num: 19,
    rubric: 'Probabilités finies',
    status: 'bonus',
    title: '6 personnes dans 3 voitures (2 par voiture)',
    category: 'probas',
    categoryLabel: 'Probas finies',
    mode: 'Distanciel',
    statement: String.raw`
<p>$6$ personnes doivent prendre place dans $3$ voitures pouvant chacune recevoir de $0$ à $6$ passagers. Chaque personne choisit un véhicule au hasard (équiprobable et indépendant).</p>
<ol>
  <li>Décrire $\Omega$.</li>
  <li>Quelle est la probabilité que dans chaque voiture montent exactement $2$ personnes ?</li>
</ol>`,
    hint: String.raw`<p>Pour compter les cas favorables, choisis les $2$ personnes allant dans $V_1$ parmi $6$, puis les $2$ allant dans $V_2$ parmi les $4$ restantes.</p>`,
    solution: String.raw`
<ol>
  <li>Soient $V_1, V_2, V_3$ les $3$ véhicules : $\Omega = \{V_1, V_2, V_3\}^6$, muni de la probabilité uniforme, donc $|\Omega| = 3^6 = \mathbf{729}$.</li>
  <li>On choisit les $2$ passagers de $V_1$ ($\binom{6}{2} = 15$ choix), puis les $2$ passagers de $V_2$ parmi les $4$ restants ($\binom{4}{2} = 6$ choix), et les $2$ derniers vont dans $V_3$ ($1$ choix) :
    $$|A| = \binom{6}{2}\binom{4}{2} = 15 \times 6 = 90$$
    Donc $\mathbb{P}(A) = \dfrac{90}{729} = \mathbf{\dfrac{10}{81}} \approx 0{,}123$.</li>
</ol>`
  },
  {
    id: 'td1_20',
    td: 'TD1',
    num: 20,
    rubric: 'Probabilités finies',
    status: 'bonus',
    title: 'N tirages avec remise parmi n boules (Poincaré)',
    category: 'probas',
    categoryLabel: 'Probas finies',
    mode: 'Distanciel',
    statement: String.raw`
<p>Une urne contient $n$ boules numérotées de $1$ à $n$ ($n \ge 3$). On extrait successivement <strong>avec remise</strong> $N$ boules ($N \ge 1$).</p>
<ol>
  <li>Décrire l’univers $\Omega$.</li>
  <li>Quelle est la probabilité d’avoir obtenu au moins $2$ numéros distincts ?</li>
  <li>Quelle est la probabilité d’avoir obtenu au moins une fois chacune des boules $1$, $2$ et $3$ ?</li>
</ol>`,
    hint: String.raw`<p>Pour Q3, note $A_i$ = « la boule $i$ sort au moins une fois », puis calcule $\mathbb{P}(\overline{A_1 \cap A_2 \cap A_3}) = \mathbb{P}(\overline{A_1} \cup \overline{A_2} \cup \overline{A_3})$ avec Poincaré à 3 événements !</p>`,
    solution: String.raw`
<ol>
  <li>$\Omega = \{1, \dots, n\}^N$ muni de la probabilité uniforme : $|\Omega| = n^N$.</li>
  <li>Le contraire de $A$ (« au moins $2$ numéros distincts ») est $\overline{A}$ (« tirer $N$ fois le même numéro »), de cardinal $n$. Donc :
    $$\mathbb{P}(A) = 1 - \frac{n}{n^N} = \mathbf{1 - \frac{1}{n^{N-1}}}$$</li>
  <li>Pour $i \in \{1, 2, 3\}$, notons $A_i$ = « le numéro $i$ est obtenu au moins une fois ». Alors $\overline{A_i}$ = « le numéro $i$ ne sort jamais » ($\mathbb{P}(\overline{A_i}) = \left(\frac{n-1}{n}\right)^N$), $\overline{A_i} \cap \overline{A_j}$ = « ni $i$ ni $j$ ne sort » ($\left(\frac{n-2}{n}\right)^N$), et $\overline{A_1} \cap \overline{A_2} \cap \overline{A_3}$ ($\left(\frac{n-3}{n}\right)^N$). Par De Morgan et Poincaré :
    $$\mathbb{P}(A_1 \cap A_2 \cap A_3) = 1 - \mathbb{P}(\overline{A_1} \cup \overline{A_2} \cup \overline{A_3}) = \mathbf{1 - 3\frac{(n-1)^N}{n^N} + 3\frac{(n-2)^N}{n^N} - \frac{(n-3)^N}{n^N}}$$</li>
</ol>`
  },
  {
    id: 'td1_21',
    td: 'TD1',
    num: 21,
    rubric: 'Probabilités finies',
    status: 'bonus',
    title: 'Paradoxe du Duc de Toscane (Galilée — 3 dés)',
    category: 'probas',
    categoryLabel: 'Probas finies',
    mode: 'Distanciel',
    statement: String.raw`<p>« Pourquoi, quand on effectue trois lancers de dé indépendants, obtient-on plus souvent la somme $10$ que la somme $9$, bien que chacune s’obtienne de $6$ manières (sans tenir compte de l’ordre) ? »</p>`,
    hint: String.raw`<p>Liste les 6 triplets non ordonnés donnant $10$ et les 6 donnant $9$, puis compte le nombre de permutations de chacun ($6$ si tous distincts, $3$ si une paire, $1$ si triplet identique).</p>`,
    solution: String.raw`
<p>$\Omega = \{1, \dots, 6\}^3$ ($|\Omega| = 6^3 = 216$ issues équiprobables). L’erreur vient du fait que les $6$ décompositions n’ont pas toutes le même nombre de permutations :</p>
<ul>
  <li><strong>Somme $10$ ($S_{10}$) :</strong>
    <ul>
      <li>3 chiffres distincts ($3! = 6$ permutations chacun) : $(1,3,6),\ (1,4,5),\ (2,3,5)$ → $3 \times 6 = 18$.</li>
      <li>2 chiffres identiques ($3$ permutations chacun) : $(2,4,4),\ (2,2,6),\ (3,3,4)$ → $3 \times 3 = 9$.</li>
    </ul>
    Total : $|S_{10}| = 18 + 9 = \mathbf{27} \implies \mathbb{P}(S_{10}) = \dfrac{27}{216} = \dfrac{1}{8}$.</li>
  <li><strong>Somme $9$ ($S_9$) :</strong>
    <ul>
      <li>3 chiffres distincts ($6$ chacun) : $(1,2,6),\ (1,3,5),\ (2,3,4)$ → $3 \times 6 = 18$.</li>
      <li>2 chiffres identiques ($3$ chacun) : $(1,4,4),\ (2,2,5)$ → $2 \times 3 = 6$.</li>
      <li>3 chiffres identiques ($1$ permutation) : $(3,3,3)$ → $1$.</li>
    </ul>
    Total : $|S_9| = 18 + 6 + 1 = \mathbf{25} \implies \mathbb{P}(S_9) = \dfrac{25}{216}$.</li>
</ul>
<p>Donc $\mathbb{P}(S_9) = \frac{25}{216} < \frac{27}{216} = \mathbb{P}(S_{10})$.</p>`
  },

  /* ===================== TD2 — PROBABILITÉS CONDITIONNELLES ===================== */
  {
    id: 'td2_1',
    td: 'TD2',
    num: 1,
    rubric: 'Probabilités conditionnelles',
    status: 'bonus',
    title: 'Paradoxe de Monty Hall (Exo de cours)',
    category: 'cond',
    categoryLabel: 'Conditionnement',
    mode: 'Distanciel',
    statement: String.raw`
<p>Face à $3$ portes ($1$ voiture, $2$ chèvres), vous choisissez la porte n°$1$. Le présentateur (qui sait où est la voiture) ouvre une autre porte contenant une chèvre, disons la n°$3$, et vous demande : « désirez-vous changer pour la porte n°$2$ ? »</p>
<ol>
  <li>Avant l’ouverture, quelle est la probabilité que la voiture soit derrière la porte 1 ? 2 ? 3 ?</li>
  <li>Calculer la probabilité que le présentateur ouvre la porte n°$3$ (sachant votre choix initial n°$1$).</li>
  <li>En déduire les probabilités conditionnelles que la voiture soit derrière les portes 1, 2 et 3 sachant que la n°$3$ a été ouverte. Faut-il changer ?</li>
</ol>`,
    hint: String.raw`<p>Applique la formule des probabilités totales pour trouver $\mathbb{P}(O_3)$, puis la formule de Bayes pour $\mathbb{P}(V_1 \mid O_3)$ et $\mathbb{P}(V_2 \mid O_3)$.</p>`,
    solution: String.raw`
<p>Notons $V_i$ = « la voiture est derrière la porte $i$ » et $O_3$ = « le présentateur ouvre la porte $3$ ».</p>
<ol>
  <li>Initialement : $\mathbb{P}(V_1) = \mathbb{P}(V_2) = \mathbb{P}(V_3) = \frac{1}{3}$.</li>
  <li>Si la voiture est en $1$, le présentateur choisit au hasard entre $2$ et $3$ ($\mathbb{P}(O_3|V_1) = \frac{1}{2}$). Si elle est en $2$, il est obligé d’ouvrir la $3$ ($\mathbb{P}(O_3|V_2) = 1$). Si elle est en $3$, il ne peut pas l’ouvrir ($\mathbb{P}(O_3|V_3) = 0$). Par probabilités totales :
    $$\mathbb{P}(O_3) = \frac{1}{2}\cdot\frac{1}{3} + 1\cdot\frac{1}{3} + 0\cdot\frac{1}{3} = \mathbf{\frac{1}{2}}$$</li>
  <li>Par formule de Bayes :
    <ul>
      <li>$\mathbb{P}(V_1 \mid O_3) = \dfrac{\frac{1}{2}\cdot\frac{1}{3}}{\frac{1}{2}} = \mathbf{\dfrac{1}{3}}$</li>
      <li>$\mathbb{P}(V_2 \mid O_3) = \dfrac{1\cdot\frac{1}{3}}{\frac{1}{2}} = \mathbf{\dfrac{2}{3}}$</li>
      <li>$\mathbb{P}(V_3 \mid O_3) = \mathbf{0}$</li>
    </ul>
    <strong>Oui, il faut absolument changer !</strong> On double ses chances de gagner ($\frac{2}{3}$ au lieu de $\frac{1}{3}$).</li>
</ol>`
  },
  {
    id: 'td2_5',
    td: 'TD2',
    num: 5,
    rubric: 'Probabilités conditionnelles',
    status: 'bonus',
    title: 'Le professeur qui oublie ses clés (suite récurrente)',
    category: 'cond',
    categoryLabel: 'Conditionnement',
    mode: 'Distanciel',
    statement: String.raw`
<p>On note $E_n$ = « le jour $n$, le professeur oublie ses clés », $P_n = \mathbb{P}(E_n)$ et $Q_n = \mathbb{P}(\overline{E_n})$. On donne $P_1 = a$ et :</p>
<ul>
  <li>s’il oublie ses clés le jour $n$, il les oublie le jour $n+1$ avec proba $\frac{1}{10}$ ;</li>
  <li>s’il ne les oublie pas le jour $n$, il les oublie le jour $n+1$ avec proba $\frac{4}{10}$.</li>
</ul>
<ol>
  <li>Montrer que $P_{n+1} = \frac{1}{10}P_n + \frac{4}{10}Q_n$.</li>
  <li>En déduire une relation entre $P_{n+1}$ et $P_n$.</li>
  <li>Exprimer $P_n$ en fonction de $n$ et $a$.</li>
  <li>Que vaut $\lim_{n\to+\infty} P_n$ ? Interpréter.</li>
</ol>`,
    hint: String.raw`<p>Pour Q3, cherche le point fixe $\ell$ tel que $\ell = \frac{4}{10} - \frac{3}{10}\ell$, puis montre que $(P_n - \ell)$ est géométrique de raison $-\frac{3}{10}$.</p>`,
    solution: String.raw`
<ol>
  <li>$(E_n, \overline{E_n})$ forme une partition de $\Omega$. Par la formule des probabilités totales :
    $$P_{n+1} = \mathbb{P}(E_{n+1}|E_n)\mathbb{P}(E_n) + \mathbb{P}(E_{n+1}|\overline{E_n})\mathbb{P}(\overline{E_n}) = \frac{1}{10}P_n + \frac{4}{10}Q_n$$</li>
  <li>Comme $Q_n = 1 - P_n$ :
    $$P_{n+1} = \frac{1}{10}P_n + \frac{4}{10}(1 - P_n) = \mathbf{\frac{4}{10} - \frac{3}{10}P_n}$$</li>
  <li>Point fixe : $\ell = \frac{4}{10} - \frac{3}{10}\ell \iff \frac{13}{10}\ell = \frac{4}{10} \iff \ell = \frac{4}{13}$. La suite $u_n = P_n - \frac{4}{13}$ vérifie $u_{n+1} = -\frac{3}{10}u_n$, donc :
    $$P_n = \mathbf{\frac{4}{13} + \left(-\frac{3}{10}\right)^{n-1}\!\left(a - \frac{4}{13}\right)}$$</li>
  <li>Puisque $\left|-\frac{3}{10}\right| < 1$, $\left(-\frac{3}{10}\right)^{n-1} \to 0$, donc $\lim_{n\to+\infty} P_n = \mathbf{\dfrac{4}{13} \approx 0{,}31}$. Quelle que soit sa probabilité d’oubli initiale $a$, sur le long terme le professeur oublie ses clés près d’un jour sur trois.</li>
</ol>`
  },

  /* ===================== TD2 — INDÉPENDANCE ===================== */
  {
    id: 'td2_6',
    td: 'TD2',
    num: 6,
    rubric: 'Indépendance',
    status: 'bonus',
    title: 'Tester l’indépendance (rappel TD1 Exo 15)',
    category: 'indep',
    categoryLabel: 'Indépendance',
    mode: 'Distanciel',
    statement: String.raw`
<p>On reprend les données de l’exercice 15 du TD1 : $\mathbb{P}(\overline{A}) = 0{,}6$, $\mathbb{P}(\overline{B}) = 0{,}7$ et $\mathbb{P}(\overline{A} \cap \overline{B}) = 0{,}55$.</p>
<ol>
  <li>Calculer $\mathbb{P}(A \cap B)$.</li>
  <li>En déduire que $A$ et $B$ ne sont pas indépendants.</li>
</ol>`,
    hint: String.raw`<p>Compare $\mathbb{P}(A \cap B)$ avec $\mathbb{P}(A)\mathbb{P}(B)$.</p>`,
    solution: String.raw`
<ol>
  <li>$\mathbb{P}(A) = 0{,}4$, $\mathbb{P}(B) = 0{,}3$, $\mathbb{P}(A \cup B) = 1 - 0{,}55 = 0{,}45$. Par Poincaré :
    $$\mathbb{P}(A \cap B) = 0{,}4 + 0{,}3 - 0{,}45 = \mathbf{0{,}25}$$</li>
  <li>$\mathbb{P}(A)\mathbb{P}(B) = 0{,}4 \times 0{,}3 = 0{,}12 \ne 0{,}25 = \mathbb{P}(A \cap B)$. Donc $A$ et $B$ <strong>ne sont pas indépendants</strong>.</li>
</ol>`
  },
  {
    id: 'td2_8',
    td: 'TD2',
    num: 8,
    rubric: 'Indépendance',
    status: 'bonus',
    title: 'Roi et pique dans un jeu de 52 cartes',
    category: 'indep',
    categoryLabel: 'Indépendance',
    mode: 'Distanciel',
    statement: String.raw`
<p>Dans un jeu de $52$ cartes ($4$ couleurs $\times$ $13$ valeurs), on tire une carte au hasard.</p>
<ol>
  <li>Les événements $A$ = « tirer un roi » et $B$ = « tirer un pique » sont-ils indépendants ?</li>
  <li>Quelle est la probabilité de « tirer un roi ou un pique » ?</li>
</ol>`,
    hint: String.raw`<p>Vérifie $\mathbb{P}(A \cap B) = \mathbb{P}(A)\mathbb{P}(B)$, puis applique Poincaré pour $\mathbb{P}(A \cup B)$.</p>`,
    solution: String.raw`
<ol>
  <li>$\mathbb{P}(A) = \frac{4}{52} = \frac{1}{13}$, $\mathbb{P}(B) = \frac{13}{52} = \frac{1}{4}$, et $A \cap B$ = « roi de pique » donc $\mathbb{P}(A \cap B) = \frac{1}{52}$.
    <p>Or $\mathbb{P}(A)\mathbb{P}(B) = \frac{1}{13} \times \frac{1}{4} = \frac{1}{52} = \mathbb{P}(A \cap B)$ : les événements sont donc <strong>indépendants</strong>.</p></li>
  <li>Par Poincaré : $\mathbb{P}(A \cup B) = \frac{1}{13} + \frac{1}{4} - \frac{1}{52} = \frac{4 + 13 - 1}{52} = \frac{16}{52} = \mathbf{\dfrac{4}{13}}$.</li>
</ol>`
  },
  {
    id: 'td2_10',
    td: 'TD2',
    num: 10,
    rubric: 'Indépendance',
    status: 'bonus',
    title: 'Jeu à 3 joueurs A, B, C à tour de rôle',
    category: 'indep',
    categoryLabel: 'Indépendance',
    mode: 'Distanciel',
    statement: String.raw`
<p>Trois personnes $A, B, C$ lancent à tour de rôle ($A$, puis $B$, puis $C$, puis $A$…) une même pièce de probabilité de pile $p \in\, ]0, 1[$. Le premier à obtenir pile gagne et la partie s’arrête. On note $A_n$ (resp. $B_n, C_n$) = « $A$ (resp. $B, C$) gagne lors du $n$-ième lancer ».</p>
<ol>
  <li>Décrire $\Omega$.</li>
  <li>Calculer $\mathbb{P}(A_1)$, $\mathbb{P}(B_2)$ et $\mathbb{P}(C_3)$.</li>
  <li>$A_1$ et $B_2$ sont-ils indépendants ?</li>
  <li>En discutant suivant $n \bmod 3$, calculer $\mathbb{P}(A_n)$, $\mathbb{P}(B_n)$ et $\mathbb{P}(C_n)$.</li>
  <li>Quelle est la probabilité qu’il y ait un vainqueur ?</li>
</ol>`,
    hint: String.raw`<p>Deux joueurs ne peuvent pas gagner lors de la même partie : $A_1 \cap B_2 = \emptyset$ ! Et pour Q5, le contraire d’avoir un vainqueur est d’obtenir une infinité de faces.</p>`,
    solution: String.raw`
<ol>
  <li>Si $n$ désigne le numéro du lancer gagnant, $\Omega = \mathbb{N}^*$ (ou $\{P, F\}^{\mathbb{N}^*}$ si on décrit la suite infinie de lancers).</li>
  <li>$\mathbb{P}(A_1) = p$ ; $\mathbb{P}(B_2) = (1-p)p$ ; $\mathbb{P}(C_3) = (1-p)^2 p$.</li>
  <li><strong>Non !</strong> $A_1$ et $B_2$ sont incompatibles ($\mathbb{P}(A_1 \cap B_2) = 0$) alors que $\mathbb{P}(A_1)\mathbb{P}(B_2) = p^2(1-p) > 0$.</li>
  <li>Soit $k \in \mathbb{N}$ :
    <ul>
      <li>Si $n = 3k + 1$ : $\mathbb{P}(A_n) = (1-p)^{n-1}p$ et $\mathbb{P}(B_n) = \mathbb{P}(C_n) = 0$.</li>
      <li>Si $n = 3k + 2$ : $\mathbb{P}(B_n) = (1-p)^{n-1}p$ et $\mathbb{P}(A_n) = \mathbb{P}(C_n) = 0$.</li>
      <li>Si $n = 3k + 3$ : $\mathbb{P}(C_n) = (1-p)^{n-1}p$ et $\mathbb{P}(A_n) = \mathbb{P}(B_n) = 0$.</li>
    </ul></li>
  <li>Ne jamais avoir de vainqueur revient à obtenir face $m$ fois de suite pour tout $m \ge 1$, de probabilité $\lim_{m\to+\infty} (1-p)^m = 0$ (car $0 < 1-p < 1$). La probabilité qu’il y ait un vainqueur vaut donc $1 - 0 = \mathbf{1}$.</li>
</ol>`
  },

  /* ===================== TD2 — VARIABLES ALÉATOIRES ===================== */
  {
    id: 'td2_11',
    td: 'TD2',
    num: 11,
    rubric: 'Variables aléatoires',
    status: 'bonus',
    title: 'Déterminer q pour que ℙ(X=k) = qᵏ soit une loi',
    category: 'va',
    categoryLabel: 'Variables aléatoires',
    mode: 'Distanciel',
    statement: String.raw`
<p>Soient $\Omega = \mathbb{N}^*$, $q \in \mathbb{R}$ et $X : \Omega \to \mathbb{N}^*$ définie par $X(k) = k$.</p>
<ol>
  <li>Pour quelle(s) valeur(s) de $q$ la formule $\mathbb{P}(X = k) = q^k$ ($k \in \mathbb{N}^*$) définit-elle une loi de probabilité ?</li>
  <li>Pour cette valeur de $q$, quelle est l’espérance (et la variance en bonus) de $X$ ?</li>
</ol>`,
    hint: String.raw`<p>Utilise la somme d’une série géométrique : pour $|q| < 1$, $\sum_{k=1}^{+\infty} q^k = \dfrac{q}{1-q}$, et impose que cette somme vaille $1$.</p>`,
    solution: String.raw`
<ol>
  <li>Il faut $q^k \ge 0$ et $q^k \le 1$ pour tout $k \ge 1$, donc $0 \le q \le 1$. Si $q = 1$, la somme diverge ; si $0 \le q < 1$ :
    $$\sum_{k=1}^{+\infty} q^k = \frac{q}{1 - q} = 1 \iff q = 1 - q \iff \mathbf{q = \frac{1}{2}}$$</li>
  <li>Pour $q = \frac{1}{2}$, on a $\mathbb{P}(X = k) = \left(\frac{1}{2}\right)^k = \left(1 - \frac{1}{2}\right)^{k-1}\frac{1}{2}$, donc $X \sim \mathcal{G}\!\left(\frac{1}{2}\right)$ sur $\mathbb{N}^*$.<br/>
    Ainsi $\mathbb{E}(X) = \dfrac{1}{1/2} = \mathbf{2}$ <em>(et bonus : $V(X) = \frac{1-p}{p^2} = \frac{1/2}{1/4} = 2$)</em>.</li>
</ol>`
  },
  {
    id: 'td2_12',
    td: 'TD2',
    num: 12,
    rubric: 'Variables aléatoires',
    status: 'bonus',
    title: 'Formule de König-Huygens pour la variance (Exo de cours)',
    category: 'va',
    categoryLabel: 'Variables aléatoires',
    mode: 'Distanciel',
    statement: String.raw`<p>Soit $X$ une variable aléatoire discrète (d’espérance et de variance finies). Montrer que $V(X) = \mathbb{E}[(X - \mathbb{E}[X])^2] = \mathbb{E}[X^2] - \mathbb{E}[X]^2$.</p>`,
    hint: String.raw`<p>Développe $(X - \mu)^2$ où $\mu = \mathbb{E}[X]$ est une constante, puis utilise la linéarité de l’espérance !</p>`,
    solution: String.raw`
<p>En posant $\mu = \mathbb{E}[X]$ (constante) et en utilisant la linéarité de l’espérance :</p>
$$\begin{aligned}
V(X) &= \mathbb{E}\big[(X - \mu)^2\big] = \mathbb{E}\big[X^2 - 2\mu X + \mu^2\big] \\
&= \mathbb{E}[X^2] - 2\mu\,\mathbb{E}[X] + \mu^2 \\
&= \mathbb{E}[X^2] - 2\mu^2 + \mu^2 = \mathbf{\mathbb{E}[X^2] - \mathbb{E}[X]^2}
\end{aligned}$$`
  },
  {
    id: 'td2_14',
    td: 'TD2',
    num: 14,
    rubric: 'Variables aléatoires',
    status: 'bonus',
    title: 'Loi conjointe géométrique a / 2^(i+j)',
    category: 'va',
    categoryLabel: 'Variables aléatoires',
    mode: 'Distanciel',
    statement: String.raw`
<p>Soient $X, Y$ deux v.a. à valeurs dans $\mathbb{N}^*$ telles que : $\forall (i, j) \in \mathbb{N}^* \times \mathbb{N}^*,\ \mathbb{P}(X = i, Y = j) = \dfrac{a}{2^{i+j}}$.</p>
<ol>
  <li>Calculer le nombre $a$.</li>
  <li>Déterminer les lois marginales de $X$ et de $Y$.</li>
  <li>$X$ et $Y$ sont-elles indépendantes ?</li>
</ol>`,
    hint: String.raw`<p>Factorise $\dfrac{1}{2^{i+j}} = \dfrac{1}{2^i}\cdot\dfrac{1}{2^j}$ et utilise $\sum_{i=1}^{+\infty} \left(\frac{1}{2}\right)^i = 1$ !</p>`,
    solution: String.raw`
<ol>
  <li>La somme double doit valoir $1$ :
    $$1 = \sum_{i=1}^{+\infty}\sum_{j=1}^{+\infty} \frac{a}{2^{i+j}} = a \left(\sum_{i=1}^{+\infty} \frac{1}{2^i}\right)\!\left(\sum_{j=1}^{+\infty} \frac{1}{2^j}\right) = a \times 1 \times 1 = a \implies \mathbf{a = 1}$$</li>
  <li>Loi marginale de $X$ : $\mathbb{P}(X = i) = \sum_{j=1}^{+\infty} \frac{1}{2^{i+j}} = \frac{1}{2^i}\sum_{j=1}^{+\infty}\frac{1}{2^j} = \mathbf{\dfrac{1}{2^i}}$. Par symétrie, $\mathbb{P}(Y = j) = \mathbf{\dfrac{1}{2^j}}$. Donc $X$ et $Y$ suivent toutes deux la loi géométrique $\mathcal{G}(1/2)$ sur $\mathbb{N}^*$.</li>
  <li>Pour tous $i, j \in \mathbb{N}^*$, $\mathbb{P}(X=i, Y=j) = \frac{1}{2^{i+j}} = \frac{1}{2^i}\cdot\frac{1}{2^j} = \mathbb{P}(X=i)\mathbb{P}(Y=j)$ : donc $X$ et $Y$ <strong>sont indépendantes</strong>.</li>
</ol>`
  },
  {
    id: 'td2_15',
    td: 'TD2',
    num: 15,
    rubric: 'Variables aléatoires',
    status: 'bonus',
    title: 'Monty Hall revisité (variable aléatoire)',
    category: 'va',
    categoryLabel: 'Variables aléatoires',
    mode: 'Distanciel',
    statement: String.raw`
<p>On reprend l’exercice 1 (Monty Hall) : après ouverture de la porte n°$3$, soit $X$ le numéro de la porte derrière laquelle se trouve la voiture.</p>
<ol>
  <li>Donner la loi de $X$.</li>
  <li>Calculer et interpréter $\mathbb{E}(X)$.</li>
  <li><em>(Bonus)</em> Calculer $V(X)$.</li>
</ol>`,
    hint: String.raw`<p>$X$ ne prend plus que les valeurs $1$ et $2$, avec les probabilités trouvées à l’exercice 1.</p>`,
    solution: String.raw`
<ol>
  <li>$\mathbb{P}(X = 1) = \dfrac{1}{3}$ et $\mathbb{P}(X = 2) = \dfrac{2}{3}$.</li>
  <li>$\mathbb{E}(X) = 1 \times \frac{1}{3} + 2 \times \frac{2}{3} = \mathbf{\dfrac{5}{3}} \approx 1{,}67$. Cette moyenne est plus proche de $2$ que de $1$ (alors qu’elle vaudrait $1{,}5$ s’il y avait équiprobabilité), ce qui illustre qu’il vaut mieux choisir la porte $2$.</li>
  <li><em>(Bonus)</em> $\mathbb{E}(X^2) = 1^2 \cdot \frac{1}{3} + 2^2 \cdot \frac{2}{3} = 3$, donc $V(X) = 3 - \left(\frac{5}{3}\right)^2 = \dfrac{27 - 25}{9} = \mathbf{\dfrac{2}{9}}$.</li>
</ol>`
  },
  {
    id: 'td2_17',
    td: 'TD2',
    num: 17,
    rubric: 'Variables aléatoires',
    status: 'bonus',
    title: 'Tirage sans remise jusqu’à une seule couleur restante',
    category: 'va',
    categoryLabel: 'Variables aléatoires',
    mode: 'Distanciel',
    statement: String.raw`<p>Une urne contient $2$ boules blanches ($B$) et $4$ boules noires ($N$). On extrait les boules une à une <strong>sans remise</strong> jusqu’à ce qu’il ne reste dans l’urne que des boules d’une seule couleur. Soit $X$ le nombre de tirages nécessaires. Quelle est la loi de $X$ ?</p>`,
    hint: String.raw`<p>On s’arrête dès que les $2$ blanches sont sorties OU dès que les $4$ noires sont sorties. Liste les séquences possibles pour $X = 2, 3, 4, 5$ et vérifie que la somme des probabilités vaut $1$ !</p>`,
    solution: String.raw`
<p>$X$ prend ses valeurs dans $\{2, 3, 4, 5\}$ (au plus $5$ tirages, car après $5$ tirages il ne reste qu’une boule donc une seule couleur !). Calculons chaque probabilité :</p>
<ul>
  <li><strong>$X = 2$</strong> (séquence $BB$) : $\dfrac{2}{6} \times \dfrac{1}{5} = \dfrac{2}{30} = \mathbf{\dfrac{1}{15}}$.</li>
  <li><strong>$X = 3$</strong> ($NBB$ ou $BNB$, $2$ ordres équiprobables) : $2 \times \dfrac{4 \times 2 \times 1}{6 \times 5 \times 4} = \dfrac{16}{120} = \mathbf{\dfrac{2}{15}}$.</li>
  <li><strong>$X = 4$</strong> (soit les $2$ blanches finissent au 4<sup>e</sup> : $NNBB, NBNB, BNNB$ ; soit les $4$ noires sortent : $NNNN$) :
    $$3 \times \frac{4 \times 3 \times 2 \times 1}{6 \times 5 \times 4 \times 3} + \frac{4 \times 3 \times 2 \times 1}{6 \times 5 \times 4 \times 3} = \frac{4 \times 24}{360} = \frac{96}{360} = \mathbf{\frac{4}{15}}$$</li>
  <li><strong>$X = 5$</strong> (les $4$ premières boules contiennent $1B$ et $3N$, $4$ ordres possibles) :
    $$4 \times \frac{2 \times 4 \times 3 \times 2}{6 \times 5 \times 4 \times 3} = \frac{192}{360} = \mathbf{\frac{8}{15}}$$
    <em>(ou par complémentaire : $1 - \frac{1 + 2 + 4}{15} = \frac{8}{15}$ !)</em></li>
</ul>
<p><em>Vérification :</em> $\dfrac{1}{15} + \dfrac{2}{15} + \dfrac{4}{15} + \dfrac{8}{15} = \dfrac{15}{15} = 1$ !</p>`
  },
  {
    id: 'td2_18',
    td: 'TD2',
    num: 18,
    rubric: 'Variables aléatoires',
    status: 'bonus',
    title: '9 jetons numérotés — nombre de jetons impairs',
    category: 'va',
    categoryLabel: 'Variables aléatoires',
    mode: 'Distanciel',
    statement: String.raw`
<p>Un sac contient $9$ jetons numérotés de $1$ à $9$. On tire au hasard et simultanément $3$ jetons. Soit $X$ le nombre de numéros impairs obtenus.</p>
<ol>
  <li>Expliciter un espace probabilisé adapté.</li>
  <li>Déterminer la loi de $X$.</li>
  <li>Donner l’espérance (et la variance en bonus) de $X$.</li>
</ol>`,
    hint: String.raw`<p>Il y a $5$ impairs ($\{1,3,5,7,9\}$) et $4$ pairs ($\{2,4,6,8\}$). Utilise un quotient de combinaisons (loi hypergéométrique).</p>`,
    solution: String.raw`
<ol>
  <li>$\Omega = \mathcal{P}_3(\{1, \dots, 9\})$, tribu $\mathcal{P}(\Omega)$, probabilité uniforme : $|\Omega| = \binom{9}{3} = 84$.</li>
  <li>$X$ prend ses valeurs dans $\{0, 1, 2, 3\}$. Pour $k \in \{0, 1, 2, 3\}$ :
    $$\mathbb{P}(X = k) = \frac{\binom{5}{k}\binom{4}{3-k}}{\binom{9}{3}} = \frac{\binom{5}{k}\binom{4}{3-k}}{84}$$
    D’où : $\mathbb{P}(X=0) = \frac{4}{84} = \mathbf{\frac{1}{21}}$, $\mathbb{P}(X=1) = \frac{30}{84} = \mathbf{\frac{5}{14}}$, $\mathbb{P}(X=2) = \frac{40}{84} = \mathbf{\frac{10}{21}}$, $\mathbb{P}(X=3) = \frac{10}{84} = \mathbf{\frac{5}{42}}$. <em>(Somme $= \frac{4+30+40+10}{84} = 1$ !)</em></li>
  <li>$\mathbb{E}(X) = 0\cdot\frac{4}{84} + 1\cdot\frac{30}{84} + 2\cdot\frac{40}{84} + 3\cdot\frac{10}{84} = \frac{140}{84} = \mathbf{\frac{5}{3}}$.<br/>
    <em>(Bonus variance)</em> $\mathbb{E}(X^2) = \frac{30 + 160 + 90}{84} = \frac{280}{84} = \frac{10}{3}$, donc $V(X) = \frac{10}{3} - \frac{25}{9} = \mathbf{\frac{5}{9}}$.</li>
</ol>`
  },
  {
    id: 'td2_19',
    td: 'TD2',
    num: 19,
    rubric: 'Variables aléatoires',
    status: 'bonus',
    title: 'Tableau de loi conjointe à paramètres a et b',
    category: 'va',
    categoryLabel: 'Variables aléatoires',
    mode: 'Distanciel',
    statement: String.raw`
<p>Soient $X$ et $Y$ deux v.a. discrètes et $a, b \in \mathbb{R}_+$ tels que la loi du couple $(X, Y)$ soit :</p>
<div class="table-wrap" style="max-width:420px;">
  <table class="data-table center">
    <thead><tr><th>$X \backslash Y$</th><th>$-1$</th><th>$0$</th><th>$1$</th></tr></thead>
    <tbody>
      <tr><th>$0$</th><td>$1/4$</td><td>$a$</td><td>$1/4$</td></tr>
      <tr><th>$1$</th><td>$1/6$</td><td>$b$</td><td>$1/6$</td></tr>
    </tbody>
  </table>
</div>
<ol>
  <li>Donner la loi de $X$ et la loi de $Y$. En déduire la valeur de $a + b$.</li>
  <li>Déterminer $a$ et $b$ pour que $X$ et $Y$ soient indépendantes.</li>
  <li>On suppose $a = \frac{1}{6}$. Quelle est la valeur de $b$ ?</li>
</ol>`,
    hint: String.raw`<p>Somme des lignes = loi de $X$, somme des colonnes = loi de $Y$. Pour Q2, impose $\mathbb{P}(X=0, Y=-1) = \mathbb{P}(X=0)\mathbb{P}(Y=-1)$.</p>`,
    solution: String.raw`
<ol>
  <li>Sommes des lignes et des colonnes :
    <ul>
      <li>$\mathbb{P}(X = 0) = a + \frac{1}{2}$, $\mathbb{P}(X = 1) = b + \frac{1}{3}$.</li>
      <li>$\mathbb{P}(Y = -1) = \frac{5}{12}$, $\mathbb{P}(Y = 0) = a + b$, $\mathbb{P}(Y = 1) = \frac{5}{12}$.</li>
    </ul>
    La somme totale vaut $1$ donc $\frac{5}{12} + (a + b) + \frac{5}{12} = 1 \implies \mathbf{a + b = \frac{1}{6}}$.</li>
  <li>Pour que $X$ et $Y$ soient indépendantes, il faut notamment :
    $$\frac{1}{4} = \left(a + \frac{1}{2}\right)\frac{5}{12} \implies a + \frac{1}{2} = \frac{3}{5} \implies \mathbf{a = \frac{1}{10}}$$
    Puis $b = \frac{1}{6} - \frac{1}{10} = \mathbf{\frac{1}{15}}$. On vérifie aisément que les $6$ cases satisfont alors $\mathbb{P}(X=x, Y=y) = \mathbb{P}(X=x)\mathbb{P}(Y=y)$ (puisque $\mathbb{P}(X=0)=\frac{3}{5}$, $\mathbb{P}(X=1)=\frac{2}{5}$, et $\frac{3}{5}\cdot\frac{1}{6}=\frac{1}{10}$, $\frac{2}{5}\cdot\frac{1}{6}=\frac{1}{15}$).</li>
  <li>Si $a = \frac{1}{6}$, alors $b = \frac{1}{6} - \frac{1}{6} = \mathbf{0}$.</li>
</ol>`
  },
  {
    id: 'td2_20',
    td: 'TD2',
    num: 20,
    rubric: 'Variables aléatoires',
    status: 'bonus',
    title: 'Dé puis pièce lancée Y fois (loi conditionnelle)',
    category: 'va',
    categoryLabel: 'Variables aléatoires',
    mode: 'Distanciel',
    statement: String.raw`
<p>On lance un dé équilibré à $6$ faces ($Y$), puis on lance une pièce équilibrée autant de fois qu’indique le dé. Soit $X$ le nombre de faces obtenues.</p>
<ol>
  <li>Quelle est la loi de $Y$ ?</li>
  <li>Calculer $\mathbb{P}(X = x \mid Y = y)$.</li>
  <li>En déduire la loi conjointe de $(X, Y)$.</li>
  <li>$X$ et $Y$ sont-elles indépendantes ?</li>
  <li>Calculer la loi marginale de $X$.</li>
</ol>`,
    hint: String.raw`<p>À $Y = y$ fixé, on effectue $y$ lancers de pièce équilibrée indépendants : $X \mid \{Y = y\} \sim \mathcal{B}(y, 1/2)$ !</p>`,
    solution: String.raw`
<ol>
  <li>$Y \sim \mathcal{U}(\{1, 2, 3, 4, 5, 6\})$ : $\mathbb{P}(Y = y) = \frac{1}{6}$ pour $y \in \{1, \dots, 6\}$.</li>
  <li>Sachant $Y = y$, on suit une loi binomiale $\mathbf{\mathcal{B}(y, 1/2)}$ <em>(coquille corrigée du PDF qui écrivait $\mathcal{B}(6, 1/2)$)</em> :
    $$\mathbb{P}(X = x \mid Y = y) = \begin{cases} \binom{y}{x}\left(\frac{1}{2}\right)^y & \text{si } 0 \le x \le y \\ 0 & \text{sinon.} \end{cases}$$</li>
  <li>Loi conjointe : $\mathbb{P}(X = x, Y = y) = \mathbb{P}(X = x \mid Y = y)\mathbb{P}(Y = y) = \begin{cases} \frac{1}{6}\binom{y}{x}\left(\frac{1}{2}\right)^y & \text{si } 0 \le x \le y \\ 0 & \text{sinon.} \end{cases}$</li>
  <li><strong>Non !</strong> Par exemple $\mathbb{P}(X = 4, Y = 3) = 0$ alors que $\mathbb{P}(X = 4) > 0$ et $\mathbb{P}(Y = 3) = \frac{1}{6} > 0$.</li>
  <li>Pour $0 \le x \le 6$, par probabilités totales : $\mathbb{P}(X = x) = \dfrac{1}{6}\sum_{y=\max(1,x)}^{6}\binom{y}{x}\left(\dfrac{1}{2}\right)^y$, ce qui donne :
    <div class="table-wrap" style="margin-top:0.6rem;">
      <table class="data-table center">
        <thead><tr><th>$x$</th><th>$0$</th><th>$1$</th><th>$2$</th><th>$3$</th><th>$4$</th><th>$5$</th><th>$6$</th></tr></thead>
        <tbody>
          <tr><th>Exact</th><td>$\frac{21}{128}$</td><td>$\frac{5}{16}$</td><td>$\frac{33}{128}$</td><td>$\frac{1}{6}$</td><td>$\frac{29}{384}$</td><td>$\frac{1}{48}$</td><td>$\frac{1}{384}$</td></tr>
          <tr><th>Approché</th><td>$0{,}164$</td><td>$0{,}313$</td><td>$0{,}258$</td><td>$0{,}167$</td><td>$0{,}076$</td><td>$0{,}021$</td><td>$0{,}003$</td></tr>
        </tbody>
      </table>
    </div>
  </li>
</ol>`
  },
  {
    id: 'td2_21',
    td: 'TD2',
    num: 21,
    rubric: 'Variables aléatoires',
    status: 'bonus',
    title: 'Minimum X et maximum Y de n tirages avec remise',
    category: 'va',
    categoryLabel: 'Variables aléatoires',
    mode: 'Distanciel',
    statement: String.raw`
<p>Une urne contient $N$ boules numérotées de $1$ à $N$. On tire une à une $n$ boules ($n \le N$) <strong>avec remise</strong>. Soient $X$ et $Y$ le plus petit et le plus grand des nombres obtenus.</p>
<ol>
  <li>Calculer $\mathbb{P}(X \ge x)$ pour $x \in \{1, \dots, N\}$, puis en déduire la loi de $X$.</li>
  <li>Calculer $\mathbb{P}(Y \le y)$ pour $y \in \{1, \dots, N\}$, puis en déduire la loi de $Y$.</li>
  <li>Calculer $\mathbb{P}(X > x, Y \le y)$ pour tout couple $(x, y) \in \{1, \dots, N\}^2$.</li>
  <li>En déduire la loi du couple $(X, Y)$.</li>
</ol>`,
    hint: String.raw`<p>Soient $T_1, \dots, T_n$ les résultats des $n$ tirages (indépendants, uniformes sur $\{1,\dots,N\}$). L’événement $\{X \ge x\}$ signifie « tous les $T_i$ sont $\ge x$ » !</p>`,
    solution: String.raw`
<p>Soient $T_1, \dots, T_n$ i.i.d. uniformes sur $\{1, \dots, N\}$. Alors $\mathbb{P}(T_i \le t) = \frac{t}{N}$ et $\mathbb{P}(T_i \ge t) = \frac{N - t + 1}{N}$.</p>
<ol>
  <li>$\mathbb{P}(X \ge x) = \mathbb{P}(T_1 \ge x, \dots, T_n \ge x) = \left(1 - \dfrac{x-1}{N}\right)^n$. Donc pour $1 \le x \le N$ :
    $$\mathbb{P}(X = x) = \mathbb{P}(X \ge x) - \mathbb{P}(X \ge x+1) = \left(\frac{N - x + 1}{N}\right)^n - \left(\frac{N - x}{N}\right)^n$$</li>
  <li>$\mathbb{P}(Y \le y) = \mathbb{P}(T_1 \le y, \dots, T_n \le y) = \left(\dfrac{y}{N}\right)^n$. Donc pour $1 \le y \le N$ :
    $$\mathbb{P}(Y = y) = \mathbb{P}(Y \le y) - \mathbb{P}(Y \le y-1) = \left(\frac{y}{N}\right)^n - \left(\frac{y-1}{N}\right)^n$$</li>
  <li>Pour $y \ge x$ : $\{X > x,\ Y \le y\} = \{\forall i,\ x < T_i \le y\}$, donc $\mathbb{P}(X > x, Y \le y) = \left(\dfrac{y - x}{N}\right)^n$ (et $0$ si $y < x$).</li>
  <li>Comme $\mathbb{P}(X \le x, Y \le y) = \mathbb{P}(Y \le y) - \mathbb{P}(X > x, Y \le y) = \left(\frac{y}{N}\right)^n - \left(\frac{y-x}{N}\right)^n$ (pour $y \ge x$) :
    $$\mathbb{P}(X = x,\ Y = y) = \begin{cases}
      0 & \text{si } y < x \\
      \dfrac{1}{N^n} & \text{si } y = x \\
      \dfrac{(y - x + 1)^n - 2(y - x)^n + (y - x - 1)^n}{N^n} & \text{si } y > x.
    \end{cases}$$</li>
</ol>`
  },

  /* ===================== TD2 — COVARIANCE (HORS PROGRAMME JANV. 2027) ===================== */
  {
    id: 'td2_22',
    td: 'TD2',
    num: 22,
    rubric: 'Covariance (hors programme janv. 2027)',
    status: 'out',
    title: 'Formule de la covariance (Exo de cours)',
    category: 'hors',
    categoryLabel: 'Covariance',
    mode: 'Hors prog.',
    statement: String.raw`<p>Soient $X$ et $Y$ deux variables aléatoires discrètes de carré intégrable. Montrer que $\mathrm{Cov}(X, Y) = \mathbb{E}[(X - \mathbb{E}[X])(Y - \mathbb{E}[Y])] = \mathbb{E}[XY] - \mathbb{E}[X]\mathbb{E}[Y]$.</p>`,
    hint: String.raw`<p>Pose $\mu_1 = \mathbb{E}[X]$ et $\mu_2 = \mathbb{E}[Y]$, développe le produit et utilise la linéarité de l’espérance.</p>`,
    solution: String.raw`
<p>En posant $\mu_1 = \mathbb{E}[X]$ et $\mu_2 = \mathbb{E}[Y]$ :</p>
$$\begin{aligned}
\mathbb{E}[(X - \mu_1)(Y - \mu_2)] &= \mathbb{E}[XY - \mu_2 X - \mu_1 Y + \mu_1\mu_2] \\
&= \mathbb{E}[XY] - \mu_2\mathbb{E}[X] - \mu_1\mathbb{E}[Y] + \mu_1\mu_2 \\
&= \mathbb{E}[XY] - 2\mu_1\mu_2 + \mu_1\mu_2 = \mathbf{\mathbb{E}[XY] - \mathbb{E}[X]\mathbb{E}[Y]}
\end{aligned}$$`
  },
  {
    id: 'td2_23',
    td: 'TD2',
    num: 23,
    rubric: 'Covariance (hors programme janv. 2027)',
    status: 'out',
    title: 'Variance d’une somme (Exo de cours)',
    category: 'hors',
    categoryLabel: 'Covariance',
    mode: 'Hors prog.',
    statement: String.raw`<p>Soient $X$ et $Y$ deux v.a. de carré intégrable. Montrer que $\mathrm{Var}(X + Y) = \mathrm{Var}(X) + 2\,\mathrm{Cov}(X, Y) + \mathrm{Var}(Y)$.</p>`,
    hint: String.raw`<p>Utilise la linéarité $\mathbb{E}[X+Y] = \mathbb{E}[X]+\mathbb{E}[Y]$, regroupe $(X-\mathbb{E}[X]) + (Y-\mathbb{E}[Y])$ puis développe le carré.</p>`,
    solution: String.raw`
$$\begin{aligned}
\mathrm{Var}(X + Y) &= \mathbb{E}\big[(X + Y - \mathbb{E}[X] - \mathbb{E}[Y])^2\big] \\
&= \mathbb{E}\big[((X - \mathbb{E}[X]) + (Y - \mathbb{E}[Y]))^2\big] \\
&= \mathbb{E}[(X - \mathbb{E}[X])^2] + 2\mathbb{E}[(X - \mathbb{E}[X])(Y - \mathbb{E}[Y])] + \mathbb{E}[(Y - \mathbb{E}[Y])^2] \\
&= \mathbf{\mathrm{Var}(X) + 2\,\mathrm{Cov}(X, Y) + \mathrm{Var}(Y)}
\end{aligned}$$`
  },
  {
    id: 'td2_24',
    td: 'TD2',
    num: 24,
    rubric: 'Covariance (hors programme janv. 2027)',
    status: 'out',
    title: 'Exo 19 revisité : covariance nulle ≠ indépendance',
    category: 'hors',
    categoryLabel: 'Covariance',
    mode: 'Hors prog.',
    statement: String.raw`<p>On reprend l’exercice 19 avec $a = \frac{1}{6}$ (et donc $b = 0$). Calculer $\mathrm{Cov}(X, Y)$. Les variables $X$ et $Y$ sont-elles corrélées ? indépendantes ?</p>`,
    hint: String.raw`<p>Calcule $\mathbb{E}[XY]$, $\mathbb{E}[X]$ et $\mathbb{E}[Y]$ puis applique $\mathrm{Cov}(X,Y) = \mathbb{E}[XY] - \mathbb{E}[X]\mathbb{E}[Y]$.</p>`,
    solution: String.raw`
<p>Avec $a = \frac{1}{6}, b = 0$ : $\mathbb{P}(Y=-1) = \mathbb{P}(Y=1) = \frac{5}{12}$, $\mathbb{P}(Y=0) = \frac{1}{6}$, donc $\mathbb{E}[Y] = 0$.</p>
<p>Et $\mathbb{E}[XY] = 1\cdot(-1)\cdot\frac{1}{6} + 1\cdot 0\cdot 0 + 1\cdot 1\cdot\frac{1}{6} = 0$ (tous les termes avec $X=0$ sont nuls).</p>
<p>Donc $\mathrm{Cov}(X, Y) = 0 - \mathbb{E}[X]\cdot 0 = \mathbf{0}$ : $X$ et $Y$ sont <strong>non corrélées</strong>, mais elles <strong>ne sont PAS indépendantes</strong> (car l’indépendance exige $a = \frac{1}{10}, b = \frac{1}{15}$).</p>`
  },
  {
    id: 'td2_25',
    td: 'TD2',
    num: 25,
    rubric: 'Covariance (hors programme janv. 2027)',
    status: 'out',
    title: 'Loi uniforme sur {(1,0), (-1,0), (0,1), (0,-1)}',
    category: 'hors',
    categoryLabel: 'Covariance',
    mode: 'Hors prog.',
    statement: String.raw`
<p>Soit $(X, Y)$ suivant une loi uniforme sur $\{(1,0), (-1,0), (0,1), (0,-1)\}$.</p>
<ol>
  <li>Trouver les lois marginales de $X$ et de $Y$.</li>
  <li>Calculer $\mathrm{Cov}(X, Y)$. $X$ et $Y$ sont-elles indépendantes ?</li>
  <li>Vérifier que $U = X + Y$ et $V = X - Y$ sont indépendantes.</li>
</ol>`,
    hint: String.raw`<p>Pour Q3, calcule les $4$ couples $(U, V)$ possibles : tu vas voir que $(U, V)$ suit une loi uniforme sur $\{-1, 1\}^2$ !</p>`,
    solution: String.raw`
<ol>
  <li>Par symétrie, $X$ et $Y$ ont la même loi marginale : $\mathbb{P}(X = -1) = \frac{1}{4}$, $\mathbb{P}(X = 0) = \frac{1}{2}$, $\mathbb{P}(X = 1) = \frac{1}{4}$ (idem pour $Y$).</li>
  <li>$\mathbb{E}[X] = \mathbb{E}[Y] = 0$, et sur chacune des $4$ issues le produit $XY$ vaut $0$, donc $\mathbb{E}[XY] = 0 \implies \mathrm{Cov}(X, Y) = \mathbf{0}$.<br/>
    Elles ne sont <strong>pas indépendantes</strong> car $\mathbb{P}(X=1, Y=1) = 0 \ne \frac{1}{16} = \mathbb{P}(X=1)\mathbb{P}(Y=1)$.</li>
  <li>Les $4$ issues donnent respectivement $(U, V) \in \{(1, 1),\ (-1, -1),\ (1, -1),\ (-1, 1)\}$, chacune de probabilité $\frac{1}{4}$. Les marginales sont $\mathbb{P}(U = \pm 1) = \frac{1}{2}$ et $\mathbb{P}(V = \pm 1) = \frac{1}{2}$. Pour tout $(u, v) \in \{-1, 1\}^2$, $\mathbb{P}(U=u, V=v) = \frac{1}{4} = \frac{1}{2}\cdot\frac{1}{2} = \mathbb{P}(U=u)\mathbb{P}(V=v)$ : $U$ et $V$ <strong>sont indépendantes</strong> !</li>
</ol>`
  },
  {
    id: 'td2_26',
    td: 'TD2',
    num: 26,
    rubric: 'Covariance (hors programme janv. 2027)',
    status: 'out',
    title: 'Péage autoroutier à 3 barrières',
    category: 'hors',
    categoryLabel: 'Covariance',
    mode: 'Hors prog.',
    statement: String.raw`
<p>$n$ voitures franchissent au hasard et indépendamment l’une des $3$ barrières d’un péage. On note $X_1, X_2, X_3$ le nombre de voitures franchissant chaque barrière.</p>
<ol>
  <li>Déterminer la loi de $X_1$.</li>
  <li>Calculer $\mathrm{Var}(X_1)$, $\mathrm{Var}(X_2)$ et $\mathrm{Var}(X_1 + X_2)$.</li>
  <li>En déduire $\mathrm{Cov}(X_1, X_2)$.</li>
</ol>`,
    hint: String.raw`<p>Remarque que $X_1 + X_2 = n - X_3$, donc $\mathrm{Var}(X_1 + X_2) = \mathrm{Var}(X_3)$ ! Puis utilise la formule de l’exercice 23.</p>`,
    solution: String.raw`
<ol>
  <li>Chaque voiture franchit la barrière 1 avec proba $\frac{1}{3}$ (indépendamment) : $\mathbf{X_1 \sim \mathcal{B}(n, 1/3)}$ (idem pour $X_2$ et $X_3$).</li>
  <li>Pour une loi binomiale $\mathcal{B}(n, p)$, $\mathrm{Var} = np(1-p)$. Ici :
    $$\mathrm{Var}(X_1) = \mathrm{Var}(X_2) = \mathrm{Var}(X_3) = n \cdot \frac{1}{3} \cdot \frac{2}{3} = \mathbf{\frac{2}{9}n}$$
    Comme $X_1 + X_2 = n - X_3$, on a $\mathrm{Var}(X_1 + X_2) = \mathrm{Var}(-X_3) = \mathrm{Var}(X_3) = \mathbf{\dfrac{2}{9}n}$.</li>
  <li>D’après l’exercice 23 : $\mathrm{Cov}(X_1, X_2) = \frac{1}{2}\big(\mathrm{Var}(X_1+X_2) - \mathrm{Var}(X_1) - \mathrm{Var}(X_2)\big) = \frac{1}{2}\left(\frac{2}{9}n - \frac{2}{9}n - \frac{2}{9}n\right) = \mathbf{-\dfrac{n}{9}}$.</li>
</ol>`
  },

  /* ===================== TD2 — TCHEBYCHEV (HORS PROGRAMME) ===================== */
  {
    id: 'td2_27',
    td: 'TD2',
    num: 27,
    rubric: 'Inégalité de Bienaymé-Tchebychev (hors programme janv. 2027)',
    status: 'out',
    title: 'Production d’une usine : Markov vs Tchebychev',
    category: 'hors',
    categoryLabel: 'Tchebychev',
    mode: 'Hors prog.',
    statement: String.raw`
<p>Le nombre de pièces $X$ sortant d’une usine en une journée est une v.a. positive d’espérance $50$. On veut majorer $\mathbb{P}(X \ge 75)$.</p>
<ol>
  <li>Quelle estimation obtient-on avec l’inégalité de Markov ?</li>
  <li>Si l’on sait en plus que $\mathrm{Var}(X) = 25$, que donne Bienaymé-Tchebychev ?</li>
  <li>Comparer les deux inégalités.</li>
</ol>`,
    hint: String.raw`<p>Markov : $\mathbb{P}(X \ge a) \le \frac{\mathbb{E}(X)}{a}$. Tchebychev : $\mathbb{P}(|X - \mathbb{E}(X)| \ge t) \le \frac{\mathrm{Var}(X)}{t^2}$ avec $t = 25$.</p>`,
    solution: String.raw`
<ol>
  <li><strong>Markov</strong> ($a = 75$) : $\mathbb{P}(X \ge 75) \le \dfrac{50}{75} = \mathbf{\dfrac{2}{3} \approx 0{,}667}$.</li>
  <li><strong>Bienaymé-Tchebychev</strong> ($t = 75 - 50 = 25$) :
    $$\mathbb{P}(X \ge 75) \le \mathbb{P}(|X - 50| \ge 25) \le \frac{\mathrm{Var}(X)}{25^2} = \frac{25}{625} = \mathbf{0{,}04}$$</li>
  <li>Rapport des deux majorations : $\dfrac{2/3}{0{,}04} = \dfrac{50}{3} \approx \mathbf{16{,}7}$. Tchebychev est près de $17$ fois plus précise car elle utilise l’information sur la variance.</li>
</ol>`
  },
  {
    id: 'td2_28',
    td: 'TD2',
    num: 28,
    rubric: 'Inégalité de Bienaymé-Tchebychev (hors programme janv. 2027)',
    status: 'out',
    title: '3 600 lancers de dé (minorer une probabilité)',
    category: 'hors',
    categoryLabel: 'Tchebychev',
    mode: 'Hors prog.',
    statement: String.raw`<p>On jette $3\,600$ fois un dé équilibré à $6$ faces. Minorer la probabilité que le nombre $S$ d’apparitions du numéro $1$ soit strictement compris entre $480$ et $720$.</p>`,
    hint: String.raw`<p>$S \sim \mathcal{B}(3600, 1/6)$ : calcule $\mathbb{E}(S) = 600$ et $\mathrm{Var}(S) = 500$, puis applique Tchebychev à $|S - 600| \ge 120$.</p>`,
    solution: String.raw`
<p>$S \sim \mathcal{B}(3\,600,\ 1/6)$, donc $\mathbb{E}(S) = 3\,600 \times \frac{1}{6} = 600$ et $\mathrm{Var}(S) = 3\,600 \times \frac{1}{6} \times \frac{5}{6} = 500$.</p>
<p>Or $480 < S < 720 \iff |S - 600| < 120$. Par l’inégalité de Bienaymé-Tchebychev :</p>
$$\mathbb{P}(|S - 600| \ge 120) \le \frac{\mathrm{Var}(S)}{120^2} = \frac{500}{14\,400} \approx 0{,}0347$$
<p>Donc $\mathbb{P}(480 < S < 720) = 1 - \mathbb{P}(|S - 600| \ge 120) \ge 1 - \frac{5}{144} = \mathbf{\dfrac{139}{144} \approx 0{,}965}$ (plus de $96{,}5\,\%$).</p>`
  },

  /* ===================== TD2 — LOI DES GRANDS NOMBRES (HORS PROGRAMME) ===================== */
  {
    id: 'td2_29',
    td: 'TD2',
    num: 29,
    rubric: 'Loi des grands nombres (hors programme janv. 2027)',
    status: 'out',
    title: 'Combien de répétitions pour estimer 𝔼(X) à ±1/2 ?',
    category: 'hors',
    categoryLabel: 'LGN',
    mode: 'Hors prog.',
    statement: String.raw`<p>Soit $X$ une v.a. discrète de variance $3$. Combien de fois faut-il répéter l’expérience indépendamment pour avoir au moins $95\,\%$ de chances que la moyenne empirique $\bar{X}_n = \frac{1}{n}\sum_{i=1}^n X_i$ diffère de $\mathbb{E}(X)$ de moins de $\frac{1}{2}$ ?</p>`,
    hint: String.raw`<p>Applique Tchebychev à $\bar{X}_n$, sachant que $\mathbb{E}(\bar{X}_n) = \mathbb{E}(X)$ et $\mathrm{Var}(\bar{X}_n) = \dfrac{\mathrm{Var}(X)}{n}$.</p>`,
    solution: String.raw`
<p>On cherche $n$ tel que $\mathbb{P}\!\left(|\bar{X}_n - \mathbb{E}(X)| < \frac{1}{2}\right) \ge 0{,}95$, soit $\mathbb{P}\!\left(|\bar{X}_n - \mathbb{E}(X)| \ge \frac{1}{2}\right) \le 0{,}05$.</p>
<p>Par Tchebychev :</p>
$$\mathbb{P}\!\left(|\bar{X}_n - \mathbb{E}(X)| \ge \frac{1}{2}\right) \le \frac{\mathrm{Var}(\bar{X}_n)}{(1/2)^2} = \frac{3/n}{1/4} = \frac{12}{n}$$
<p>Il suffit donc que $\dfrac{12}{n} \le 0{,}05 \iff n \ge \dfrac{12}{0{,}05} = \mathbf{240}$ répétitions.</p>`
  },
  {
    id: 'td2_30',
    td: 'TD2',
    num: 30,
    rubric: 'Loi des grands nombres (hors programme janv. 2027)',
    status: 'out',
    title: 'Estimer la précision σ d’un appareil de mesure',
    category: 'hors',
    categoryLabel: 'LGN',
    mode: 'Hors prog.',
    statement: String.raw`
<p>Un appareil mesure le taux de sel $m$ d’une piscine avec une précision (écart-type) $\sigma$. On sait que $m = 5\text{ g/L}$. Comment estimer $\sigma$ ?</p>
<p><strong>Application numérique :</strong> sur $10$ mesures, on obtient : <code>4.11, 5.67, 3.99, 5.03, 5.15, 4.67, 4.87, 5.62, 4.70, 4.98</code>. Donner une estimation de $\sigma$.</p>`,
    hint: String.raw`<p>Par la loi des grands nombres, la moyenne des carrés des écarts $\frac{1}{n}\sum_{i=1}^n (X_i - 5)^2$ converge vers $\mathbb{E}[(X-5)^2] = \sigma^2$.</p>`,
    solution: String.raw`
<p>On effectue $n$ mesures $X_1, \dots, X_n$ indépendantes de même loi, d’espérance $m = 5$ et de variance $\sigma^2$. Par la loi des grands nombres, l’estimateur $\hat{\sigma}^2 = \dfrac{1}{n}\sum_{i=1}^n (X_i - 5)^2$ converge vers $\sigma^2$.</p>
<p><strong>Application numérique ($n = 10$) :</strong></p>
$$\hat{\sigma}^2 = \frac{1}{10}\Big[(4{,}11-5)^2 + (5{,}67-5)^2 + \dots + (4{,}98-5)^2\Big] = \frac{2{,}8851}{10} \approx 0{,}2885$$
<p>D’où une estimation de la précision : $\hat{\sigma} \approx \sqrt{0{,}2885} \approx \mathbf{0{,}54\text{ g/L}}$.</p>`
  }
];

/* ---- Fusion propre des 16 exos prioritaires + 35 exos restants = 51 exos ---- */
(function () {
  const RUBRIC_MAP = {
    univers: 'Univers Ω, ensemble des parties / opérations ensemblistes',
    denombrement: 'Dénombrement',
    probas: 'Probabilités finies',
    cond: 'Probabilités conditionnelles',
    indep: 'Indépendance',
    va: 'Variables aléatoires'
  };

  const priorityEnriched = (window.EXERCISES_DATA || []).map(e => ({
    ...e,
    status: 'priority',
    rubric: e.td === 'TD1' && e.num === 1
      ? 'Univers Ω, ensemble des parties de Ω'
      : e.td === 'TD1' && (e.num === 4 || e.num === 5)
        ? 'Évènements, opérations ensemblistes'
        : (RUBRIC_MAP[e.category] || e.categoryLabel)
  }));

  window.ALL_TD_DATA = [...priorityEnriched, ...window.EXTRA_TD_DATA].sort((a, b) => {
    const sa = a.td === 'TD1' ? 1 : 2;
    const sb = b.td === 'TD1' ? 1 : 2;
    return sa !== sb ? sa - sb : a.num - b.num;
  });
})();
