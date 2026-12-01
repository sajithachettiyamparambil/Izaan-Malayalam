
import { useEffect, useState } from 'react'
import './App.css'
import ExtraLearning from './ExtraLearning'

type Question = {
  question: string
  options: string[]
  answer: string
}

type Story = {
  title: string
  text: string[]
  meaning: string
  questions: Question[]
}

const letters = [
  { group: 'സ്വരാക്ഷരങ്ങൾ · Vowels', items: ['അ', 'ആ', 'ഇ', 'ഈ', 'ഉ', 'ഊ', 'ഋ', 'എ', 'ഏ', 'ഐ', 'ഒ', 'ഓ', 'ഔ', 'അം', 'അഃ'] },
  { group: 'വ്യഞ്ജനാക്ഷരങ്ങൾ · Consonants', items: ['ക', 'ഖ', 'ഗ', 'ഘ', 'ങ', 'ച', 'ഛ', 'ജ', 'ഝ', 'ഞ', 'ട', 'ഠ', 'ഡ', 'ഢ', 'ണ', 'ത', 'ഥ', 'ദ', 'ധ', 'ന', 'പ', 'ഫ', 'ബ', 'ഭ', 'മ', 'യ', 'ര', 'ല', 'വ', 'ശ', 'ഷ', 'സ', 'ഹ', 'ള', 'ഴ', 'റ'] },
]

const words = [
  { word: 'അമ്മ', meaning: 'Mother', example: 'എന്റെ അമ്മ നല്ലവളാണ്.', emoji: '👩' },
  { word: 'അച്ഛൻ', meaning: 'Father', example: 'അച്ഛൻ ജോലി ചെയ്യുന്നു.', emoji: '👨' },
  { word: 'പൂവ്', meaning: 'Flower', example: 'പൂവ് മനോഹരമാണ്.', emoji: '🌸' },
  { word: 'പൂച്ച', meaning: 'Cat', example: 'പൂച്ച പാൽ കുടിക്കുന്നു.', emoji: '🐱' },
  { word: 'മരം', meaning: 'Tree', example: 'മരത്തിൽ പക്ഷിയുണ്ട്.', emoji: '🌳' },
  { word: 'വീട്', meaning: 'House', example: 'എന്റെ വീട് വലുതാണ്.', emoji: '🏡' },
  { word: 'പുസ്തകം', meaning: 'Book', example: 'ഞാൻ പുസ്തകം വായിക്കുന്നു.', emoji: '📚' },
  { word: 'വെള്ളം', meaning: 'Water', example: 'വെള്ളം കുടിക്കണം.', emoji: '💧' },
  { word: 'സൂര്യൻ', meaning: 'Sun', example: 'സൂര്യൻ ഉദിക്കുന്നു.', emoji: '☀️' },
  { word: 'പക്ഷി', meaning: 'Bird', example: 'പക്ഷി പറക്കുന്നു.', emoji: '🐦' },
  { word: 'മീൻ', meaning: 'Fish', example: 'മീൻ വെള്ളത്തിൽ നീന്തുന്നു.', emoji: '🐟' },
  { word: 'പാൽ', meaning: 'Milk', example: 'കുട്ടി പാൽ കുടിക്കുന്നു.', emoji: '🥛' },
]

