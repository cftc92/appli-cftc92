/* =====================================================================
   FICHES « MES DROITS » ET QUIZ (4 langues)
   Informations générales tirées du Code du travail. Aucune réponse personnalisée.
   À faire relire par le service juridique.
   ===================================================================== */
window.DROITS = [
{ id:"rupture-conventionnelle", cat:"rupture", i:"sortie", g:"g-rose", min:3, q:"rupture conventionnelle",
  fr:{ titre:"La rupture conventionnelle", chapo:"Quitter son CDI d'un commun accord avec son employeur, sans démissionner ni être licencié.",
    chiffre:{ n:"15", t:"jours calendaires pour changer d'avis après la signature, pour le salarié comme pour l'employeur." },
    blocs:[
      { h:"Le principe", p:"La rupture conventionnelle met fin à un CDI d'un commun accord. Elle ne peut être imposée ni par l'employeur, ni par le salarié." },
      { h:"Les étapes prévues par la loi", l:["Un ou plusieurs entretiens pour discuter des conditions.","Possibilité de se faire assister lors de ces entretiens.","Signature de la convention, puis 15 jours calendaires de délai de rétractation.","Demande d'homologation à l'administration (DREETS), qui dispose de 15 jours ouvrables pour répondre."] },
      { h:"L'indemnité", p:"Elle ne peut pas être inférieure à l'indemnité légale de licenciement, ou à celle prévue par la convention collective si elle est plus favorable." },
      { h:"L'assurance chômage", p:"La rupture conventionnelle peut ouvrir droit à l'allocation chômage. Les règles d'indemnisation évoluent régulièrement : renseignez-vous auprès de France Travail." }
    ]},
  en:{ titre:"Mutual termination (rupture conventionnelle)", chapo:"Ending a permanent contract (CDI) by mutual agreement with your employer, without resigning or being dismissed.",
    chiffre:{ n:"15", t:"calendar days to change your mind after signing, for both the employee and the employer." },
    blocs:[
      { h:"The principle", p:"A mutual termination ends a CDI by common agreement. It cannot be imposed by the employer or by the employee." },
      { h:"The steps set by law", l:["One or more meetings to discuss the terms.","You may be accompanied during these meetings.","Signature of the agreement, then a 15 calendar day withdrawal period.","Request for approval to the administration (DREETS), which has 15 working days to reply."] },
      { h:"The payment", p:"It cannot be lower than the legal dismissal payment, or the one set by the collective agreement if it is more favourable." },
      { h:"Unemployment benefits", p:"A mutual termination can give entitlement to unemployment benefits. The rules change regularly: check with France Travail." }
    ]},
  ar:{ titre:"الإنهاء بالتراضي", chapo:"إنهاء عقد العمل غير محدد المدة باتفاق مشترك مع المشغّل، دون استقالة أو فصل.",
    chiffre:{ n:"15", t:"يومًا تقويميًا للتراجع بعد التوقيع، للأجير وللمشغّل على حدّ سواء." },
    blocs:[
      { h:"المبدأ", p:"ينهي الإنهاء بالتراضي عقد العمل غير محدد المدة باتفاق الطرفين. لا يمكن أن يفرضه المشغّل ولا الأجير." },
      { h:"المراحل التي ينص عليها القانون", l:["مقابلة أو أكثر لمناقشة الشروط.","إمكانية الاستعانة بمرافق خلال هذه المقابلات.","توقيع الاتفاقية، ثم مهلة تراجع مدتها 15 يومًا تقويميًا.","طلب المصادقة من الإدارة (DREETS) التي لديها 15 يوم عمل للرد."] },
      { h:"التعويض", p:"لا يمكن أن يقل عن التعويض القانوني عن الفصل، أو عن التعويض الذي تنص عليه الاتفاقية الجماعية إن كان أفضل." },
      { h:"تأمين البطالة", p:"يمكن أن يفتح الإنهاء بالتراضي الحق في منحة البطالة. قواعد التعويض تتغير بانتظام: استفسر لدى France Travail." }
    ]},
  es:{ titre:"La ruptura convencional", chapo:"Poner fin a un contrato indefinido (CDI) de común acuerdo con el empleador, sin dimitir ni ser despedido.",
    chiffre:{ n:"15", t:"días naturales para echarse atrás tras la firma, tanto para el trabajador como para el empleador." },
    blocs:[
      { h:"El principio", p:"La ruptura convencional pone fin a un CDI de común acuerdo. No puede imponerla ni el empleador ni el trabajador." },
      { h:"Las etapas previstas por la ley", l:["Una o varias entrevistas para hablar de las condiciones.","Posibilidad de ir acompañado a estas entrevistas.","Firma del convenio y luego 15 días naturales de plazo de retractación.","Solicitud de homologación a la administración (DREETS), que tiene 15 días hábiles para responder."] },
      { h:"La indemnización", p:"No puede ser inferior a la indemnización legal por despido, o a la del convenio colectivo si es más favorable." },
      { h:"El paro", p:"La ruptura convencional puede dar derecho a la prestación por desempleo. Las reglas cambian con frecuencia: infórmate en France Travail." }
    ]}
},
{ id:"licenciement", cat:"rupture", i:"x", g:"g-rose", min:3, q:"licenciement procédure",
  fr:{ titre:"Le licenciement : la procédure", chapo:"Un licenciement doit suivre des étapes précises fixées par le Code du travail.",
    chiffre:{ n:"5", t:"jours ouvrables minimum entre la convocation et l'entretien préalable." },
    blocs:[
      { h:"La convocation", p:"Le salarié reçoit une lettre (recommandée ou remise en main propre) qui le convoque à un entretien préalable. Elle indique l'objet, la date, l'heure, le lieu et la possibilité de se faire assister." },
      { h:"L'entretien préalable", l:["L'employeur indique les motifs envisagés et recueille les explications du salarié.","Le salarié peut se faire assister par une personne de l'entreprise.","En l'absence de représentants du personnel, il peut faire appel à un conseiller du salarié (liste en mairie ou à l'inspection du travail)."] },
      { h:"La lettre de licenciement", p:"Elle ne peut pas être envoyée moins de 2 jours ouvrables après l'entretien et doit énoncer le ou les motifs." },
      { h:"À la fin du contrat", l:["Un préavis, sauf faute grave ou lourde.","Une indemnité légale de licenciement à partir de 8 mois d'ancienneté, sauf faute grave ou lourde.","Les documents de fin de contrat : certificat de travail, attestation France Travail, solde de tout compte."] }
    ]},
  en:{ titre:"Dismissal: the procedure", chapo:"A dismissal must follow specific steps set by the French Labour Code.",
    chiffre:{ n:"5", t:"working days minimum between the invitation letter and the preliminary meeting." },
    blocs:[
      { h:"The invitation", p:"The employee receives a letter (registered or hand-delivered) inviting them to a preliminary meeting. It states the purpose, date, time, place and the right to be accompanied." },
      { h:"The preliminary meeting", l:["The employer explains the reasons being considered and listens to the employee.","The employee may be accompanied by someone from the company.","If there are no staff representatives, they may call on an employee adviser (list at the town hall or labour inspectorate)."] },
      { h:"The dismissal letter", p:"It cannot be sent less than 2 working days after the meeting and must state the reason(s)." },
      { h:"At the end of the contract", l:["A notice period, except for serious or gross misconduct.","A legal dismissal payment after 8 months of service, except for serious or gross misconduct.","End-of-contract documents: work certificate, France Travail certificate, final settlement."] }
    ]},
  ar:{ titre:"الفصل من العمل: الإجراءات", chapo:"يجب أن يتبع الفصل مراحل محددة ينص عليها قانون العمل الفرنسي.",
    chiffre:{ n:"5", t:"أيام عمل على الأقل بين الاستدعاء والمقابلة التمهيدية." },
    blocs:[
      { h:"الاستدعاء", p:"يتلقى الأجير رسالة (مضمونة أو مسلّمة باليد) تستدعيه إلى مقابلة تمهيدية. تذكر الموضوع والتاريخ والساعة والمكان وإمكانية الاستعانة بمرافق." },
      { h:"المقابلة التمهيدية", l:["يعرض المشغّل الأسباب المحتملة ويستمع إلى توضيحات الأجير.","يمكن للأجير الاستعانة بشخص من المؤسسة.","في غياب ممثلي العمال، يمكنه الاستعانة بمستشار الأجير (القائمة متوفرة في البلدية أو مفتشية الشغل)."] },
      { h:"رسالة الفصل", p:"لا يمكن إرسالها قبل مرور يومي عمل على المقابلة، ويجب أن تذكر سبب أو أسباب الفصل." },
      { h:"عند نهاية العقد", l:["مهلة إشعار، إلا في حالة الخطأ الجسيم أو الفادح.","تعويض قانوني عن الفصل ابتداءً من 8 أشهر من الأقدمية، إلا في حالة الخطأ الجسيم أو الفادح.","وثائق نهاية العقد: شهادة العمل، شهادة France Travail، كشف التصفية النهائية."] }
    ]},
  es:{ titre:"El despido: el procedimiento", chapo:"Un despido debe seguir unas etapas precisas fijadas por el Código de trabajo.",
    chiffre:{ n:"5", t:"días hábiles como mínimo entre la convocatoria y la entrevista previa." },
    blocs:[
      { h:"La convocatoria", p:"El trabajador recibe una carta (certificada o entregada en mano) que lo convoca a una entrevista previa. Indica el objeto, la fecha, la hora, el lugar y la posibilidad de ir acompañado." },
      { h:"La entrevista previa", l:["El empleador expone los motivos previstos y escucha las explicaciones del trabajador.","El trabajador puede ir acompañado por una persona de la empresa.","Si no hay representantes del personal, puede recurrir a un consejero del trabajador (lista en el ayuntamiento o la inspección de trabajo)."] },
      { h:"La carta de despido", p:"No puede enviarse antes de 2 días hábiles tras la entrevista y debe indicar el motivo o los motivos." },
      { h:"Al final del contrato", l:["Un preaviso, salvo falta grave o muy grave.","Una indemnización legal por despido a partir de 8 meses de antigüedad, salvo falta grave o muy grave.","Los documentos de fin de contrato: certificado de trabajo, certificado France Travail, liquidación final."] }
    ]}
},
{ id:"demission", cat:"rupture", i:"sortie", g:"g-jaune", min:2, q:"démission", courrier:"demission",
  fr:{ titre:"Démission et abandon de poste", chapo:"Quitter son emploi de sa propre initiative : ce que prévoit la loi.",
    blocs:[
      { h:"Démissionner", p:"La volonté de démissionner doit être claire et sans ambiguïté. Un écrit n'est pas toujours obligatoire, mais il est vivement conseillé." },
      { h:"Le préavis", p:"Sa durée dépend de la convention collective, du contrat ou des usages. Il peut être réduit ou supprimé d'un commun accord avec l'employeur." },
      { h:"L'assurance chômage", p:"En principe, la démission n'ouvre pas droit au chômage, sauf cas de démission considérée comme légitime ou de projet de reconversion professionnelle validé. Renseignez-vous auprès de France Travail." },
      { h:"L'abandon de poste", p:"Depuis 2023, le salarié qui abandonne son poste et ne reprend pas le travail après une mise en demeure de l'employeur peut être présumé démissionnaire." }
    ]},
  en:{ titre:"Resignation and job abandonment", chapo:"Leaving your job on your own initiative: what the law says.",
    blocs:[
      { h:"Resigning", p:"The decision to resign must be clear and unambiguous. A written letter is not always required, but it is strongly recommended." },
      { h:"The notice period", p:"Its length depends on the collective agreement, the contract or custom. It can be shortened or waived by agreement with the employer." },
      { h:"Unemployment benefits", p:"As a rule, resigning does not give entitlement to unemployment benefits, except for resignations considered legitimate or an approved career change project. Check with France Travail." },
      { h:"Job abandonment", p:"Since 2023, an employee who abandons their job and does not return after a formal notice from the employer may be presumed to have resigned." }
    ]},
  ar:{ titre:"الاستقالة وترك المنصب", chapo:"مغادرة العمل بمبادرة شخصية: ما ينص عليه القانون.",
    blocs:[
      { h:"الاستقالة", p:"يجب أن تكون إرادة الاستقالة واضحة ولا لبس فيها. الكتابة ليست إلزامية دائمًا، لكنها موصى بها بشدة." },
      { h:"مهلة الإشعار", p:"تتوقف مدتها على الاتفاقية الجماعية أو العقد أو الأعراف. يمكن تقليصها أو إلغاؤها باتفاق مع المشغّل." },
      { h:"تأمين البطالة", p:"مبدئيًا، لا تفتح الاستقالة الحق في منحة البطالة، إلا في حالات الاستقالة المعتبرة مشروعة أو مشروع إعادة تأهيل مهني مصادق عليه. استفسر لدى France Travail." },
      { h:"ترك المنصب", p:"منذ 2023، يمكن اعتبار الأجير الذي يترك منصبه ولا يعود إلى العمل بعد إنذار من المشغّل مستقيلًا." }
    ]},
  es:{ titre:"Dimisión y abandono del puesto", chapo:"Dejar el empleo por iniciativa propia: lo que dice la ley.",
    blocs:[
      { h:"Dimitir", p:"La voluntad de dimitir debe ser clara e inequívoca. El escrito no siempre es obligatorio, pero es muy recomendable." },
      { h:"El preaviso", p:"Su duración depende del convenio colectivo, del contrato o de los usos. Puede reducirse o suprimirse de común acuerdo con el empleador." },
      { h:"El paro", p:"En principio, la dimisión no da derecho al paro, salvo en caso de dimisión considerada legítima o de proyecto de reconversión profesional validado. Infórmate en France Travail." },
      { h:"El abandono del puesto", p:"Desde 2023, el trabajador que abandona su puesto y no vuelve tras un requerimiento del empleador puede ser considerado dimisionario." }
    ]}
},
{ id:"conges-payes", cat:"temps", i:"plage", g:"g-jaune", min:2, q:"congés payés",
  fr:{ titre:"Les congés payés", chapo:"Combien de jours, comment ils s'acquièrent, et ce qui se passe pendant un arrêt maladie.",
    chiffre:{ n:"2,5", t:"jours ouvrables de congés acquis par mois de travail, soit 5 semaines par an." },
    blocs:[
      { h:"Combien de jours ?", p:"Chaque mois de travail donne droit à 2,5 jours ouvrables de congés, soit 30 jours ouvrables (5 semaines) pour une année complète. La convention collective peut prévoir plus." },
      { h:"Pendant un arrêt maladie", l:["Maladie ou accident non professionnel : 2 jours ouvrables acquis par mois d'arrêt, dans la limite de 24 jours par an.","Accident du travail ou maladie professionnelle : 2,5 jours ouvrables par mois."] },
      { h:"Les dates", p:"L'employeur fixe l'ordre des départs, après avis du CSE s'il existe, et informe le salarié de ses dates au moins un mois avant." },
      { h:"Le congé principal", p:"Le salarié doit pouvoir prendre au moins 12 jours ouvrables d'affilée entre le 1er mai et le 31 octobre, sauf accord différent." }
    ]},
  en:{ titre:"Paid leave", chapo:"How many days, how they are earned, and what happens during sick leave.",
    chiffre:{ n:"2.5", t:"working days of leave earned per month worked, i.e. 5 weeks a year." },
    blocs:[
      { h:"How many days?", p:"Each month worked gives 2.5 working days of leave, i.e. 30 working days (5 weeks) for a full year. The collective agreement may provide more." },
      { h:"During sick leave", l:["Non-work-related illness or accident: 2 working days earned per month of absence, up to 24 days a year.","Work accident or occupational disease: 2.5 working days per month."] },
      { h:"The dates", p:"The employer sets the order of departures, after consulting the CSE if there is one, and informs the employee of their dates at least one month in advance." },
      { h:"The main leave period", p:"The employee must be able to take at least 12 consecutive working days between 1 May and 31 October, unless otherwise agreed." }
    ]},
  ar:{ titre:"الإجازة المدفوعة الأجر", chapo:"كم يومًا، كيف تُكتسب، وما الذي يحدث أثناء الإجازة المرضية.",
    chiffre:{ n:"2.5", t:"يوم عمل من الإجازة يُكتسب عن كل شهر عمل، أي 5 أسابيع في السنة." },
    blocs:[
      { h:"كم يومًا؟", p:"كل شهر عمل يمنح 2.5 يوم عمل من الإجازة، أي 30 يوم عمل (5 أسابيع) عن سنة كاملة. قد تنص الاتفاقية الجماعية على أكثر من ذلك." },
      { h:"أثناء الإجازة المرضية", l:["مرض أو حادث غير مهني: يومان من أيام العمل عن كل شهر توقف، في حدود 24 يومًا في السنة.","حادث شغل أو مرض مهني: 2.5 يوم عمل عن كل شهر."] },
      { h:"التواريخ", p:"يحدد المشغّل ترتيب الإجازات بعد استشارة لجنة CSE إن وُجدت، ويُعلم الأجير بتواريخه قبل شهر على الأقل." },
      { h:"الإجازة الرئيسية", p:"يجب أن يتمكن الأجير من أخذ 12 يوم عمل متتاليًا على الأقل بين 1 مايو و31 أكتوبر، ما لم يُتفق على غير ذلك." }
    ]},
  es:{ titre:"Las vacaciones pagadas", chapo:"Cuántos días, cómo se generan y qué pasa durante una baja por enfermedad.",
    chiffre:{ n:"2,5", t:"días hábiles de vacaciones por mes trabajado, es decir 5 semanas al año." },
    blocs:[
      { h:"¿Cuántos días?", p:"Cada mes trabajado da derecho a 2,5 días hábiles de vacaciones, es decir 30 días hábiles (5 semanas) por un año completo. El convenio colectivo puede prever más." },
      { h:"Durante una baja", l:["Enfermedad o accidente no laboral: 2 días hábiles por mes de baja, con un límite de 24 días al año.","Accidente de trabajo o enfermedad profesional: 2,5 días hábiles por mes."] },
      { h:"Las fechas", p:"El empleador fija el orden de las salidas, tras consultar al CSE si existe, e informa al trabajador de sus fechas al menos un mes antes." },
      { h:"Las vacaciones principales", p:"El trabajador debe poder tomar al menos 12 días hábiles seguidos entre el 1 de mayo y el 31 de octubre, salvo acuerdo distinto." }
    ]}
},
{ id:"heures-sup", cat:"temps", i:"horloge", g:"g-bleu", min:2, q:"heures supplémentaires",
  fr:{ titre:"Les heures supplémentaires", chapo:"Au-delà de 35 heures par semaine, les heures travaillées sont majorées.",
    chiffre:{ n:"+25 %", t:"de majoration pour les 8 premières heures supplémentaires de la semaine, en l'absence d'accord différent." },
    blocs:[
      { h:"Définition", p:"Ce sont les heures travaillées au-delà de la durée légale de 35 heures par semaine (ou de la durée équivalente), à la demande ou avec l'accord de l'employeur." },
      { h:"La majoration", l:["25 % de la 36e à la 43e heure.","50 % à partir de la 44e heure.","Un accord d'entreprise ou de branche peut fixer un autre taux, qui ne peut pas être inférieur à 10 %."] },
      { h:"Les durées maximales", l:["10 heures de travail par jour en principe.","48 heures sur une même semaine.","44 heures en moyenne sur 12 semaines consécutives."] }
    ]},
  en:{ titre:"Overtime", chapo:"Beyond 35 hours a week, hours worked are paid at a higher rate.",
    chiffre:{ n:"+25%", t:"extra pay for the first 8 overtime hours of the week, unless another agreement applies." },
    blocs:[
      { h:"Definition", p:"Hours worked beyond the legal 35-hour week (or equivalent), at the employer's request or with their agreement." },
      { h:"The extra pay", l:["25% from the 36th to the 43rd hour.","50% from the 44th hour.","A company or sector agreement may set another rate, which cannot be lower than 10%."] },
      { h:"Maximum working hours", l:["10 hours of work per day as a rule.","48 hours in a single week.","44 hours on average over 12 consecutive weeks."] }
    ]},
  ar:{ titre:"الساعات الإضافية", chapo:"ما يتجاوز 35 ساعة في الأسبوع يُؤجَّر بزيادة.",
    chiffre:{ n:"+25%", t:"زيادة على الساعات الإضافية الثماني الأولى من الأسبوع، ما لم يوجد اتفاق مخالف." },
    blocs:[
      { h:"التعريف", p:"هي الساعات المنجزة بعد المدة القانونية البالغة 35 ساعة في الأسبوع (أو المدة المعادلة)، بطلب من المشغّل أو بموافقته." },
      { h:"الزيادة", l:["25% من الساعة 36 إلى الساعة 43.","50% ابتداءً من الساعة 44.","يمكن لاتفاق مؤسسة أو قطاع تحديد نسبة أخرى، لا تقل عن 10%."] },
      { h:"الحدود القصوى", l:["10 ساعات عمل في اليوم مبدئيًا.","48 ساعة في الأسبوع الواحد.","44 ساعة في المتوسط على مدى 12 أسبوعًا متتاليًا."] }
    ]},
  es:{ titre:"Las horas extra", chapo:"Más allá de 35 horas semanales, las horas trabajadas se pagan con recargo.",
    chiffre:{ n:"+25 %", t:"de recargo para las 8 primeras horas extra de la semana, salvo acuerdo distinto." },
    blocs:[
      { h:"Definición", p:"Son las horas trabajadas por encima de la duración legal de 35 horas semanales (o la duración equivalente), a petición o con el acuerdo del empleador." },
      { h:"El recargo", l:["25 % de la hora 36 a la 43.","50 % a partir de la hora 44.","Un acuerdo de empresa o de sector puede fijar otro porcentaje, que no puede ser inferior al 10 %."] },
      { h:"Las duraciones máximas", l:["10 horas de trabajo al día, en principio.","48 horas en una misma semana.","44 horas de media en 12 semanas consecutivas."] }
    ]}
},
{ id:"arret-maladie", cat:"sante", i:"coeur", g:"g-vert", min:2, q:"arrêt maladie salarié",
  fr:{ titre:"L'arrêt maladie", chapo:"Les démarches à connaître quand on est en arrêt de travail.",
    chiffre:{ n:"48 h", t:"pour transmettre l'arrêt de travail à la CPAM et à l'employeur." },
    blocs:[
      { h:"Les démarches", l:["Prévenir l'employeur de l'absence.","Transmettre l'arrêt dans les 48 heures : à la CPAM (souvent fait en ligne par le médecin) et à l'employeur.","Respecter les heures de sortie autorisées."] },
      { h:"L'indemnisation", p:"La Sécurité sociale verse des indemnités journalières, après un délai de carence. Selon l'ancienneté et la convention collective, l'employeur peut compléter le salaire." },
      { h:"Les congés payés", p:"Pendant un arrêt pour maladie non professionnelle, le salarié continue d'acquérir des congés payés (voir la fiche « Les congés payés »)." },
      { h:"Le retour", p:"Après un arrêt d'au moins 60 jours pour maladie non professionnelle, ou de 30 jours pour accident du travail, une visite de reprise avec le médecin du travail est obligatoire." }
    ]},
  en:{ titre:"Sick leave", chapo:"The steps to know when you are on sick leave.",
    chiffre:{ n:"48 h", t:"to send your sick note to the CPAM and to your employer." },
    blocs:[
      { h:"The steps", l:["Inform your employer of your absence.","Send the sick note within 48 hours: to the CPAM (often done online by the doctor) and to your employer.","Respect the authorised hours for going out."] },
      { h:"Payment", p:"Social security pays daily allowances after a waiting period. Depending on length of service and the collective agreement, the employer may top up your salary." },
      { h:"Paid leave", p:"During sick leave for a non-work-related illness, the employee keeps earning paid leave (see the “Paid leave” guide)." },
      { h:"Returning to work", p:"After at least 60 days off for a non-work-related illness, or 30 days for a work accident, a return-to-work visit with the occupational doctor is mandatory." }
    ]},
  ar:{ titre:"الإجازة المرضية", chapo:"الإجراءات التي يجب معرفتها أثناء التوقف عن العمل.",
    chiffre:{ n:"48 س", t:"لإرسال شهادة التوقف عن العمل إلى CPAM وإلى المشغّل." },
    blocs:[
      { h:"الإجراءات", l:["إخبار المشغّل بالغياب.","إرسال الشهادة خلال 48 ساعة: إلى CPAM (غالبًا ما يقوم بها الطبيب إلكترونيًا) وإلى المشغّل.","احترام ساعات الخروج المسموح بها."] },
      { h:"التعويض", p:"يدفع الضمان الاجتماعي تعويضات يومية بعد فترة انتظار. حسب الأقدمية والاتفاقية الجماعية، يمكن للمشغّل إكمال الأجر." },
      { h:"الإجازة المدفوعة", p:"أثناء التوقف بسبب مرض غير مهني، يواصل الأجير اكتساب أيام الإجازة المدفوعة (انظر بطاقة «الإجازة المدفوعة الأجر»)." },
      { h:"العودة إلى العمل", p:"بعد توقف لمدة 60 يومًا على الأقل بسبب مرض غير مهني، أو 30 يومًا بسبب حادث شغل، تكون زيارة الاستئناف لدى طبيب الشغل إلزامية." }
    ]},
  es:{ titre:"La baja por enfermedad", chapo:"Los trámites que hay que conocer durante una baja.",
    chiffre:{ n:"48 h", t:"para enviar la baja a la CPAM y al empleador." },
    blocs:[
      { h:"Los trámites", l:["Avisar al empleador de la ausencia.","Enviar la baja en 48 horas: a la CPAM (a menudo lo hace el médico en línea) y al empleador.","Respetar los horarios de salida autorizados."] },
      { h:"La indemnización", p:"La Seguridad social paga prestaciones diarias tras un periodo de carencia. Según la antigüedad y el convenio colectivo, el empleador puede completar el salario." },
      { h:"Las vacaciones", p:"Durante una baja por enfermedad no laboral, el trabajador sigue generando vacaciones pagadas (ver la ficha «Las vacaciones pagadas»)." },
      { h:"La vuelta", p:"Tras una baja de al menos 60 días por enfermedad no laboral, o de 30 días por accidente de trabajo, es obligatoria una visita de reincorporación con el médico del trabajo." }
    ]}
},
{ id:"harcelement", cat:"vie", i:"bouclier", g:"g-violet", min:3, q:"harcèlement moral",
  fr:{ titre:"Le harcèlement moral", chapo:"Ce que dit la loi, et vers qui se tourner.",
    blocs:[
      { h:"La définition", p:"Le harcèlement moral, ce sont des agissements répétés qui dégradent les conditions de travail et peuvent porter atteinte aux droits, à la dignité, à la santé ou à l'avenir professionnel du salarié." },
      { h:"L'obligation de l'employeur", p:"L'employeur doit prendre les mesures nécessaires pour prévenir le harcèlement et protéger la santé de ses salariés." },
      { h:"Les interlocuteurs possibles", l:["L'employeur ou les ressources humaines.","Les élus du CSE et le référent harcèlement.","Le médecin du travail.","L'inspection du travail.","Votre syndicat CFTC."] },
      { h:"La protection", p:"Aucun salarié ne peut être sanctionné, licencié ou discriminé pour avoir subi ou refusé de subir un harcèlement moral, ou pour en avoir témoigné." }
    ]},
  en:{ titre:"Workplace bullying (moral harassment)", chapo:"What the law says, and who to turn to.",
    blocs:[
      { h:"Definition", p:"Moral harassment means repeated actions that degrade working conditions and may harm the employee's rights, dignity, health or professional future." },
      { h:"The employer's duty", p:"The employer must take the necessary measures to prevent harassment and protect employees' health." },
      { h:"Who you can turn to", l:["Your employer or human resources.","CSE representatives and the harassment officer.","The occupational doctor.","The labour inspectorate.","Your CFTC union."] },
      { h:"Protection", p:"No employee may be sanctioned, dismissed or discriminated against for having suffered or refused moral harassment, or for having testified about it." }
    ]},
  ar:{ titre:"التحرش المعنوي", chapo:"ما ينص عليه القانون، وإلى من تلجأ.",
    blocs:[
      { h:"التعريف", p:"التحرش المعنوي هو تصرفات متكررة تُدهور ظروف العمل وقد تمسّ بحقوق الأجير أو كرامته أو صحته أو مستقبله المهني." },
      { h:"التزام المشغّل", p:"يجب على المشغّل اتخاذ التدابير اللازمة للوقاية من التحرش وحماية صحة أجرائه." },
      { h:"الجهات التي يمكن اللجوء إليها", l:["المشغّل أو الموارد البشرية.","منتخبو لجنة CSE والمرجع المكلّف بالتحرش.","طبيب الشغل.","مفتشية الشغل.","نقابتك CFTC."] },
      { h:"الحماية", p:"لا يجوز معاقبة أي أجير أو فصله أو التمييز ضده لأنه تعرّض للتحرش المعنوي أو رفضه أو شهد بشأنه." }
    ]},
  es:{ titre:"El acoso moral", chapo:"Lo que dice la ley y a quién dirigirse.",
    blocs:[
      { h:"La definición", p:"El acoso moral son actuaciones repetidas que degradan las condiciones de trabajo y pueden afectar a los derechos, la dignidad, la salud o el futuro profesional del trabajador." },
      { h:"La obligación del empleador", p:"El empleador debe tomar las medidas necesarias para prevenir el acoso y proteger la salud de sus trabajadores." },
      { h:"A quién dirigirse", l:["Al empleador o a recursos humanos.","A los representantes del CSE y al referente de acoso.","Al médico del trabajo.","A la inspección de trabajo.","A tu sindicato CFTC."] },
      { h:"La protección", p:"Ningún trabajador puede ser sancionado, despedido o discriminado por haber sufrido o rechazado un acoso moral, ni por haber testificado sobre ello." }
    ]}
},
{ id:"periode-essai", cat:"contrat", i:"sablier", g:"g-ciel", min:2, q:"période d'essai",
  fr:{ titre:"La période d'essai", chapo:"Durée, renouvellement et rupture pour un CDI.",
    blocs:[
      { h:"Elle doit être écrite", p:"La période d'essai n'existe que si elle est prévue dans le contrat de travail ou la lettre d'engagement." },
      { h:"Durées maximales en CDI", l:["2 mois pour les ouvriers et employés.","3 mois pour les agents de maîtrise et techniciens.","4 mois pour les cadres."] },
      { h:"Le renouvellement", p:"Il n'est possible qu'une fois, s'il est prévu par un accord de branche étendu et par le contrat, et avec l'accord du salarié." },
      { h:"La rupture", p:"Pendant la période d'essai, chacun peut mettre fin au contrat en respectant un délai de prévenance, qui dépend du temps de présence dans l'entreprise." }
    ]},
  en:{ titre:"The probation period", chapo:"Length, renewal and termination for a permanent contract (CDI).",
    blocs:[
      { h:"It must be in writing", p:"A probation period only exists if it is stated in the employment contract or offer letter." },
      { h:"Maximum length for a CDI", l:["2 months for workers and employees.","3 months for supervisors and technicians.","4 months for managers (cadres)."] },
      { h:"Renewal", p:"It can only be renewed once, if provided for by an extended sector agreement and by the contract, and with the employee's agreement." },
      { h:"Ending it", p:"During the probation period, either party can end the contract with a period of notice that depends on how long the employee has been in the company." }
    ]},
  ar:{ titre:"فترة التجربة", chapo:"المدة والتجديد والإنهاء في عقد العمل غير محدد المدة.",
    blocs:[
      { h:"يجب أن تكون مكتوبة", p:"لا توجد فترة تجربة إلا إذا نصّ عليها عقد العمل أو رسالة التوظيف." },
      { h:"المدد القصوى في العقد غير محدد المدة", l:["شهران للعمال والمستخدمين.","3 أشهر لأعوان التأطير والتقنيين.","4 أشهر للأطر."] },
      { h:"التجديد", p:"لا يمكن تجديدها إلا مرة واحدة، إذا نصّ على ذلك اتفاق قطاعي موسّع والعقد، وبموافقة الأجير." },
      { h:"الإنهاء", p:"خلال فترة التجربة، يمكن لكل طرف إنهاء العقد مع احترام مهلة إخطار تتوقف على مدة الحضور في المؤسسة." }
    ]},
  es:{ titre:"El periodo de prueba", chapo:"Duración, renovación y fin para un contrato indefinido (CDI).",
    blocs:[
      { h:"Debe constar por escrito", p:"El periodo de prueba solo existe si lo prevé el contrato de trabajo o la carta de contratación." },
      { h:"Duraciones máximas en CDI", l:["2 meses para obreros y empleados.","3 meses para mandos intermedios y técnicos.","4 meses para cuadros."] },
      { h:"La renovación", p:"Solo es posible una vez, si lo prevén un acuerdo sectorial ampliado y el contrato, y con el acuerdo del trabajador." },
      { h:"La ruptura", p:"Durante el periodo de prueba, cualquiera de las partes puede poner fin al contrato respetando un plazo de aviso que depende del tiempo de presencia en la empresa." }
    ]}
},
{ id:"cse", cat:"vie", i:"vote", g:"g-bleu", min:2, q:"comité social et économique",
  fr:{ titre:"Le CSE", chapo:"Le comité social et économique représente les salariés dans l'entreprise.",
    chiffre:{ n:"11", t:"salariés : à partir de cet effectif, l'entreprise doit organiser l'élection d'un CSE." },
    blocs:[
      { h:"Son rôle", l:["Présenter à l'employeur les réclamations des salariés.","Contribuer à la santé, à la sécurité et aux conditions de travail.","Dans les entreprises d'au moins 50 salariés : être consulté sur la marche de l'entreprise et gérer les activités sociales et culturelles."] },
      { h:"Les élections", p:"Les membres du CSE sont élus par les salariés. Au premier tour, les listes sont présentées par les syndicats." },
      { h:"Se former", p:"L'Union Départementale propose des formations pour les élus et les candidats : Élections professionnelles, Formation initiale…" }
    ]},
  en:{ titre:"The CSE (works council)", chapo:"The social and economic committee represents employees within the company.",
    chiffre:{ n:"11", t:"employees: from this headcount, the company must organise a CSE election." },
    blocs:[
      { h:"Its role", l:["Presenting employees' complaints to the employer.","Contributing to health, safety and working conditions.","In companies with at least 50 employees: being consulted on how the company is run and managing social and cultural activities."] },
      { h:"Elections", p:"CSE members are elected by the employees. In the first round, lists are presented by the unions." },
      { h:"Training", p:"The Departmental Union offers training for representatives and candidates: Élections professionnelles, Formation initiale…" }
    ]},
  ar:{ titre:"لجنة CSE", chapo:"تمثّل اللجنة الاجتماعية والاقتصادية الأجراء داخل المؤسسة.",
    chiffre:{ n:"11", t:"أجيرًا: ابتداءً من هذا العدد، يجب على المؤسسة تنظيم انتخاب لجنة CSE." },
    blocs:[
      { h:"دورها", l:["عرض مطالب الأجراء على المشغّل.","المساهمة في الصحة والسلامة وظروف العمل.","في المؤسسات التي تضم 50 أجيرًا على الأقل: استشارتها حول سير المؤسسة وتسيير الأنشطة الاجتماعية والثقافية."] },
      { h:"الانتخابات", p:"ينتخب الأجراء أعضاء لجنة CSE. في الدور الأول، تقدّم النقابات القوائم." },
      { h:"التكوين", p:"يقترح الاتحاد الإقليمي دورات للمنتخبين والمرشحين: Élections professionnelles، Formation initiale…" }
    ]},
  es:{ titre:"El CSE", chapo:"El comité social y económico representa a los trabajadores en la empresa.",
    chiffre:{ n:"11", t:"trabajadores: a partir de esta plantilla, la empresa debe organizar la elección de un CSE." },
    blocs:[
      { h:"Su papel", l:["Presentar al empleador las reclamaciones de los trabajadores.","Contribuir a la salud, la seguridad y las condiciones de trabajo.","En empresas de al menos 50 trabajadores: ser consultado sobre la marcha de la empresa y gestionar las actividades sociales y culturales."] },
      { h:"Las elecciones", p:"Los miembros del CSE son elegidos por los trabajadores. En la primera vuelta, las listas las presentan los sindicatos." },
      { h:"Formarse", p:"La Unión Departamental propone formaciones para representantes y candidatos: Élections professionnelles, Formation initiale…" }
    ]}
}
];

