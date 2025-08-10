import React, { useEffect, useState } from 'react';

export default function App() {
  const BRAND = {
    name: "WG Agency",
    logoUrl: "https://placehold.co/160x48/0a0a0a/ffffff?text=WG+Agency",
    primary: "#1e90ff",
    contactEmail: "wg.agencyy@gmail.com",
    applicationFormUrl: "https://tally.so/r/your-form"
  };

  const modules = [
    {
      id: "m1",
      title: "Jour 1 — Fondations du Chatting Pro",
      lessons: [
        { id: "m1l1", title: "Rôle & objectifs du chatter" },
        { id: "m1l2", title: "Psychologie de l'attention" },
        { id: "m1l3", title: "Scripts de base & erreurs" }
      ]
    },
    {
      id: "m2",
      title: "Jour 2 — Attentes clients & profils",
      lessons: [
        { id: "m2l1", title: "Cartographie des attentes" },
        { id: "m2l2", title: "Détection d'intentions" },
        { id: "m2l3", title: "Mises en situation" }
      ]
    },
    {
      id: "m3",
      title: "Jour 3 — Découverte & tension subtile",
      lessons: [
        { id: "m3l1", title: "Questions intelligentes" },
        { id: "m3l2", title: "Triangulation émotionnelle" },
        { id: "m3l3", title: "Exemples décryptés" }
      ]
    }
  ];

  const resources = [
    { label: "PDF Jour 1", href: "#" },
    { label: "PDF Jour 2", href: "#" },
    { label: "PDF Jour 3", href: "#" }
  ];

  const quiz = {
    id: "quiz-j1",
    title: "Quiz Jour 1",
    questions: [
      {
        q: "Quel est l'objectif principal d'un chatter?",
        options: [
          "Parler le plus possible",
          "Transformer les émotions en actions payantes",
          "Envoyer des médias au hasard",
          "Répondre en une phrase à tout"
        ],
        a: 1
      },
      {
        q: "La 'tension subtile' sert surtout à...",
        options: [
          "Accélérer la vente à tout prix",
          "Construire le désir et la curiosité",
          "Remplacer la découverte",
          "Éviter les objections"
        ],
        a: 1
      }
    ]
  };

  const storageKey = "wg-academy-v1";
  const saved = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem(storageKey) || '{}') : {};

  const [user, setUser] = useState(saved.user || { name: "" });
  const [completed, setCompleted] = useState(saved.completed || {});
  const [activeModule, setActiveModule] = useState(saved.activeModule || modules[0].id);
  const [videoUrl, setVideoUrl] = useState(saved.videoUrl || "https://player.vimeo.com/video/76979871?h=8272103f6e");
  const [answers, setAnswers] = useState(saved.answers || {});
  const [quizScore, setQuizScore] = useState(saved.quizScore || null);

  useEffect(() => {
    const data = { user, completed, activeModule, videoUrl, answers, quizScore };
    localStorage.setItem(storageKey, JSON.stringify(data));
  }, [user, completed, activeModule, videoUrl, answers, quizScore]);

  const allLessons = modules.flatMap(m => m.lessons);
  const totalLessons = allLessons.length;
  const doneCount = allLessons.filter(l => completed[l.id]).length;
  const progress = Math.round((doneCount / totalLessons) * 100);

  const Section = ({ id, title, subtitle, children }) => (
    <section id={id} className="max-w-6xl mx-auto px-4 py-14">
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-2" style={{color: BRAND.primary}}>{title}</h2>
      {subtitle && <p className="text-zinc-300 mb-8">{subtitle}</p>}
      <div className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6 shadow-[0_0_40px_-20px_rgba(30,144,255,0.6)]">{children}</div>
    </section>
  );

  const GradientBorderCard = ({ children }) => (
    <div className="relative rounded-2xl p-[1px]" style={{background: `linear-gradient(135deg, ${BRAND.primary}, #0ea5e9, #111827)`}}>
      <div className="rounded-2xl bg-black/80 border border-zinc-800 p-5">{children}</div>
    </div>
  );

  function toggleLesson(lessonId) {
    setCompleted(prev => ({ ...prev, [lessonId]: !prev[lessonId] }));
  }

  function startQuiz() {
    setQuizScore(null);
    setAnswers({});
    const el = document.getElementById("quiz");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function submitQuiz() {
    let score = 0;
    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.a) score++;
    });
    setQuizScore(`${score}/${quiz.questions.length}`);
  }

  function Navbar() {
    const links = [
      { href: "#programme", label: "Programme" },
      { href: "#video", label: "Vidéos" },
      { href: "#quiz", label: "Quiz" },
      { href: "#ressources", label: "Ressources" },
      { href: "#candidature", label: "Candidature" }
    ];
    return (
      <div className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-black/60 border-b border-zinc-900">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={BRAND.logoUrl} alt="logo" className="h-8" />
            <span className="font-semibold">WG Academy</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-zinc-300">
            {links.map(l => (
              <a key={l.href} href={l.href} className="hover:text-white transition">{l.label}</a>
            ))}
          </nav>
          <a href={BRAND.applicationFormUrl} target="_blank" rel="noreferrer" className="px-3 py-2 rounded-xl border border-sky-500 hover:bg-sky-500/10 transition text-sm">Postuler</a>
        </div>
      </div>
    );
  }

  function Hero() {
    return (
      <section className="relative overflow-hidden">
        <div className="absolute inset-0" style={{
          background: `radial-gradient(600px 200px at 20% -20%, ${BRAND.primary}22, transparent), radial-gradient(600px 200px at 80% 0%, #0ea5e922, transparent)`
        }} />
        <div className="max-w-6xl mx-auto px-4 pt-16 pb-12">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Portail Formation <span style={{color: BRAND.primary}}>WG Academy</span>
              </h1>
              <p className="text-zinc-300 mt-4 text-lg">
                Accès aux cours, vidéos, quiz et suivi de progression.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href="#programme" className="px-5 py-3 rounded-2xl border border-sky-500 hover:bg-sky-500/10 transition">Voir le programme</a>
                <a href="#video" className="px-5 py-3 rounded-2xl border border-zinc-700 hover:border-sky-500 transition">Regarder une leçon</a>
              </div>
            </div>
            <div className="[perspective:1200px]">
              <div className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-4 shadow-2xl transform hover:rotate-1 hover:-translate-y-1 transition will-change-transform">
                <div className="aspect-video rounded-2xl overflow-hidden border border-zinc-800">
                  <iframe className="w-full h-full" src={videoUrl} title="Intro" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen></iframe>
                </div>
              </div>
              <p className="text-zinc-400 text-xs mt-3">* Remplace la vidéo ci-dessus par tes liens privés.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  function Programme() {
    return (
      <Section id="programme" title="Programme" subtitle="Coche les leçons terminées pour suivre ta progression.">
        <div className="grid md:grid-cols-2 gap-6">
          {modules.map(m => (
            <div key={m.id} className="bg-black/60 rounded-2xl border border-zinc-800 p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-semibold">{m.title}</h3>
                <button onClick={()=>setActiveModule(m.id)} className={`text-sm px-3 py-1 rounded-lg border ${activeModule===m.id? 'border-sky-500 text-sky-400':'border-zinc-700 text-zinc-400 hover:border-sky-500 hover:text-sky-400'}`}>Sélectionner</button>
              </div>
              <ul className="space-y-2">
                {m.lessons.map(l => (
                  <li key={l.id} className="flex items-center justify-between gap-3 py-2 px-3 rounded-xl border border-zinc-800 hover:border-sky-500/60 transition">
                    <span>{l.title}</span>
                    <div className="flex items-center gap-3">
                      <button onClick={()=>toggleLesson(l.id)} className={`text-xs px-2 py-1 rounded-md border ${completed[l.id]? 'border-emerald-500 text-emerald-400':'border-zinc-700 text-zinc-400 hover:border-emerald-500 hover:text-emerald-400'}`}>
                        {completed[l.id]? 'Terminé':'Marquer fait'}
                      </button>
                      <button onClick={()=>document.getElementById('video').scrollIntoView({behavior:'smooth'})} className="text-xs px-2 py-1 rounded-md border border-zinc-700 text-zinc-400 hover:border-sky-500 hover:text-sky-400">Voir vidéo</button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-6 h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
          <div className="h-full" style={{ width: `${progress}%`, background: BRAND.primary }} />
        </div>
        <p className="text-right text-zinc-400 text-sm mt-2">{doneCount}/{totalLessons} leçons terminées</p>
      </Section>
    );
  }

  function VideoSection() {
    return (
      <Section id="video" title="Vidéos de formation" subtitle="Colle ci-dessous l'URL de ta vidéo.">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <input value={videoUrl} onChange={e=>setVideoUrl(e.target.value)} placeholder="https://player.vimeo.com/... ou https://youtu.be/..." className="bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2 w-full outline-none focus:border-sky-500" />
          <button onClick={()=>document.getElementById('player-embed').scrollIntoView({behavior:'smooth'})} className="px-4 py-2 rounded-xl border border-sky-500 hover:bg-sky-500/10 transition">Charger</button>
        </div>
        <div id="player-embed" className="mt-5 aspect-video rounded-2xl overflow-hidden border border-zinc-800">
          <iframe className="w-full h-full" src={videoUrl} title="Leçon" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen></iframe>
        </div>
      </Section>
    );
  }

  function QuizSection() {
    return (
      <Section id="quiz" title={quiz.title} subtitle="Réponds aux questions. Le score est enregistré localement.">
        <div className="space-y-5">
          {quiz.questions.map((item, i) => (
            <div key={i} className="border border-zinc-800 rounded-2xl p-4">
              <p className="font-medium mb-3">{i+1}. {item.q}</p>
              <div className="grid md:grid-cols-2 gap-2">
                {item.options.map((opt, idx) => (
                  <label key={idx} className={`flex items-center gap-2 px-3 py-2 rounded-lg border ${answers[i]===idx? 'border-sky-500 text-sky-300':'border-zinc-800 text-zinc-300 hover:border-sky-500/60'}`}>
                    <input type="radio" name={`q${i}`} className="accent-sky-500" checked={answers[i]===idx} onChange={()=>setAnswers(prev=>({...prev,[i]:idx}))} />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
          <div className="flex items-center gap-3">
            <button onClick={submitQuiz} className="px-4 py-2 rounded-xl border border-sky-500 hover:bg-sky-500/10 transition">Valider</button>
            <button onClick={startQuiz} className="px-4 py-2 rounded-xl border border-zinc-700 hover:border-rose-500 transition">Réinitialiser</button>
            {quizScore && <span className="text-zinc-300">Score: <b style={{color: BRAND.primary}}>{quizScore}</b></span>}
          </div>
        </div>
      </Section>
    );
  }

  function Resources() {
    return (
      <Section id="ressources" title="Ressources" subtitle="Docs, PDF, modèles de scripts.">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {resources.map((r, i) => (
            <a key={i} href={r.href} className="group rounded-2xl border border-zinc-800 p-4 hover:border-sky-500/60 transition">
              <div className="flex items-center justify-between">
                <span>{r.label}</span>
                <span className="text-zinc-400 group-hover:text-sky-400">↗</span>
              </div>
              <p className="text-zinc-400 text-sm mt-2">Clique pour télécharger</p>
            </a>
          ))}
        </div>
      </Section>
    );
  }

  function Application() {
    return (
      <Section id="candidature" title="Candidature" subtitle="Les candidatures sont envoyées vers ton email et/ou ton formulaire.">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <p className="text-zinc-300">Utilise ton propre formulaire (Tally/Typeform/Google Forms). Le bouton ci‑dessous ouvre le formulaire dans un nouvel onglet.</p>
            <a href={BRAND.applicationFormUrl} target="_blank" rel="noreferrer" className="inline-block px-5 py-3 rounded-2xl border border-sky-500 hover:bg-sky-500/10 transition">Ouvrir le formulaire</a>
            <p className="text-zinc-400 text-sm">Besoin d'aide? Écris‑nous: <a className="underline" href={`mailto:${BRAND.contactEmail}`}>{BRAND.contactEmail}</a></p>
          </div>
          <form onSubmit={(e)=>{
              e.preventDefault();
              const data=new FormData(e.currentTarget);
              const body=[...data.entries()].map(([k,v])=>`${k}: ${v}`).join('%0D%0A');
              window.location.href=`mailto:${BRAND.contactEmail}?subject=Candidature%20WG%20Academy&body=${body}`;
            }} className="bg-black/60 rounded-2xl border border-zinc-800 p-5">
            <div className="grid gap-3">
              <label className="text-sm text-zinc-400">Prénom<input name="prenom" required className="mt-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 w-full outline-none focus:border-sky-500"/></label>
              <label className="text-sm text-zinc-400">Email<input name="email" type="email" required className="mt-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 w-full outline-none focus:border-sky-500"/></label>
              <label className="text-sm text-zinc-400">Expérience<textarea name="experience" rows={3} className="mt-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 w-full outline-none focus:border-sky-500"/></label>
              <label className="text-sm text-zinc-400">Disponibilités<input name="dispos" className="mt-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 w-full outline-none focus:border-sky-500"/></label>
              <button type="submit" className="mt-2 px-4 py-2 rounded-xl border border-sky-500 hover:bg-sky-500/10 transition">Envoyer par email</button>
              <p className="text-xs text-zinc-500">* Le formulaire envoie un mail à {BRAND.contactEmail}. On pourra remplacer par une base de données/CRM ensuite.</p>
            </div>
          </form>
        </div>
      </Section>
    );
  }

  function Footer() {
    return (
      <footer className="border-t border-zinc-900">
        <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-zinc-400 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <img src={BRAND.logoUrl} className="h-6" />
            <span>{BRAND.name} © {new Date().getFullYear()}</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#programme" className="hover:text-white">Programme</a>
            <a href="#quiz" className="hover:text-white">Quiz</a>
            <a href={`mailto:${BRAND.contactEmail}`} className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar/>
      <Hero/>
      <main>
        <section className="max-w-6xl mx-auto px-4 -mt-10">
          <GradientBorderCard>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <img src={BRAND.logoUrl} alt="logo" className="h-10 object-contain" />
              <div className="flex-1">
                <p className="text-zinc-300">Accède au portail de formation {BRAND.name}. (Authentification complète possible plus tard.)</p>
              </div>
            </div>
          </GradientBorderCard>
        </section>
        <Programme/>
        <VideoSection/>
        <QuizSection/>
        <Resources/>
        <Application/>
      </main>
      <Footer/>
    </div>
  );
}