const stories: Story[] = [
  {
    title: 'കാക്കയും ദാഹവും',
    text: [
      'ഒരു കാക്കയ്ക്ക് ദാഹിച്ചു.',
      'അത് വെള്ളത്തിനായി എല്ലായിടത്തും തിരഞ്ഞു.',
      'അവസാനം ഒരു കുടത്തിൽ കുറച്ച് വെള്ളം കണ്ടു.',
      'കാക്ക ചെറിയ കല്ലുകൾ കുടത്തിൽ ഇട്ടു.',
      'വെള്ളം മുകളിലേക്ക് ഉയർന്നു. കാക്ക വെള്ളം കുടിച്ചു.',
      'കാക്ക സന്തോഷത്തോടെ പറന്നുപോയി.',
    ],
    meaning: 'A thirsty crow found a pot with a little water. It dropped small stones into the pot. The water rose, and the crow drank it. The crow flew away happily.',
    questions: [
      { question: 'ആർക്കാണ് ദാഹിച്ചത്?', options: ['കാക്കയ്ക്ക്', 'പൂച്ചയ്ക്ക്', 'നായയ്ക്ക്'], answer: 'കാക്കയ്ക്ക്' },
      { question: 'കാക്ക എന്താണ് കുടത്തിൽ ഇട്ടത്?', options: ['പൂക്കൾ', 'കല്ലുകൾ', 'ഇലകൾ'], answer: 'കല്ലുകൾ' },
      { question: 'കാക്ക എന്താണ് കുടിച്ചത്?', options: ['പാൽ', 'വെള്ളം', 'ജ്യൂസ്'], answer: 'വെള്ളം' },
    ],
  },
  {
    title: 'കൂട്ടുകാരായ മുയലുകൾ',
    text: [
      'ഒരു കാട്ടിൽ രണ്ട് മുയലുകൾ താമസിച്ചിരുന്നു.',
      'അവർ നല്ല കൂട്ടുകാരായിരുന്നു.',
      'ഒരു ദിവസം ഒരു മുയലിന് വഴിതെറ്റി.',
      'മറ്റേ മുയൽ അതിനെ സഹായിച്ചു.',
      'രണ്ടുപേരും സന്തോഷത്തോടെ വീട്ടിലെത്തി.',
    ],
    meaning: 'Two rabbits lived in a forest. They were good friends. One day, one rabbit lost its way. The other rabbit helped it. Both returned home happily.',
    questions: [
      { question: 'എത്ര മുയലുകളാണ് ഉണ്ടായിരുന്നത്?', options: ['ഒന്ന്', 'രണ്ട്', 'മൂന്ന്'], answer: 'രണ്ട്' },
      { question: 'മുയലുകൾ എവിടെയാണ് താമസിച്ചത്?', options: ['കാട്ടിൽ', 'കടലിൽ', 'വീട്ടിൽ മാത്രം'], answer: 'കാട്ടിൽ' },
      { question: 'ഒരു മുയലിനെ ആരാണ് സഹായിച്ചത്?', options: ['പക്ഷി', 'മറ്റേ മുയൽ', 'ആന'], answer: 'മറ്റേ മുയൽ' },
    ],
  },
  {
    title: 'മിടുക്കിയായ ഉറുമ്പ്',
    text: [
      'ഒരു ചെറിയ ഉറുമ്പ് ഭക്ഷണം ശേഖരിച്ചു.',
      'അത് ഭക്ഷണം തന്റെ കൂട്ടിലേക്ക് കൊണ്ടുപോയി.',
      'മഴക്കാലത്ത് ഉറുമ്പിന് ഭക്ഷണം ലഭിച്ചു.',
      'മുൻകൂട്ടി തയ്യാറായതിൽ ഉറുമ്പ് സന്തോഷിച്ചു.',
    ],
    meaning: 'A little ant collected food and carried it to its home. During the rainy season, it had food to eat. The ant was happy that it had prepared in advance.',
    questions: [
      { question: 'ആരാണ് ഭക്ഷണം ശേഖരിച്ചത്?', options: ['ഉറുമ്പ്', 'പൂച്ച', 'കാക്ക'], answer: 'ഉറുമ്പ്' },
      { question: 'ഉറുമ്പ് ഭക്ഷണം എവിടെയാണ് കൊണ്ടുപോയത്?', options: ['കൂട്ടിലേക്ക്', 'കടലിലേക്ക്', 'മരത്തിലേക്ക്'], answer: 'കൂട്ടിലേക്ക്' },
      { question: 'എപ്പോൾ ഉറുമ്പിന് ഭക്ഷണം ലഭിച്ചു?', options: ['വേനൽക്കാലത്ത്', 'മഴക്കാലത്ത്', 'രാത്രിയിൽ മാത്രം'], answer: 'മഴക്കാലത്ത്' },
    ],
  },
]