/* =====================================================================
   QUIZ : r = numéro de la bonne réponse (0, 1 ou 2)
   ===================================================================== */
window.QUIZ = [
{ r:1, fr:{ q:"Combien de jours ouvrables de congés payés acquiert-on par mois de travail ?", o:["2 jours","2,5 jours","3 jours"], e:"La loi prévoit 2,5 jours ouvrables par mois, soit 30 jours (5 semaines) par an." },
       en:{ q:"How many working days of paid leave do you earn per month worked?", o:["2 days","2.5 days","3 days"], e:"The law provides 2.5 working days per month, i.e. 30 days (5 weeks) a year." },
       ar:{ q:"كم يوم عمل من الإجازة المدفوعة يُكتسب عن كل شهر عمل؟", o:["يومان","2.5 يوم","3 أيام"], e:"ينص القانون على 2.5 يوم عمل في الشهر، أي 30 يومًا (5 أسابيع) في السنة." },
       es:{ q:"¿Cuántos días hábiles de vacaciones se generan por mes trabajado?", o:["2 días","2,5 días","3 días"], e:"La ley prevé 2,5 días hábiles por mes, es decir 30 días (5 semanas) al año." } },
{ r:0, fr:{ q:"Après la signature d'une rupture conventionnelle, de combien de temps dispose-t-on pour se rétracter ?", o:["15 jours calendaires","7 jours","1 mois"], e:"Chaque partie dispose de 15 jours calendaires pour revenir sur sa décision." },
       en:{ q:"After signing a mutual termination, how long do you have to withdraw?", o:["15 calendar days","7 days","1 month"], e:"Each party has 15 calendar days to change their mind." },
       ar:{ q:"بعد توقيع الإنهاء بالتراضي، كم من الوقت لديك للتراجع؟", o:["15 يومًا تقويميًا","7 أيام","شهر واحد"], e:"لكل طرف 15 يومًا تقويميًا للتراجع عن قراره." },
       es:{ q:"Tras firmar una ruptura convencional, ¿de cuánto tiempo se dispone para retractarse?", o:["15 días naturales","7 días","1 mes"], e:"Cada parte dispone de 15 días naturales para echarse atrás." } },
{ r:2, fr:{ q:"Quelle est la majoration minimale prévue par la loi pour les 8 premières heures supplémentaires, sans accord différent ?", o:["10 %","15 %","25 %"], e:"Sans accord différent, c'est 25 % de la 36e à la 43e heure, puis 50 %." },
       en:{ q:"What is the minimum legal extra pay for the first 8 overtime hours, without another agreement?", o:["10%","15%","25%"], e:"Without another agreement, it is 25% from the 36th to the 43rd hour, then 50%." },
       ar:{ q:"ما الزيادة الدنيا التي ينص عليها القانون للساعات الإضافية الثماني الأولى، في غياب اتفاق مخالف؟", o:["10%","15%","25%"], e:"في غياب اتفاق مخالف، تكون 25% من الساعة 36 إلى 43، ثم 50%." },
       es:{ q:"¿Cuál es el recargo mínimo legal para las 8 primeras horas extra, sin acuerdo distinto?", o:["10 %","15 %","25 %"], e:"Sin acuerdo distinto, es un 25 % de la hora 36 a la 43, y luego un 50 %." } },
{ r:0, fr:{ q:"Dans quel délai faut-il transmettre son arrêt maladie ?", o:["48 heures","1 semaine","15 jours"], e:"L'arrêt doit être transmis dans les 48 heures à la CPAM et à l'employeur." },
       en:{ q:"How quickly must you send your sick note?", o:["48 hours","1 week","15 days"], e:"The sick note must be sent within 48 hours to the CPAM and the employer." },
       ar:{ q:"في أي أجل يجب إرسال شهادة الإجازة المرضية؟", o:["48 ساعة","أسبوع واحد","15 يومًا"], e:"يجب إرسالها خلال 48 ساعة إلى CPAM وإلى المشغّل." },
       es:{ q:"¿En qué plazo hay que enviar la baja por enfermedad?", o:["48 horas","1 semana","15 días"], e:"La baja debe enviarse en 48 horas a la CPAM y al empleador." } },
{ r:1, fr:{ q:"Quelle est la durée maximale de la période d'essai d'un cadre en CDI, hors renouvellement ?", o:["2 mois","4 mois","6 mois"], e:"Pour un cadre en CDI, c'est 4 mois maximum, hors renouvellement." },
       en:{ q:"What is the maximum probation period for a manager (cadre) on a CDI, excluding renewal?", o:["2 months","4 months","6 months"], e:"For a manager on a CDI, it is 4 months maximum, excluding renewal." },
       ar:{ q:"ما المدة القصوى لفترة تجربة إطار في عقد غير محدد المدة، دون احتساب التجديد؟", o:["شهران","4 أشهر","6 أشهر"], e:"بالنسبة للإطار في عقد غير محدد المدة، المدة القصوى 4 أشهر دون التجديد." },
       es:{ q:"¿Cuál es la duración máxima del periodo de prueba de un cuadro en CDI, sin renovación?", o:["2 meses","4 meses","6 meses"], e:"Para un cuadro en CDI, son 4 meses como máximo, sin contar la renovación." } },
{ r:2, fr:{ q:"Combien de jours ouvrables minimum entre la convocation et l'entretien préalable de licenciement ?", o:["1 jour","3 jours","5 jours"], e:"L'entretien ne peut pas avoir lieu moins de 5 jours ouvrables après la présentation de la convocation." },
       en:{ q:"What is the minimum number of working days between the invitation letter and the preliminary dismissal meeting?", o:["1 day","3 days","5 days"], e:"The meeting cannot take place less than 5 working days after the invitation is delivered." },
       ar:{ q:"ما الحد الأدنى من أيام العمل بين الاستدعاء والمقابلة التمهيدية للفصل؟", o:["يوم واحد","3 أيام","5 أيام"], e:"لا يمكن أن تُعقد المقابلة قبل مرور 5 أيام عمل على تسليم الاستدعاء." },
       es:{ q:"¿Cuántos días hábiles como mínimo entre la convocatoria y la entrevista previa al despido?", o:["1 día","3 días","5 días"], e:"La entrevista no puede celebrarse antes de 5 días hábiles tras la entrega de la convocatoria." } },
{ r:1, fr:{ q:"À partir de combien de salariés une entreprise doit-elle organiser l'élection d'un CSE ?", o:["5 salariés","11 salariés","50 salariés"], e:"Le seuil est de 11 salariés. À partir de 50, le CSE a des attributions plus larges." },
       en:{ q:"From how many employees must a company organise a CSE election?", o:["5 employees","11 employees","50 employees"], e:"The threshold is 11 employees. From 50, the CSE has wider powers." },
       ar:{ q:"ابتداءً من كم أجيرًا يجب على المؤسسة تنظيم انتخاب لجنة CSE؟", o:["5 أجراء","11 أجيرًا","50 أجيرًا"], e:"العتبة هي 11 أجيرًا. ابتداءً من 50، تتسع صلاحيات اللجنة." },
       es:{ q:"¿A partir de cuántos trabajadores debe una empresa organizar la elección de un CSE?", o:["5 trabajadores","11 trabajadores","50 trabajadores"], e:"El umbral es de 11 trabajadores. A partir de 50, el CSE tiene más competencias." } },
{ r:0, fr:{ q:"Un salarié peut-il être sanctionné pour avoir témoigné d'un harcèlement moral ?", o:["Non, la loi le protège","Oui, s'il n'a pas de preuve","Oui, pendant la période d'essai"], e:"La loi interdit toute sanction contre un salarié qui a témoigné de faits de harcèlement moral." },
       en:{ q:"Can an employee be sanctioned for testifying about moral harassment?", o:["No, the law protects them","Yes, without proof","Yes, during the probation period"], e:"The law forbids any sanction against an employee who testified about moral harassment." },
       ar:{ q:"هل يمكن معاقبة أجير لأنه شهد بشأن تحرش معنوي؟", o:["لا، القانون يحميه","نعم، إذا لم يكن لديه دليل","نعم، أثناء فترة التجربة"], e:"يمنع القانون أي عقوبة ضد أجير شهد بوقائع تحرش معنوي." },
       es:{ q:"¿Puede sancionarse a un trabajador por haber testificado sobre un acoso moral?", o:["No, la ley lo protege","Sí, si no tiene pruebas","Sí, durante el periodo de prueba"], e:"La ley prohíbe cualquier sanción contra un trabajador que haya testificado sobre hechos de acoso moral." } },
{ r:2, fr:{ q:"La période d'essai d'un CDI peut-elle être renouvelée ?", o:["Jamais","Autant de fois que l'employeur veut","Une seule fois, sous conditions"], e:"Une seule fois, si un accord de branche étendu et le contrat le prévoient, avec l'accord du salarié." },
       en:{ q:"Can the probation period of a CDI be renewed?", o:["Never","As many times as the employer wants","Only once, under conditions"], e:"Only once, if an extended sector agreement and the contract provide for it, with the employee's agreement." },
       ar:{ q:"هل يمكن تجديد فترة تجربة العقد غير محدد المدة؟", o:["أبدًا","كلما أراد المشغّل","مرة واحدة فقط، بشروط"], e:"مرة واحدة فقط، إذا نصّ على ذلك اتفاق قطاعي موسّع والعقد، وبموافقة الأجير." },
       es:{ q:"¿Puede renovarse el periodo de prueba de un CDI?", o:["Nunca","Tantas veces como quiera el empleador","Una sola vez, con condiciones"], e:"Una sola vez, si lo prevén un acuerdo sectorial ampliado y el contrato, con el acuerdo del trabajador." } },
{ r:1, fr:{ q:"Combien de jours avant une formation syndicale faut-il prévenir son employeur ?", o:["8 jours","30 jours","3 mois"], e:"La demande de congé de formation syndicale doit être faite au moins 30 jours avant." },
       en:{ q:"How many days before union training must you inform your employer?", o:["8 days","30 days","3 months"], e:"The union training leave request must be made at least 30 days before." },
       ar:{ q:"كم يومًا قبل دورة التكوين النقابي يجب إخبار المشغّل؟", o:["8 أيام","30 يومًا","3 أشهر"], e:"يجب تقديم طلب إجازة التكوين النقابي قبل 30 يومًا على الأقل." },
       es:{ q:"¿Con cuántos días de antelación hay que avisar al empleador antes de una formación sindical?", o:["8 días","30 días","3 meses"], e:"La solicitud de permiso de formación sindical debe hacerse al menos 30 días antes." } }
];
