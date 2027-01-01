/* =========================================================
   Les 15 questions de cours officielles (MADOC 2026-2027)
   Ordre exact de Programme-de-revision-proba-L2-info.pdf
   ========================================================= */

window.FLASHCARDS_DATA = [
  {
    id: 'fc1',
    num: 1,
    category: 'Dénombrement (Ch. 1)',
    shortLabel: 'Arrangement Aₙᵏ',
    question: String.raw`Donner la formule d’un arrangement $A_n^k$ pour $0 \le k \le n$.`,
    answer: String.raw`$$A_n^k = \frac{n!}{(n-k)!} = n(n-1)\cdots(n-k+1)$$`,
    example: String.raw`$A_6^3 = \frac{6!}{3!} = 6 \times 5 \times 4 = 120$ (nombres de 3 chiffres distincts parmi 6).`,
    trap: String.raw`Ordre <strong>compte</strong>, <strong>sans</strong> répétition. Ne pas diviser par $k!$ (ça c’est $\binom{n}{k}$). Convention : $A_n^0 = 1$ et $A_n^n = n!$.`,
    quizOptions: [
      String.raw`$A_n^k = \dfrac{n!}{k!(n-k)!}$`,
      String.raw`$A_n^k = \dfrac{n!}{(n-k)!}$`,
      String.raw`$A_n^k = n^k$`,
      String.raw`$A_n^k = \dfrac{(n-k)!}{n!}$`
    ],
    quizAnswerIndex: 1
  },
  {
    id: 'fc2',
    num: 2,
    category: 'Dénombrement (Ch. 1)',
    shortLabel: 'Combinaison C(n,k)',
    question: String.raw`Donner la formule d’une combinaison $\binom{n}{k}$ pour $0 \le k \le n$.`,
    answer: String.raw`$$\binom{n}{k} = \frac{n!}{k!(n-k)!} = \frac{A_n^k}{k!}$$`,
    example: String.raw`$\binom{6}{3} = \frac{6 \times 5 \times 4}{3 \times 2 \times 1} = 20$ (mots avec 3 <code>D</code> et 3 <code>H</code>).`,
    trap: String.raw`Ordre <strong>ne compte pas</strong>, <strong>sans</strong> répétition (tirage simultané). Penser à $0! = 1$, $\binom{n}{0}=\binom{n}{n}=1$ et $\binom{n}{k}=\binom{n}{n-k}$.`,
    quizOptions: [
      String.raw`$\dbinom{n}{k} = \dfrac{n!}{(n-k)!}$`,
      String.raw`$\dbinom{n}{k} = \dfrac{n!}{k!}$`,
      String.raw`$\dbinom{n}{k} = \dfrac{n!}{k!(n-k)!}$`,
      String.raw`$\dbinom{n}{k} = \dfrac{k!}{n!(n-k)!}$`
    ],
    quizAnswerIndex: 2
  },
  {
    id: 'fc3',
    num: 3,
    category: 'Probabilités (Ch. 2)',
    shortLabel: 'Poincaré ℙ(A ∪ B)',
    question: String.raw`Donner la formule de $\mathbb{P}(A \cup B)$ (propriété de Poincaré).`,
    answer: String.raw`$$\mathbb{P}(A \cup B) = \mathbb{P}(A) + \mathbb{P}(B) - \mathbb{P}(A \cap B)$$`,
    example: String.raw`Si $\mathbb{P}(A)=0{,}5$, $\mathbb{P}(B)=0{,}7$, $\mathbb{P}(A\cup B)=0{,}9$, alors $\mathbb{P}(A\cap B)=0{,}5+0{,}7-0{,}9=0{,}3$.`,
    trap: String.raw`Ne pas oublier de <strong>soustraire</strong> $\mathbb{P}(A \cap B)$ ! L’égalité $\mathbb{P}(A\cup B) = \mathbb{P}(A)+\mathbb{P}(B)$ n’est vraie que si $A$ et $B$ sont <strong>disjoints</strong>.`,
    quizOptions: [
      String.raw`$\mathbb{P}(A) + \mathbb{P}(B) + \mathbb{P}(A \cap B)$`,
      String.raw`$\mathbb{P}(A) + \mathbb{P}(B) - \mathbb{P}(A \cap B)$`,
      String.raw`$\mathbb{P}(A)\mathbb{P}(B) - \mathbb{P}(A \cap B)$`,
      String.raw`$1 - \mathbb{P}(A)\mathbb{P}(B)$`
    ],
    quizAnswerIndex: 1
  },
  {
    id: 'fc4',
    num: 4,
    category: 'Probabilités (Ch. 2)',
    shortLabel: 'Complémentaire ℙ(A)',
    question: String.raw`Exprimer $\mathbb{P}(A)$ en fonction de $\mathbb{P}(\overline{A})$.`,
    answer: String.raw`$$\mathbb{P}(A) = 1 - \mathbb{P}(\overline{A})$$`,
    example: String.raw`$\mathbb{P}(\text{au moins un } 6) = 1 - \mathbb{P}(\text{aucun } 6) = 1 - (5/6)^n$.`,
    trap: String.raw`Notation équivalente sur les sujets : $\overline{A} = A^c$. Se démontre car $\Omega = A \cup \overline{A}$ (union disjointe) et $\mathbb{P}(\Omega)=1$.`,
    quizOptions: [
      String.raw`$\mathbb{P}(A) = \dfrac{1}{\mathbb{P}(\overline{A})}$`,
      String.raw`$\mathbb{P}(A) = -\mathbb{P}(\overline{A})$`,
      String.raw`$\mathbb{P}(A) = 1 - \mathbb{P}(\overline{A})$`,
      String.raw`$\mathbb{P}(A) = 1 + \mathbb{P}(\overline{A})$`
    ],
    quizAnswerIndex: 2
  },
  {
    id: 'fc5',
    num: 5,
    category: 'Probabilités (Ch. 2)',
    shortLabel: 'Inclusion A ⊂ B',
    question: String.raw`Quel est le lien entre $\mathbb{P}(A)$ et $\mathbb{P}(B)$ si $A \subset B$ ?`,
    answer: String.raw`$$\mathbb{P}(A) \le \mathbb{P}(B)$$`,
    example: String.raw`« Tirer deux fois 6 » ($A$) $\subset$ « tirer au moins une fois 6 » ($B$), donc $\mathbb{P}(A) \le \mathbb{P}(B)$.`,
    trap: String.raw`On a aussi $\mathbb{P}(B \setminus A) = \mathbb{P}(B) - \mathbb{P}(A) \ge 0$. Attention : le sens de l’inégalité est $\le$ (pas strictement $<$, car $\mathbb{P}(B\setminus A)$ peut être nul).`,
    quizOptions: [
      String.raw`$\mathbb{P}(A) \ge \mathbb{P}(B)$`,
      String.raw`$\mathbb{P}(A) \le \mathbb{P}(B)$`,
      String.raw`$\mathbb{P}(A) + \mathbb{P}(B) = 1$`,
      String.raw`$\mathbb{P}(A \cap B) = \mathbb{P}(A)\mathbb{P}(B)$`
    ],
    quizAnswerIndex: 1
  },
  {
    id: 'fc6',
    num: 6,
    category: 'Conditionnement (Ch. 3)',
    shortLabel: 'Proba cond. ℙ(A|B)',
    question: String.raw`Donner la formule de $\mathbb{P}(A \mid B)$ (en précisant la condition sur $B$).`,
    answer: String.raw`$$\mathbb{P}(A \mid B) = \frac{\mathbb{P}(A \cap B)}{\mathbb{P}(B)} \qquad (\text{pour } \mathbb{P}(B) > 0)$$`,
    example: String.raw`Deux enfants dont au moins une fille ($B$, proba $3/4$) : proba d’avoir 2 filles ($A$, proba $1/4$) = $\frac{1/4}{3/4} = 1/3$.`,
    trap: String.raw`On divise par la proba de ce qu’on <strong>sait</strong> ($\mathbb{P}(B)$), pas $\mathbb{P}(A)$ ! Ne pas oublier d’écrire $\mathbb{P}(B) > 0$ (ou $\ne 0$).`,
    quizOptions: [
      String.raw`$\dfrac{\mathbb{P}(A \cap B)}{\mathbb{P}(A)}$`,
      String.raw`$\dfrac{\mathbb{P}(A \cap B)}{\mathbb{P}(B)}$ (si $\mathbb{P}(B) > 0$)`,
      String.raw`$\dfrac{\mathbb{P}(A)}{\mathbb{P}(B)}$`,
      String.raw`$\dfrac{\mathbb{P}(A \cup B)}{\mathbb{P}(B)}$`
    ],
    quizAnswerIndex: 1
  },
  {
    id: 'fc7',
    num: 7,
    category: 'Probabilités (Ch. 2–3)',
    shortLabel: 'Partition ℙ(A)',
    question: String.raw`Exprimer $\mathbb{P}(A)$ en fonction de $\mathbb{P}(A \cap \overline{B})$ et $\mathbb{P}(A \cap B)$.`,
    answer: String.raw`$$\mathbb{P}(A) = \mathbb{P}(A \cap \overline{B}) + \mathbb{P}(A \cap B)$$`,
    example: String.raw`C’est la base de la formule des probabilités totales : $\mathbb{P}(A) = \mathbb{P}(A \mid \overline{B})\mathbb{P}(\overline{B}) + \mathbb{P}(A \mid B)\mathbb{P}(B)$.`,
    trap: String.raw`Valable car $(A \cap \overline{B})$ et $(A \cap B)$ sont <strong>disjoints</strong> et leur union vaut exactement $A$.`,
    quizOptions: [
      String.raw`$\mathbb{P}(A) = \mathbb{P}(A \cap \overline{B})\,\mathbb{P}(A \cap B)$`,
      String.raw`$\mathbb{P}(A) = \mathbb{P}(A \cap \overline{B}) - \mathbb{P}(A \cap B)$`,
      String.raw`$\mathbb{P}(A) = \mathbb{P}(A \cap \overline{B}) + \mathbb{P}(A \cap B)$`,
      String.raw`$\mathbb{P}(A) = 1 - \mathbb{P}(A \cap \overline{B}) - \mathbb{P}(A \cap B)$`
    ],
    quizAnswerIndex: 2
  },
  {
    id: 'fc8',
    num: 8,
    category: 'Indépendance (Ch. 3)',
    shortLabel: 'Événements indépendants',
    question: String.raw`Donner la formule de $\mathbb{P}(A \cap B)$ si $A$ et $B$ sont indépendants.`,
    answer: String.raw`$$\mathbb{P}(A \cap B) = \mathbb{P}(A) \times \mathbb{P}(B)$$`,
    example: String.raw`Deux lancers de dé indépendants : $\mathbb{P}(D_1=6,\ D_2=6) = \frac{1}{6} \times \frac{1}{6} = \frac{1}{36}$.`,
    trap: String.raw`Ne PAS confondre avec <strong>incompatibles</strong> ($A \cap B = \emptyset \Rightarrow \mathbb{P}(A\cap B) = 0$) !`,
    quizOptions: [
      String.raw`$\mathbb{P}(A \cap B) = 0$`,
      String.raw`$\mathbb{P}(A \cap B) = \mathbb{P}(A) + \mathbb{P}(B)$`,
      String.raw`$\mathbb{P}(A \cap B) = \mathbb{P}(A)\,\mathbb{P}(B)$`,
      String.raw`$\mathbb{P}(A \cap B) = \dfrac{\mathbb{P}(A)}{\mathbb{P}(B)}$`
    ],
    quizAnswerIndex: 2
  },
  {
    id: 'fc9',
    num: 9,
    category: 'Lois usuelles (Ch. 4 & 6)',
    shortLabel: 'Loi Uniforme U({1,…,n})',
    question: String.raw`Donner la loi et l’espérance d’une variable aléatoire $X \sim \mathcal{U}(\{1, \dots, n\})$.`,
    answer: String.raw`$$\forall k \in \{1,\dots,n\},\ \mathbb{P}(X = k) = \frac{1}{n} \qquad \text{et} \qquad \mathbb{E}(X) = \frac{n+1}{2}$$`,
    example: String.raw`Dé équilibré ($n=6$) : $\mathbb{P}(X=k) = \frac{1}{6}$ et $\mathbb{E}(X) = \frac{7}{2} = 3{,}5$.`,
    trap: String.raw`C’est $\dfrac{n+1}{2}$ et non $\dfrac{n}{2}$ (car les valeurs commencent à $1$, pas à $0$ !).`,
    quizOptions: [
      String.raw`$\mathbb{P}(X=k)=\dfrac{1}{n}$, $\mathbb{E}(X)=\dfrac{n}{2}$`,
      String.raw`$\mathbb{P}(X=k)=\dfrac{1}{n}$, $\mathbb{E}(X)=\dfrac{n+1}{2}$`,
      String.raw`$\mathbb{P}(X=k)=\dfrac{k}{n}$, $\mathbb{E}(X)=\dfrac{n+1}{2}$`,
      String.raw`$\mathbb{P}(X=k)=\dfrac{1}{n+1}$, $\mathbb{E}(X)=\dfrac{n}{2}$`
    ],
    quizAnswerIndex: 1
  },
  {
    id: 'fc10',
    num: 10,
    category: 'Lois usuelles (Ch. 4 & 6)',
    shortLabel: 'Loi Bernoulli B(p)',
    question: String.raw`Donner la loi et l’espérance d’une variable aléatoire $X \sim \mathcal{B}(p)$ de paramètre $p \in [0, 1]$.`,
    answer: String.raw`$$\mathbb{P}(X = 1) = p,\quad \mathbb{P}(X = 0) = 1 - p \qquad \text{et} \qquad \mathbb{E}(X) = p$$`,
    example: String.raw`Lancer d’une pièce truquée avec $\mathbb{P}(\text{pile}) = 0{,}3$ : $X \in \{0,1\}$, $\mathbb{E}(X) = 0{,}3$.`,
    trap: String.raw`Préciser les <strong>deux</strong> valeurs prises ($0$ et $1$). Une somme de $n$ Bernoulli indépendantes donne une Binomiale $\mathcal{B}(n, p)$.`,
    quizOptions: [
      String.raw`$\mathbb{P}(X=1)=1-p,\ \mathbb{P}(X=0)=p,\ \mathbb{E}(X)=1-p$`,
      String.raw`$\mathbb{P}(X=1)=p,\ \mathbb{P}(X=0)=1-p,\ \mathbb{E}(X)=p$`,
      String.raw`$\mathbb{P}(X=1)=p,\ \mathbb{P}(X=0)=1-p,\ \mathbb{E}(X)=p(1-p)$`,
      String.raw`$\mathbb{P}(X=k)=p^k(1-p)^{1-k}$ pour $k \in \mathbb{N}$`
    ],
    quizAnswerIndex: 1
  },
  {
    id: 'fc11',
    num: 11,
    category: 'Lois usuelles (Ch. 4 & 6)',
    shortLabel: 'Loi Binomiale B(n,p)',
    question: String.raw`Donner la loi et l’espérance d’une variable aléatoire $X \sim \mathcal{B}(n, p)$ ($p \in [0,1],\ n \in \mathbb{N}^*$).`,
    answer: String.raw`$$\forall k \in \{0,\dots,n\},\ \mathbb{P}(X = k) = \binom{n}{k} p^k (1-p)^{n-k} \qquad \text{et} \qquad \mathbb{E}(X) = np$$`,
    example: String.raw`20 graines germent chacune avec proba $0{,}9$ : $X \sim \mathcal{B}(20, 0{,}9)$, $\mathbb{E}(X) = 18$.`,
    trap: String.raw`Le support va de <strong>$0$ à $n$</strong> (pas de $1$ à $n$). Ne pas inverser les exposants : $p^k$ et $(1-p)^{n-k}$.`,
    quizOptions: [
      String.raw`$\mathbb{P}(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$ ($0\le k\le n$), $\mathbb{E}(X)=np$`,
      String.raw`$\mathbb{P}(X=k)=p^k(1-p)^{n-k}$ ($0\le k\le n$), $\mathbb{E}(X)=np$`,
      String.raw`$\mathbb{P}(X=k)=\binom{n}{k}p^{n-k}(1-p)^k$ ($0\le k\le n$), $\mathbb{E}(X)=np(1-p)$`,
      String.raw`$\mathbb{P}(X=k)=A_n^k p^k(1-p)^{n-k}$ ($1\le k\le n$), $\mathbb{E}(X)=p/n$`
    ],
    quizAnswerIndex: 0
  },
  {
    id: 'fc12',
    num: 12,
    category: 'Lois usuelles (Ch. 4 & 6)',
    shortLabel: 'Loi Géométrique G(p)',
    question: String.raw`Donner la loi et l’espérance d’une variable aléatoire $X \sim \mathcal{G}(p)$ ($p \in\, ]0,1[$).`,
    answer: String.raw`$$\forall k \in \mathbb{N}^*,\ \mathbb{P}(X = k) = (1-p)^{k-1} p \qquad \text{et} \qquad \mathbb{E}(X) = \frac{1}{p}$$`,
    example: String.raw`Lancer un dé jusqu’au 1<sup>er</sup> six ($p=1/6$) : en moyenne $\mathbb{E}(X) = 6$ lancers.`,
    trap: String.raw`À Nantes (2026–2027), $X$ est définie sur <strong>$\mathbb{N}^* = \{1,2,\dots\}$</strong> : exposant <strong>$k-1$</strong> et $\mathbb{E}(X) = \dfrac{1}{p}$ !`,
    quizOptions: [
      String.raw`$\forall k\in\mathbb{N},\ \mathbb{P}(X=k)=(1-p)^k p,\ \mathbb{E}(X)=\dfrac{1-p}{p}$`,
      String.raw`$\forall k\in\mathbb{N}^*,\ \mathbb{P}(X=k)=(1-p)^{k-1} p,\ \mathbb{E}(X)=\dfrac{1}{p}$`,
      String.raw`$\forall k\in\mathbb{N}^*,\ \mathbb{P}(X=k)=p^{k-1}(1-p),\ \mathbb{E}(X)=p$`,
      String.raw`$\forall k\in\mathbb{N}^*,\ \mathbb{P}(X=k)=(1-p)^k p,\ \mathbb{E}(X)=\dfrac{1}{p^2}$`
    ],
    quizAnswerIndex: 1
  },
  {
    id: 'fc13',
    num: 13,
    category: 'Lois usuelles (Ch. 4 & 6)',
    shortLabel: 'Loi de Poisson P(λ)',
    question: String.raw`Donner la loi et l’espérance d’une variable aléatoire $X \sim \mathcal{P}(\lambda)$ ($\lambda > 0$).`,
    answer: String.raw`$$\forall k \in \mathbb{N},\ \mathbb{P}(X = k) = e^{-\lambda} \frac{\lambda^k}{k!} \qquad \text{et} \qquad \mathbb{E}(X) = \lambda$$`,
    example: String.raw`$\lambda = 3$ pannes/jour : $\mathbb{P}(X=0) = e^{-3}$ et $\mathbb{E}(X) = 3$.`,
    trap: String.raw`Support = <strong>$\mathbb{N} = \{0, 1, 2, \dots\}$</strong> (commence à $0$, avec $0! = 1$ !). Ne pas oublier le signe moins dans $e^{-\lambda}$.`,
    quizOptions: [
      String.raw`$\forall k\in\mathbb{N},\ \mathbb{P}(X=k)=e^{\lambda}\dfrac{\lambda^k}{k!},\ \mathbb{E}(X)=\lambda$`,
      String.raw`$\forall k\in\mathbb{N}^*,\ \mathbb{P}(X=k)=e^{-\lambda}\dfrac{\lambda^k}{k!},\ \mathbb{E}(X)=\dfrac{1}{\lambda}$`,
      String.raw`$\forall k\in\mathbb{N},\ \mathbb{P}(X=k)=e^{-\lambda}\dfrac{\lambda^k}{k!},\ \mathbb{E}(X)=\lambda$`,
      String.raw`$\forall k\in\mathbb{N},\ \mathbb{P}(X=k)=\dfrac{\lambda^k}{k!},\ \mathbb{E}(X)=e^{-\lambda}$`
    ],
    quizAnswerIndex: 2
  },
  {
    id: 'fc14',
    num: 14,
    category: 'Espérance (Ch. 6)',
    shortLabel: 'Définition de 𝔼(X)',
    question: String.raw`Donner la définition de l’espérance d’une variable aléatoire $X$ qui prend les valeurs $(x_1, x_2, \dots, x_K)$.`,
    answer: String.raw`$$\mathbb{E}(X) = \sum_{k=1}^K x_k\,\mathbb{P}(X = x_k)$$`,
    example: String.raw`Pour $X \in \{0, 1\}$ avec $\mathbb{P}(X=1)=p$ : $\mathbb{E}(X) = 0\cdot(1-p) + 1\cdot p = p$.`,
    trap: String.raw`On multiplie chaque <strong>valeur $x_k$</strong> par sa <strong>probabilité $\mathbb{P}(X=x_k)$</strong> (ne pas oublier $x_k$, ni le mettre au carré !).`,
    quizOptions: [
      String.raw`$\mathbb{E}(X) = \sum_{k=1}^K \mathbb{P}(X = x_k)$`,
      String.raw`$\mathbb{E}(X) = \dfrac{1}{K} \sum_{k=1}^K x_k$`,
      String.raw`$\mathbb{E}(X) = \sum_{k=1}^K x_k\,\mathbb{P}(X = x_k)$`,
      String.raw`$\mathbb{E}(X) = \sum_{k=1}^K x_k^2\,\mathbb{P}(X = x_k)$`
    ],
    quizAnswerIndex: 2
  },
  {
    id: 'fc15',
    num: 15,
    category: 'Indépendance (Ch. 4–5)',
    shortLabel: 'V.a. discrètes indép.',
    question: String.raw`Donner la définition de l’indépendance de deux variables aléatoires discrètes $X$ et $Y$.`,
    answer: String.raw`$$\forall x_i \in X(\Omega),\ \forall y_j \in Y(\Omega), \qquad \mathbb{P}(X = x_i,\ Y = y_j) = \mathbb{P}(X = x_i)\,\mathbb{P}(Y = y_j)$$`,
    example: String.raw`Dans un tableau de loi conjointe, chaque case doit être égale au produit de la somme de sa ligne par la somme de sa colonne.`,
    trap: String.raw`Il faut bien écrire le quantificateur <strong>« pour tout $x_i$ et pour tout $y_j$ »</strong> ! Une seule case fausse suffit à prouver la NON-indépendance.`,
    quizOptions: [
      String.raw`$\exists (x,y),\ \mathbb{P}(X=x, Y=y) = \mathbb{P}(X=x)\mathbb{P}(Y=y)$`,
      String.raw`$\forall x \in X(\Omega),\ \forall y \in Y(\Omega),\ \mathbb{P}(X=x, Y=y) = \mathbb{P}(X=x)\mathbb{P}(Y=y)$`,
      String.raw`$\mathbb{E}(X+Y) = \mathbb{E}(X) + \mathbb{E}(Y)$`,
      String.raw`$\forall x, y,\ \mathbb{P}(X=x, Y=y) = 0$`
    ],
    quizAnswerIndex: 1
  }
];