const blanks = [
  { sentence: 'അമ്മ ___ ഉണ്ടാക്കുന്നു.', options: ['ഭക്ഷണം', 'മരം', 'പക്ഷി'], answer: 'ഭക്ഷണം' },
  { sentence: 'പക്ഷി ആകാശത്ത് ___.', options: ['നീന്തുന്നു', 'പറക്കുന്നു', 'ഓടുന്നു'], answer: 'പറക്കുന്നു' },
  { sentence: 'മീൻ ___ ജീവിക്കുന്നു.', options: ['വെള്ളത്തിൽ', 'മരത്തിൽ', 'ആകാശത്ത്'], answer: 'വെള്ളത്തിൽ' },
  { sentence: 'സൂര്യൻ ___ ഉദിക്കുന്നു.', options: ['രാത്രിയിൽ', 'രാവിലെ', 'അർദ്ധരാത്രിയിൽ'], answer: 'രാവിലെ' },
  { sentence: 'നാം ___ വായിക്കുന്നു.', options: ['പുസ്തകം', 'കല്ല്', 'പൂവ്'], answer: 'പുസ്തകം' },
  { sentence: 'പൂച്ച ___ കുടിക്കുന്നു.', options: ['പാൽ', 'മണ്ണ്', 'എണ്ണ'], answer: 'പാൽ' },
]

const examQuestions: Question[] = [
  { question: '“അമ്മ” എന്ന വാക്കിന്റെ അർത്ഥം എന്ത്?', options: ['Mother', 'Father', 'Sister'], answer: 'Mother' },
  { question: '“പൂവ്” എന്ന വാക്കിന്റെ അർത്ഥം എന്ത്?', options: ['Tree', 'Flower', 'Bird'], answer: 'Flower' },
  { question: 'മീൻ എവിടെയാണ് ജീവിക്കുന്നത്?', options: ['മരത്തിൽ', 'വെള്ളത്തിൽ', 'ആകാശത്ത്'], answer: 'വെള്ളത്തിൽ' },
  { question: '“കാക്കയും ദാഹവും” കഥയിൽ കാക്ക എന്താണ് ഇട്ടത്?', options: ['കല്ലുകൾ', 'പൂക്കൾ', 'പഴങ്ങൾ'], answer: 'കല്ലുകൾ' },
  { question: '“പക്ഷി” എന്ന വാക്കിന്റെ അർത്ഥം എന്ത്?', options: ['Fish', 'Bird', 'Cat'], answer: 'Bird' },
  { question: 'പക്ഷി എന്താണ് ചെയ്യുന്നത്?', options: ['പറക്കുന്നു', 'നീന്തുന്നു', 'ഉഴുതുന്നു'], answer: 'പറക്കുന്നു' },
  { question: '“വീട്” എന്ന വാക്കിന്റെ അർത്ഥം എന്ത്?', options: ['School', 'House', 'Book'], answer: 'House' },
  { question: '“വെള്ളം” എന്ന വാക്കിന്റെ അർത്ഥം എന്ത്?', options: ['Water', 'Milk', 'Food'], answer: 'Water' },
  { question: 'സൂര്യൻ എപ്പോൾ ഉദിക്കുന്നു?', options: ['രാവിലെ', 'രാത്രിയിൽ', 'അർദ്ധരാത്രിയിൽ'], answer: 'രാവിലെ' },
  { question: '“പുസ്തകം” എന്ന വാക്കിന്റെ അർത്ഥം എന്ത്?', options: ['Pen', 'Book', 'Bag'], answer: 'Book' },
]

type Tab = 'Home' | 'Letters' | 'Words' | 'Stories' | 'Practice' | 'Exams' | 'More Practice'

function readSaved<T,>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) as T : fallback
  } catch {
    return fallback
  }
}

