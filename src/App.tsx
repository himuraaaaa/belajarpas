import { useState } from 'react'
import heroImg from './assets/hero.png'
import { questions, tips, type LearningStyle } from './data/questions'
import './App.css'

type Result = { name: string; learningStyle: LearningStyle; scores: Record<LearningStyle, number>; tips: string[] }

const styleLabels: Record<LearningStyle, string> = { visual: 'Visual', auditori: 'Auditori', kinestetik: 'Kinestetik' }

function App() {
  const [stage, setStage] = useState<'landing' | 'intro' | 'quiz' | 'result'>('landing')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [result, setResult] = useState<Result | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const submit = () => {
    setSubmitting(true)
    const scores: Record<LearningStyle, number> = { visual: 0, auditori: 0, kinestetik: 0 }
    for (const question of questions) {
      const optionIndex = answers[question.id]
      const selected = question.options[optionIndex]
      if (selected) scores[selected.style] += question.weight * Math.max(selected.score, 0)
    }
    const styles: LearningStyle[] = ['visual', 'auditori', 'kinestetik']
    const learningStyle = styles.reduce((highest, style) => scores[style] > scores[highest] ? style : highest)
    setResult({ name, learningStyle, scores, tips: tips[learningStyle] })
    setStage('result')
    setSubmitting(false)
  }

  const choose = (optionIndex: number) => setAnswers((current) => ({ ...current, [questions[index].id]: optionIndex }))
  const profileReady = name.trim().length > 1 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const current = questions[index]

  return (
    <main className="app-shell">
      <nav className="topbar" aria-label="Navigasi utama">
        <button className="brand" type="button" onClick={() => setStage('landing')} aria-label="BelajarPas kembali ke halaman utama"><span className="brand-mark">B</span><span>BelajarPas</span></button>
        <button className="nav-cta" onClick={() => setStage('intro')}>Mulai tes</button>
      </nav>

      {stage === 'landing' && (
        <div id="top">
          <section className="landing-hero">
            <div>
              <p className="eyebrow">TEMUKAN CARA BELAJARMU</p>
              <h1>Belajar terasa lebih mudah saat kamu tahu cara otakmu bekerja.</h1>
              <p className="landing-lede">BelajarPas membantu mengenali kecenderungan belajar Visual, Auditori, atau Kinestetik lewat tes singkat dan rekomendasi yang bisa langsung diterapkan.</p>
              <button className="primary-button" onClick={() => setStage('intro')}>Cari gaya belajarku <span aria-hidden="true">→</span></button>
              <p className="duration">Gratis · 8 pertanyaan · sekitar 3 menit</p>
            </div>
            <div className="landing-art" aria-hidden="true"><div className="art-glow" /><img src={heroImg} alt="" /></div>
          </section>

          <section className="landing-section" aria-labelledby="problem-heading">
            <p className="eyebrow">MASALAH YANG SERING TERJADI</p>
            <h2 id="problem-heading">Bukan kurang usaha. Bisa jadi caranya belum pas.</h2>
            <p>Banyak orang mengulang materi dengan cara yang sama meski hasilnya tidak optimal—misalnya hanya membaca ulang, mendengar berulang, atau memaksakan metode yang tidak sesuai kebutuhannya.</p>
          </section>

          <section className="landing-section benefits" aria-labelledby="benefit-heading">
            <div>
              <p className="eyebrow">MANAAT BELAJARPAS</p>
              <h2 id="benefit-heading">Lebih tepat memilih cara belajar.</h2>
            </div>
            <div className="benefit-list">
              <article><strong>01</strong><h3>Kenali kecenderunganmu</h3><p>Dapatkan hasil yang menunjukkan gaya belajar dominan dari jawabanmu.</p></article>
              <article><strong>02</strong><h3>Punya arah yang jelas</h3><p>Dapatkan strategi belajar yang relevan, bukan daftar metode umum tanpa konteks.</p></article>
              <article><strong>03</strong><h3>Bisa langsung dicoba</h3><p>Tips disusun agar bisa diterapkan pada sesi belajar berikutnya.</p></article>
            </div>
          </section>

          <section className="landing-section how-it-works" aria-labelledby="how-heading">
            <p className="eyebrow">CARA KERJA</p>
            <h2 id="how-heading">Tiga langkah menuju hasil.</h2>
            <ol>
              <li><span>1</span><div><strong>Isi identitas</strong><p>Masukkan nama dan email untuk memulai.</p></div></li>
              <li><span>2</span><div><strong>Jawab delapan pertanyaan</strong><p>Pilih respons yang paling dekat dengan kebiasaanmu.</p></div></li>
              <li><span>3</span><div><strong>Lihat gaya dan tips</strong><p>BelajarPas menghitung pilihanmu dan menampilkan rekomendasi.</p></div></li>
            </ol>
          </section>

          <section className="visitor-flow" aria-labelledby="flow-heading">
            <div>
              <p className="eyebrow">ALUR PENGUNJUNG</p>
              <h2 id="flow-heading">Dari landing page ke kuis.</h2>
            </div>
            <ol>
              <li><strong>Pengunjung membuka halaman</strong><span>Membaca judul, masalah, manfaat, dan cara kerja.</span></li>
              <li><strong>Menekan tombol “Cari gaya belajarku”</strong><span>Berpindah ke halaman pengisian nama dan email.</span></li>
              <li><strong>Menekan “Mulai tes”</strong><span>Memulai delapan pertanyaan setelah identitas valid.</span></li>
              <li><strong>Menyelesaikan kuis</strong><span>Menjawab pertanyaan terakhir dan melihat hasil serta tips.</span></li>
            </ol>
          </section>

          <section className="landing-cta">
            <p className="eyebrow">SIAP MENCOBA?</p>
            <h2>Temukan cara belajar yang paling cocok untukmu.</h2>
            <button className="primary-button" onClick={() => setStage('intro')}>Mulai tes sekarang <span aria-hidden="true">→</span></button>
          </section>

          <p className="mobile-note">Catatan tampilan HP: konten disusun satu kolom, teks dan kontrol tetap mudah dibaca, serta tombol utama tetap mudah dijangkau tanpa perlu memperbesar halaman.</p>
        </div>
      )}

      {stage === 'intro' && (
        <section className="intro" id="top">
          <div className="intro-copy">
            <p className="eyebrow">KENALI CARA BELAJARMU</p>
            <h1>Cara belajarmu bisa jadi kuncinya.</h1>
            <p className="lede">Temukan gaya belajar yang paling sesuai melalui delapan pertanyaan singkat, lalu dapatkan rekomendasi belajar yang bisa langsung kamu coba.</p>
            <div className="profile-fields">
              <label>Nama<input value={name} onChange={(event) => setName(event.target.value)} placeholder="Nama lengkap" /></label>
              <label>Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nama@email.com" /></label>
            </div>
            <button className="primary-button" disabled={!profileReady} onClick={() => setStage('quiz')}>
              Mulai tes<span aria-hidden="true">→</span>
            </button>
            <p className="duration">8 pertanyaan · sekitar 3 menit</p>
          </div>
          <div className="intro-art" aria-hidden="true"><div className="art-glow" /><img src={heroImg} alt="" /></div>
        </section>
      )}

      {stage === 'quiz' && current && (
        <section className="quiz">
          <div className="quiz-meta"><span>Pertanyaan {index + 1} dari {questions.length}</span><span>{Math.round(((index + 1) / questions.length) * 100)}%</span></div>
          <div className="progress"><span style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div>
          <h1>{current.text}</h1>
          <div className="options" role="radiogroup" aria-label="Pilihan jawaban">
            {current.options.map((option, optionIndex) => (
              <button key={option.text} className={answers[current.id] === optionIndex ? 'option selected' : 'option'} role="radio" aria-checked={answers[current.id] === optionIndex} onClick={() => choose(optionIndex)}>
                <span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span><span>{option.text}</span>
              </button>
            ))}
          </div>
          <div className="quiz-actions">
            <button className="text-button" disabled={index === 0} onClick={() => setIndex((value) => value - 1)}>← Sebelumnya</button>
            {index < questions.length - 1
              ? <button className="primary-button" disabled={answers[current.id] === undefined} onClick={() => setIndex((value) => value + 1)}>Lanjut →</button>
              : <button className="primary-button" disabled={answers[current.id] === undefined || submitting} onClick={submit}>{submitting ? 'Memproses...' : 'Lihat hasil'}</button>}
          </div>
        </section>
      )}

      {stage === 'result' && result && (
        <section className="result">
          <p className="eyebrow">HASIL UNTUK {result.name.toUpperCase()}</p>
          <h1>Gaya belajarmu adalah <span>{styleLabels[result.learningStyle]}</span>.</h1>
          <div className="score-grid">
            {(Object.keys(result.scores) as LearningStyle[]).map((style) => (
              <div className="score" key={style}><div><span>{styleLabels[style]}</span><strong>{result.scores[style]}</strong></div><div className="score-track"><span style={{ width: `${Math.min(100, result.scores[style])}%` }} /></div></div>
            ))}
          </div>
          <div className="tips"><h2>Mulai dari sini</h2>{result.tips.map((tip) => <p key={tip}>{tip}</p>)}</div>
          <button className="primary-button" onClick={() => window.location.reload()}>Ulangi tes</button>
        </section>
      )}
    </main>
  )
}

export default App
