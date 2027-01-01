/* =========================================================
   Test Blanc 1h30 (/20) — Sujet inédit calibré sur le
   Programme de révision officiel du 7 janvier 2027
   5 parties équilibrées de 4 points chacune
   ========================================================= */

window.MOCK_EXAM_DATA = {
  title: 'Test Blanc — Examen Janvier 2027 (1h30 · /20)',
  durationMinutes: 90,
  totalPoints: 20,
  parts: [
    /* --------- PARTIE 1 : QUESTIONS DE COURS (4 pts) --------- */
    {
      id: 'part1',
      label: 'Partie 1',
      title: 'Questions de cours (5 parmi les 15 officielles)',
      mode: 'Officiel',
      points: 4,
      isCourseQuestions: true,
      instructions: 'Réponds précisément sur feuille (avec les domaines / conditions de validité) avant d’afficher chaque réponse. Clique sur « Autre tirage » pour t’entraîner sur d’autres questions.'
    },

    /* --------- PARTIE 2 : PRÉSENTIEL — UNIVERS & ENSEMBLES (4 pts) --------- */
    {
      id: 'part2',
      label: 'Exercice 1',
      title: 'Univers & opérations ensemblistes',
      mode: 'Présentiel',
      points: 4,
      intro: String.raw`<p>Un serveur exécute une suite de $3$ tests automatisés $(T_1, T_2, T_3)$. Chaque test est codé $1$ s’il réussit et $0$ s’il échoue.</p>`,
      questions: [
        {
          id: 'm1_q1',
          label: 'Question 1.1',
          points: 1,
          prompt: String.raw`<p>Décrire l’univers $\Omega$ associé à cette expérience aléatoire et donner son cardinal $|\Omega|$.</p>`,
          check: {
            label: '|Ω| =',
            placeholder: 'ex : 8',
            accepted: ['8'],
            numeric: 8,
            display: '8'
          },
          solution: String.raw`<p>L’ordre des tests compte et chaque test vaut $0$ ou $1$ : $\Omega = \{0, 1\}^3$. Son cardinal est $|\Omega| = 2^3 = \mathbf{8}$.</p>`
        },
        {
          id: 'm1_q2',
          label: 'Question 1.2',
          points: 1.5,
          prompt: String.raw`
<p>Écrire en extension les événements suivants :</p>
<ul>
  <li>$A$ : « le premier test échoue »</li>
  <li>$B$ : « exactement deux tests réussissent »</li>
  <li>$C$ : « au moins deux tests réussissent »</li>
</ul>`,
          solution: String.raw`
<ul>
  <li>$A = \{(0,0,0),\ (0,0,1),\ (0,1,0),\ (0,1,1)\}$ (4 issues, $x_1 = 0$).</li>
  <li>$B = \{(1,1,0),\ (1,0,1),\ (0,1,1)\}$ (3 issues, exactement deux « 1 »).</li>
  <li>$C = \{(1,1,0),\ (1,0,1),\ (0,1,1),\ (1,1,1)\}$ (4 issues, deux ou trois « 1 »).</li>
</ul>`
        },
        {
          id: 'm1_q3',
          label: 'Question 1.3',
          points: 1.5,
          prompt: String.raw`
<p>Pour $i \in \{1, 2, 3\}$, on note $E_i$ l’événement « le test $T_i$ réussit ». Exprimer à l’aide de $E_1, E_2, E_3$ et des opérations ensemblistes :</p>
<ul>
  <li>(a) seul $E_2$ réussit ;</li>
  <li>(b) au moins un test échoue ;</li>
  <li>(c) au plus un test réussit.</li>
</ul>`,
          solution: String.raw`
<ul>
  <li>(a) $\overline{E_1} \cap E_2 \cap \overline{E_3}$</li>
  <li>(b) $\overline{E_1} \cup \overline{E_2} \cup \overline{E_3} = \overline{E_1 \cap E_2 \cap E_3}$ (contraire de « les 3 réussissent »)</li>
  <li>(c) $(\overline{E_1} \cap \overline{E_2}) \cup (\overline{E_1} \cap \overline{E_3}) \cup (\overline{E_2} \cap \overline{E_3})$ (contraire de « au moins 2 réussissent »)</li>
</ul>`
        }
      ]
    },

    /* --------- PARTIE 3 : PRÉSENTIEL — DÉNOMBREMENT (4 pts) --------- */
    {
      id: 'part3',
      label: 'Exercice 2',
      title: 'Dénombrement sous contraintes',
      mode: 'Présentiel',
      points: 4,
      intro: String.raw`<p><em>Les trois questions sont indépendantes. Justifie brièvement chaque formule avant de donner le résultat.</em></p>`,
      questions: [
        {
          id: 'm2_q1',
          label: 'Question 2.1',
          points: 1.5,
          prompt: String.raw`
<p>Avec les chiffres $\{1, 2, 3, 4, 5, 6, 7\}$, on forme des codes de <strong>$4$ chiffres distincts</strong>.</p>
<ol>
  <li>Combien de codes différents peut-on former au total ?</li>
  <li>Combien sont <strong>pairs</strong> ?</li>
  <li>Combien commencent par un chiffre impair <strong>et</strong> finissent par un chiffre pair ?</li>
</ol>`,
          check: {
            label: 'Total codes (1) =',
            placeholder: 'ex : 840',
            accepted: ['840'],
            numeric: 840,
            display: '840'
          },
          solution: String.raw`
<p>Il y a $4$ chiffres impairs $\{1,3,5,7\}$ et $3$ chiffres pairs $\{2,4,6\}$.</p>
<ol>
  <li><strong>Total :</strong> $A_7^4 = 7 \times 6 \times 5 \times 4 = \mathbf{840}$.</li>
  <li><strong>Pairs :</strong> chiffre des unités pair ($3$ choix), puis $6, 5, 4$ choix pour les trois autres → $3 \times 6 \times 5 \times 4 = \mathbf{360}$.</li>
  <li><strong>Commence par impair &amp; finit par pair :</strong> 1<sup>er</sup> chiffre ($4$ choix), dernier chiffre ($3$ choix, ensemble disjoint des impairs !), puis les $2$ positions centrales parmi les $5$ chiffres restants ($5 \times 4 = 20$) → $4 \times 3 \times 5 \times 4 = \mathbf{240}$.</li>
</ol>`
        },
        {
          id: 'm2_q2',
          label: 'Question 2.2',
          points: 1.5,
          prompt: String.raw`
<p>On range $10$ manuels différents sur une étagère : $3$ d’algorithmique, $4$ de probabilités et $3$ de réseaux.</p>
<ol>
  <li>Combien de rangements y a-t-il au total ?</li>
  <li>En regroupant les $4$ manuels de probabilités ?</li>
  <li>En regroupant les manuels par matière ?</li>
</ol>`,
          solution: String.raw`
<ol>
  <li><strong>Total :</strong> $10!$ façons.</li>
  <li><strong>Probas regroupées (super-bloc) :</strong> $1$ bloc probas + $3$ algo + $3$ réseaux = $7$ éléments → $7! \times 4!$ façons.</li>
  <li><strong>Par matière :</strong> $3!$ ordres de matières $\times$ permutations internes → $3! \times 3! \times 4! \times 3!$ façons.</li>
</ol>`
        },
        {
          id: 'm2_q3',
          label: 'Question 2.3',
          points: 1,
          prompt: String.raw`<p>Combien de mots de $7$ lettres peut-on former en utilisant exactement $4$ lettres <code>A</code> et $3$ lettres <code>B</code> ?</p>`,
          check: {
            label: 'Nombre de mots =',
            placeholder: 'ex : 35',
            accepted: ['35'],
            numeric: 35,
            display: '35'
          },
          solution: String.raw`<p>Il suffit de choisir les $3$ emplacements des <code>B</code> (ou les $4$ des <code>A</code>) parmi $7$ positions : $\binom{7}{3} = \binom{7}{4} = \dfrac{7 \times 6 \times 5}{3 \times 2 \times 1} = \mathbf{35}$.</p>`
        }
      ]
    },

    /* --------- PARTIE 4 : DISTANCIEL — PROBAS, BAYES, INDÉP. (4 pts) --------- */
    {
      id: 'part4',
      label: 'Exercice 3',
      title: 'Probabilités finies, Bayes & indépendance',
      mode: 'Distanciel',
      points: 4,
      intro: String.raw`<p><em>Les parties (A) et (B) sont indépendantes.</em></p>`,
      questions: [
        {
          id: 'm3_q1',
          label: 'Question 3.1 (A — Urne)',
          points: 2,
          prompt: String.raw`
<p>Une urne contient $6$ boules bleues et $4$ boules rouges ($10$ boules indiscernables).</p>
<ol>
  <li>On tire <strong>simultanément</strong> $4$ boules. Calculer la probabilité d’obtenir exactement $2$ bleues et $2$ rouges, puis celle d’obtenir <em>au moins une</em> boule rouge.</li>
  <li>On tire maintenant $4$ boules successivement <strong>avec remise</strong>. Quelle est la probabilité d’obtenir exactement $2$ bleues et $2$ rouges (dans un ordre quelconque) ?</li>
</ol>`,
          check: {
            label: 'ℙ(2B et 2R, simultané) =',
            placeholder: 'ex : 3/7 ou 0.429',
            accepted: ['3/7', '90/210', '0.43', '0.429'],
            numeric: 3 / 7,
            tol: 0.005,
            display: '3/7 ≈ 0,429'
          },
          solution: String.raw`
<ol>
  <li><strong>Tirage simultané :</strong> $|\Omega| = \binom{10}{4} = 210$.
    <ul>
      <li>$\mathbb{P}(2B,\ 2R) = \dfrac{\binom{6}{2}\binom{4}{2}}{\binom{10}{4}} = \dfrac{15 \times 6}{210} = \dfrac{90}{210} = \mathbf{\dfrac{3}{7}} \approx 0{,}429$.</li>
      <li>$\mathbb{P}(\text{au moins } 1R) = 1 - \mathbb{P}(4B) = 1 - \dfrac{\binom{6}{4}}{\binom{10}{4}} = 1 - \dfrac{15}{210} = \dfrac{195}{210} = \mathbf{\dfrac{13}{14}} \approx 0{,}929$.</li>
    </ul>
  </li>
  <li><strong>Avec remise</strong> ($\mathbb{P}(B)=0{,}6$, $\mathbb{P}(R)=0{,}4$) :
    $$\binom{4}{2} \times 0{,}6^2 \times 0{,}4^2 = 6 \times 0{,}36 \times 0{,}16 = \mathbf{0{,}3456}$$</li>
</ol>`
        },
        {
          id: 'm3_q2',
          label: 'Question 3.2 (B — Filtre anti-spam)',
          points: 2,
          prompt: String.raw`
<p>Un filtre anti-spam reçoit $30\,\%$ de spams ($S$) et $70\,\%$ de mails légitimes ($\overline{S}$). Un spam est bloqué ($B$) dans $95\,\%$ des cas ; un mail légitime est bloqué à tort dans $5\,\%$ des cas.</p>
<ol>
  <li>Calculer $\mathbb{P}(B)$ via la formule des probabilités totales.</li>
  <li>Un mail vient d’être bloqué. Quelle est la probabilité que ce soit réellement un spam, $\mathbb{P}(S \mid B)$ ?</li>
  <li>Les événements $S$ et $B$ sont-ils indépendants ? Justifier.</li>
</ol>`,
          check: {
            label: 'ℙ(B) =',
            placeholder: 'ex : 0.32',
            accepted: ['0.32', '8/25', '0.320'],
            numeric: 0.32,
            tol: 0.002,
            display: '0,32'
          },
          solution: String.raw`
<ol>
  <li><strong>Probabilités totales :</strong>
    $$\mathbb{P}(B) = \mathbb{P}(B \mid S)\mathbb{P}(S) + \mathbb{P}(B \mid \overline{S})\mathbb{P}(\overline{S}) = 0{,}95 \times 0{,}30 + 0{,}05 \times 0{,}70 = 0{,}285 + 0{,}035 = \mathbf{0{,}32}$$</li>
  <li><strong>Formule de Bayes :</strong>
    $$\mathbb{P}(S \mid B) = \frac{\mathbb{P}(B \mid S)\mathbb{P}(S)}{\mathbb{P}(B)} = \frac{0{,}285}{0{,}32} = \frac{57}{64} \approx \mathbf{0{,}891}\ (89{,}1\,\%)$$</li>
  <li><strong>Indépendance ?</strong> Non ! Car $\mathbb{P}(S \mid B) = \frac{57}{64} \approx 0{,}891 \ne 0{,}30 = \mathbb{P}(S)$ (ou de façon équivalente $\mathbb{P}(S \cap B) = 0{,}285 \ne 0{,}30 \times 0{,}32 = 0{,}096$).</li>
</ol>`
        }
      ]
    },

    /* --------- PARTIE 5 : DISTANCIEL — V.A., LOIS, COUPLES & ESPÉRANCE (4 pts) --------- */
    {
      id: 'part5',
      label: 'Exercice 4',
      title: 'Variables aléatoires, loi conjointe & espérance',
      mode: 'Distanciel',
      points: 4,
      intro: String.raw`<p><em>Les parties (A) et (B) sont indépendantes.</em></p>`,
      questions: [
        {
          id: 'm4_q1',
          label: 'Question 4.1 (A — Lois usuelles)',
          points: 2,
          prompt: String.raw`
<ol>
  <li>On envoie $15$ requêtes indépendantes vers un serveur ; chacune réussit avec probabilité $0{,}8$. Donner la loi de $X$ (nb de requêtes réussies), $\mathbb{E}(X)$, ainsi que la loi de $Y = 15 - X$ (nb d’échecs).</li>
  <li>Une connexion échoue parfois : chaque tentative réussit indépendamment avec probabilité $p = 0{,}25$. On réessaie jusqu’à la première réussite incluse. Donner la loi du nombre d’essais $Z$, calculer $\mathbb{P}(Z = 3)$ et $\mathbb{E}(Z)$.</li>
</ol>`,
          check: {
            label: '𝔼(Z) =',
            placeholder: 'ex : 4',
            accepted: ['4'],
            numeric: 4,
            display: '4'
          },
          solution: String.raw`
<ol>
  <li>$X$ est la somme de $15$ variables de Bernoulli indépendantes de paramètre $0{,}8$ :
    <ul>
      <li>$\mathbf{X \sim \mathcal{B}(15,\ 0{,}8)}$ ($\mathbb{P}(X=k) = \binom{15}{k}0{,}8^k 0{,}2^{15-k}$ pour $0 \le k \le 15$).</li>
      <li>$\mathbb{E}(X) = 15 \times 0{,}8 = \mathbf{12}$.</li>
      <li>$Y = 15 - X$ compte les échecs : $\mathbf{Y \sim \mathcal{B}(15,\ 0{,}2)}$.</li>
    </ul>
  </li>
  <li>$Z$ compte le nombre d’essais jusqu’au 1<sup>er</sup> succès inclus :
    <ul>
      <li>$\mathbf{Z \sim \mathcal{G}(0{,}25)}$ sur $\mathbb{N}^*$.</li>
      <li>$\mathbb{P}(Z = 3) = (1 - 0{,}25)^{3-1} \times 0{,}25 = \left(\dfrac{3}{4}\right)^2 \times \dfrac{1}{4} = \mathbf{\dfrac{9}{64}} \approx 0{,}141$.</li>
      <li>$\mathbb{E}(Z) = \dfrac{1}{0{,}25} = \mathbf{4}$ essais en moyenne.</li>
    </ul>
  </li>
</ol>`
        },
        {
          id: 'm4_q2',
          label: 'Question 4.2 (B — Tableau de loi conjointe)',
          points: 2,
          prompt: String.raw`
<p>La loi du couple discret $(U, V)$ est donnée par le tableau suivant :</p>
<div class="table-wrap" style="max-width:440px;">
  <table class="data-table center">
    <thead>
      <tr><th>$U \backslash V$</th><th>$0$</th><th>$1$</th><th>$2$</th></tr>
    </thead>
    <tbody>
      <tr><th>$0$</th><td>$1/6$</td><td>$a$</td><td>$1/6$</td></tr>
      <tr><th>$1$</th><td>$1/6$</td><td>$1/12$</td><td>$1/4$</td></tr>
    </tbody>
  </table>
</div>
<ol>
  <li>Déterminer $a$, puis écrire les lois marginales de $U$ et de $V$.</li>
  <li>$U$ et $V$ sont-elles indépendantes ? Justifier avec précision.</li>
  <li>Calculer $\mathbb{E}(U)$, $\mathbb{E}(V)$, puis $\mathbb{E}(2U + 3V)$.</li>
</ol>`,
          check: {
            label: 'a =',
            placeholder: 'ex : 1/6',
            accepted: ['1/6', '2/12', '0.167'],
            numeric: 1 / 6,
            tol: 0.005,
            display: '1/6'
          },
          solution: String.raw`
<ol>
  <li><strong>Valeur de $a$ :</strong> la somme des cases doit valoir $1$. Mettons tout sur $12$ :
    $$\frac{2}{12} + a + \frac{2}{12} + \frac{2}{12} + \frac{1}{12} + \frac{3}{12} = 1 \implies \frac{10}{12} + a = 1 \implies a = \frac{2}{12} = \mathbf{\frac{1}{6}}$$
    <strong>Lois marginales :</strong>
    <ul>
      <li>$\mathbb{P}(U=0) = \frac{1}{6}+\frac{1}{6}+\frac{1}{6} = \mathbf{\frac{1}{2}}$, $\mathbb{P}(U=1) = \frac{2}{12}+\frac{1}{12}+\frac{3}{12} = \mathbf{\frac{1}{2}}$.</li>
      <li>$\mathbb{P}(V=0) = \frac{1}{6}+\frac{1}{6} = \mathbf{\frac{1}{3}}$, $\mathbb{P}(V=1) = \frac{2}{12}+\frac{1}{12} = \mathbf{\frac{1}{4}}$, $\mathbb{P}(V=2) = \frac{2}{12}+\frac{3}{12} = \mathbf{\frac{5}{12}}$.</li>
    </ul>
    <em>(Vérification : $\frac{1}{3}+\frac{1}{4}+\frac{5}{12} = \frac{4+3+5}{12} = 1$ !)</em>
  </li>
  <li><strong>Indépendance ?</strong> Attention au piège ! Pour $(0, 0)$, on a bien $\mathbb{P}(U=0, V=0) = \frac{1}{6} = \frac{1}{2} \times \frac{1}{3}$.<br/>
    Mais pour $(0, 1)$ :
    $$\mathbb{P}(U=0,\ V=1) = \frac{1}{6} \ne \frac{1}{8} = \frac{1}{2} \times \frac{1}{4} = \mathbb{P}(U=0)\,\mathbb{P}(V=1)$$
    Donc $U$ et $V$ <strong>ne sont PAS indépendantes</strong> !</li>
  <li><strong>Espérances :</strong>
    <ul>
      <li>$\mathbb{E}(U) = 0 \times \frac{1}{2} + 1 \times \frac{1}{2} = \mathbf{\frac{1}{2}}$.</li>
      <li>$\mathbb{E}(V) = 0 \times \frac{1}{3} + 1 \times \frac{1}{4} + 2 \times \frac{5}{12} = \frac{3 + 10}{12} = \mathbf{\frac{13}{12}}$.</li>
      <li>Par linéarité (toujours vraie, même sans indépendance !) :
        $$\mathbb{E}(2U + 3V) = 2\mathbb{E}(U) + 3\mathbb{E}(V) = 2\left(\frac{1}{2}\right) + 3\left(\frac{13}{12}\right) = 1 + \frac{13}{4} = \mathbf{\frac{17}{4}} = 4{,}25$$</li>
    </ul>
  </li>
</ol>`
        }
      ]
    }
  ]
};