export default function App() {
  const [tab, setTab] = useState<Tab>('Home')
  const [stars, setStars] = useState(() => readSaved('izaan-stars', 0))
  const [learned, setLearned] = useState<string[]>(() => readSaved('izaan-letters', []))
  const [completedStories, setCompletedStories] = useState<string[]>(() => readSaved('izaan-stories', []))
  const [blankAnswers, setBlankAnswers] = useState<Record<number, string>>({})
  const [storyAnswers, setStoryAnswers] = useState<Record<number, string>>({})
  const [examAnswers, setExamAnswers] = useState<Record<number, string>>({})
  const [examSubmitted, setExamSubmitted] = useState(false)
  const [selectedStory, setSelectedStory] = useState(0)
  const [showMeaning, setShowMeaning] = useState(false)
  const [showLetterEnglish, setShowLetterEnglish] = useState(true)

  useEffect(() => localStorage.setItem('izaan-stars', JSON.stringify(stars)), [stars])
  useEffect(() => localStorage.setItem('izaan-letters', JSON.stringify(learned)), [learned])
  useEffect(() => localStorage.setItem('izaan-stories', JSON.stringify(completedStories)), [completedStories])

  const allLetters = letters.reduce((sum, group) => sum + group.items.length, 0)
  const correctExam = examQuestions.filter((q, i) => examAnswers[i] === q.answer).length
  const correctBlanks = blanks.filter((q, i) => blankAnswers[i] === q.answer).length
  const story = stories[selectedStory]

  function markLearned(letter: string) {
    if (!learned.includes(letter)) {
      setLearned(previous => [...previous, letter])
      setStars(previous => previous + 1)
    }
  }

  function finishStory() {
    if (!completedStories.includes(story.title)) {
      setCompletedStories(previous => [...previous, story.title])
      setStars(previous => previous + 5)
    }
  }

  function startExam() {
    setExamAnswers({})
    setExamSubmitted(false)
  }

  function NavButton({ name, emoji }: { name: Tab; emoji: string }) {
    return (
      <button className={`nav-button ${tab === name ? 'active' : ''}`} onClick={() => setTab(name)}>
        <span>{emoji}</span>{name}
      </button>
    )
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">അ</div>
          <div><h1>Izaan Malayalam</h1><p>A happy journey into Malayalam</p></div>
        </div>
        <div className="star-count">⭐ {stars} stars</div>
      </header>

      <nav className="navigation">
        <NavButton name="Home" emoji="🏡" />
        <NavButton name="Letters" emoji="🔤" />
        <NavButton name="Words" emoji="📖" />
        <NavButton name="Stories" emoji="📚" />
        <NavButton name="Practice" emoji="✏️" />
        <NavButton name="Exams" emoji="🏆" />
        <NavButton name="More Practice" emoji="🌟" />
     </nav>

      <main className="main-content">
        {tab === 'Home' && <>
          <section className="welcome-card">
            <div>
              <span className="eyebrow">YOUR MALAYALAM ADVENTURE</span>
              <h2>നമസ്കാരം, ഇസാൻ! 👋</h2>
              <p>Learn a little Malayalam every day. You can do it!</p>
              <button className="primary-button" onClick={() => setTab('Letters')}>Start learning →</button>
            </div>
            <div className="welcome-art">🌈📚</div>
          </section>
          <h2 className="section-heading">Your learning journey</h2>
          <div className="stats-grid">
            <div className="stat-card"><span>🔤</span><strong>{learned.length}/{allLetters}</strong><small>Letters learned</small></div>
            <div className="stat-card"><span>📚</span><strong>{completedStories.length}/{stories.length}</strong><small>Stories completed</small></div>
            <div className="stat-card"><span>⭐</span><strong>{stars}</strong><small>Stars earned</small></div>
          </div>
          <h2 className="section-heading">Choose what to learn</h2>
          <div className="home-grid">
            {[
              ['🔤', 'Malayalam Letters', 'Learn vowels and consonants', 'Letters'],
              ['🌼', 'New Words', 'Discover everyday words', 'Words'],
              ['📖', 'Story Time', 'Read stories and answer questions', 'Stories'],
              ['✏️', 'Practice', 'Complete the missing words', 'Practice'],
              ['🏆', 'Exams', 'Test what you have learned', 'Exams'],
            ].map(([emoji, title, desc, destination]) => (
              <button className="home-card" key={title} onClick={() => setTab(destination as Tab)}>
                <span>{emoji}</span><strong>{title}</strong><small>{desc}</small><b>Explore →</b>
              </button>
            ))}
          </div>
        </>}

        {tab === 'Letters' && <>
          <div className="page-intro"><span>🔤</span><div><h2>അക്ഷരമാല</h2><p>Malayalam alphabet · Tap a letter when you learn it.</p></div></div>
          <button className="soft-button" onClick={() => setShowLetterEnglish(!showLetterEnglish)}>{showLetterEnglish ? 'Hide' : 'Show'} English guide</button>
          {letters.map(group => <section className="content-card" key={group.group}>
            <h3>{group.group}</h3>
            <div className="letter-grid">{group.items.map(letter => (
              <button key={letter} className={`letter-tile ${learned.includes(letter) ? 'learned' : ''}`} onClick={() => markLearned(letter)}>
                <strong>{letter}</strong><small>{learned.includes(letter) ? '✓ Learned' : 'Tap to learn'}</small>
              </button>
            ))}</div>
          </section>)}
          <p className="helper-text">Each new letter you mark as learned earns one star. Learned letters are saved on this device.</p>
        </>}

        {tab === 'Words' && <>
          <div className="page-intro"><span>🌼</span><div><h2>പുതിയ വാക്കുകൾ</h2><p>Everyday Malayalam words with English meanings.</p></div></div>
          <div className="word-grid">{words.map(item => (
            <article className="word-card" key={item.word}>
              <span className="word-emoji">{item.emoji}</span><h3>{item.word}</h3><strong>{item.meaning}</strong><p>{item.example}</p>
            </article>
          ))}</div>
        </>}

        {tab === 'Stories' && <>
          <div className="page-intro"><span>📚</span><div><h2>കഥകൾ</h2><p>Read a story, understand it and answer the questions.</p></div></div>
          <div className="story-layout">
            <aside className="story-list">{stories.map((item, i) => (
              <button key={item.title} className={selectedStory === i ? 'selected' : ''} onClick={() => { setSelectedStory(i); setStoryAnswers({}); setShowMeaning(false) }}>
                <span>📖</span><span>{item.title}</span>{completedStories.includes(item.title) && <b>✓</b>}
              </button>
            ))}</aside>
            <section className="content-card story-card">
              <span className="eyebrow">MALAYALAM STORY</span>
              <h2>{story.title}</h2>
              <div className="story-text">{story.text.map((line, i) => <p key={i}>{line}</p>)}</div>
              <button className="soft-button" onClick={() => setShowMeaning(!showMeaning)}>{showMeaning ? 'Hide English meaning' : 'Show English meaning'}</button>
              {showMeaning && <p className="meaning-box">{story.meaning}</p>}
              <h3>കഥയെക്കുറിച്ചുള്ള ചോദ്യങ്ങൾ</h3>
              <p className="helper-text">Answer all three questions to complete this story.</p>
              {story.questions.map((q, i) => (
                <div className="question-card" key={q.question}>
                  <strong>{i + 1}. {q.question}</strong>
                  <div className="option-list">{q.options.map(option => (
                    <button key={option} className={storyAnswers[i] === option ? 'chosen' : ''} onClick={() => setStoryAnswers(previous => ({ ...previous, [i]: option }))}>{option}</button>
                  ))}</div>
                  {storyAnswers[i] && <small className={storyAnswers[i] === q.answer ? 'correct' : 'incorrect'}>{storyAnswers[i] === q.answer ? 'ശരി! Correct answer ✓' : 'Try again!'}</small>}
                </div>
              ))}
              <button className="primary-button" disabled={story.questions.some((q, i) => storyAnswers[i] !== q.answer)} onClick={finishStory}>
                {completedStories.includes(story.title) ? 'Story completed ✓' : 'Complete story and earn 5 stars'}
              </button>
            </section>
          </div>
        </>}

        {tab === 'Practice' && <>
          <div className="page-intro"><span>✏️</span><div><h2>വാക്കുകൾ പൂരിപ്പിക്കാം</h2><p>Fill in the blanks. Choose the correct word.</p></div></div>
          <div className="content-card">
            <div className="practice-score">Correct answers: {correctBlanks} / {blanks.length}</div>
            {blanks.map((item, i) => (
              <div className="question-card" key={item.sentence}>
                <strong>{i + 1}. {item.sentence.replace('___', '______')}</strong>
                <div className="option-list">{item.options.map(option => (
                  <button key={option} className={blankAnswers[i] === option ? 'chosen' : ''} onClick={() => setBlankAnswers(previous => ({ ...previous, [i]: option }))}>{option}</button>
                ))}</div>
                {blankAnswers[i] && <small className={blankAnswers[i] === item.answer ? 'correct' : 'incorrect'}>{blankAnswers[i] === item.answer ? 'ശരി! Well done ✓' : 'Try again!'}</small>}
              </div>
            ))}
            <button className="primary-button" onClick={() => { setBlankAnswers({}); setStars(previous => previous + correctBlanks) }}>Finish practice and collect {correctBlanks} stars</button>
            <button className="soft-button" onClick={() => setBlankAnswers({})}>Try again</button>
          </div>
        </>}

        {tab === 'Exams' && <>
          <div className="page-intro"><span>🏆</span><div><h2>പരീക്ഷ</h2><p>Malayalam test · 10 questions · 100 marks</p></div></div>
          <section className="exam-banner"><span>📝</span><div><strong>മലയാളം പരീക്ഷ</strong><p>Read each question carefully. Choose one answer.</p></div><b>100 marks</b></section>
          {examSubmitted ? (
            <section className="result-card">
              <span className="result-emoji">{correctExam >= 8 ? '🏆' : correctExam >= 5 ? '🌟' : '💪'}</span>
              <h2>പരീക്ഷാ ഫലം · Exam Result</h2>
              <div className="result-mark">{correctExam * 10}<small> / 100</small></div>
              <h3>{correctExam >= 8 ? 'Excellent work!' : correctExam >= 5 ? 'Good effort!' : 'Keep practising!'}</h3>
              <p>You got {correctExam} out of {examQuestions.length} questions correct.</p>
              <div className="answer-review">{examQuestions.map((q, i) => <p key={i}><b>{i + 1}. {q.question}</b><br />Your answer: {examAnswers[i] || 'Not answered'} · Correct: {q.answer} {examAnswers[i] === q.answer ? '✓' : '✗'}</p>)}</div>
              <button className="primary-button" onClick={startExam}>Take the exam again</button>
            </section>
          ) : (
            <section className="content-card">
              <div className="practice-score">Answered: {Object.keys(examAnswers).length} / {examQuestions.length}</div>
              {examQuestions.map((q, i) => (
                <div className="question-card" key={q.question}>
                  <strong>{i + 1}. {q.question}</strong>
                  <div className="option-list">{q.options.map(option => (
                    <button key={option} className={examAnswers[i] === option ? 'chosen' : ''} onClick={() => setExamAnswers(previous => ({ ...previous, [i]: option }))}>{option}</button>
                  ))}</div>
                </div>
              ))}
              <button className="primary-button" onClick={() => { setExamSubmitted(true); setStars(previous => previous + correctExam * 2) }}>Submit exam and see marks</button>
            </section>
          )}
        </>}
        {tab === 'More Practice' && <ExtraLearning />}
      </main>

      <footer className="footer">🌿 Keep learning, Izaan! ഓരോ ദിവസവും കുറച്ചുകൂടി പഠിക്കാം.</footer>
    </div>
  )
}
