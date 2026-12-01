
import { useState } from 'react'
import './ExtraLearning.css'

const letterExamples = [
  { letter: 'അ', color: '#ef7890', words: [['അമ്മ','👩'],['അച്ഛൻ','👨'],['അരി','🍚'],['അവൽ','🥣'],['അണ്ണാൻ','🐿️']] },
  { letter: 'ആ', color: '#e9a23b', words: [['ആന','🐘'],['ആട്','🐐'],['ആകാശം','🌌'],['ആപ്പിൾ','🍎'],['ആമ','🐢']] },
  { letter: 'ഇ', color: '#5799d4', words: [['ഇല','🍃'],['ഇഞ്ചി','🫚'],['ഇരുമ്പ്','🔩'],['ഇടലി','🥘'],['ഇരുട്ട്','🌙']] },
  { letter: 'ഈ', color: '#8c73c6', words: [['ഈച്ച','🪰'],['ഈന്തപ്പഴം','🌴'],['ഈണം','🎵'],['ഈറ്റ','🎋'],['ഈശ്വരൻ','🙏']] },
  { letter: 'ഉ', color: '#54a77b', words: [['ഉപ്പ്','🧂'],['ഉറുമ്പ്','🐜'],['ഉള്ളി','🧅'],['ഉണ്ണി','👦'],['ഉടുപ്പ്','👕']] },
  { letter: 'ഊ', color: '#d17d49', words: [['ഊഞ്ഞാൽ','🛝'],['ഊണ്','🍛'],['ഊർജം','⚡'],['ഊതുക','💨'],['ഊഷ്മാവ്','🌡️']] },
  { letter: 'എ', color: '#d36cae', words: [['എലി','🐭'],['എണ്ണ','🛢️'],['എരുമ','🐃'],['എഴുത്ത്','✍️'],['എട്ടുകാലി','🕷️']] },
  { letter: 'ഏ', color: '#479eaa', words: [['ഏണി','🪜'],['ഏത്തപ്പഴം','🍌'],['ഏകത','🤝'],['ഏറ്റം','⬆️'],['ഏഴു','7️⃣']] },
  { letter: 'ഒ', color: '#b58b43', words: [['ഒട്ടകം','🐪'],['ഒലിവ്','🫒'],['ഒച്ച','🐚'],['ഒഴുക്ക്','🌊'],['ഒന്നാം','1️⃣']] },
  { letter: 'ഓ', color: '#6689c9', words: [['ഓണം','🌼'],['ഓല','🌴'],['ഓടം','🚣'],['ഓറഞ്ച്','🍊'],['ഓട്ടം','🏃']] },
  { letter: 'ക', color: '#e07868', words: [['കാക്ക','🐦'],['കലം','🏺'],['കുട','☂️'],['കിളി','🐤'],['കപ്പൽ','🚢']] },
  { letter: 'ച', color: '#55a98e', words: [['ചക്ക','🍈'],['ചട്ടി','🍲'],['ചന്ദ്രൻ','🌙'],['ചെരുപ്പ്','👟'],['ചിത്രം','🖼️']] },
  { letter: 'പ', color: '#a17acb', words: [['പൂവ്','🌸'],['പൂച്ച','🐱'],['പാൽ','🥛'],['പഴം','🍌'],['പന്ത്','⚽']] },
  { letter: 'മ', color: '#d18b45', words: [['മരം','🌳'],['മീൻ','🐟'],['മഴ','🌧️'],['മല','⛰️'],['മയിൽ','🦚']] },
  { letter: 'വ', color: '#568ec1', words: [['വീട്','🏡'],['വെള്ളം','💧'],['വാഴ','🌿'],['വണ്ടി','🚗'],['വട്ടം','⭕']] },
]

const dictationWords = [
  'അമ്മ','ആന','ഇല','ഉപ്പ്','എലി','കാക്ക','പൂവ്','മരം','വീട്','പൂച്ച',
  'പക്ഷി','വെള്ളം','പുസ്തകം','സൂര്യൻ','മഴ','മീൻ','പാൽ','ചന്ദ്രൻ','കുട','പഴം',
]

const opposites = [
  ['വലുത്','ചെറുത്','Big','Small'],
  ['നല്ലത്','ചീത്ത','Good','Bad'],
  ['പകൽ','രാത്രി','Day','Night'],
  ['ചൂട്','തണുപ്പ്','Hot','Cold'],
  ['മുകളിൽ','താഴെ','Above','Below'],
  ['വെളിച്ചം','ഇരുട്ട്','Light','Dark'],
  ['വേഗം','പതുക്കെ','Fast','Slow'],
  ['ഉയരം','താഴ്‌ച','High','Low'],
  ['അടുത്ത്','അകലെ','Near','Far'],
  ['പുതിയത്','പഴയത്','New','Old'],
  ['ചിരി','കരച്ചിൽ','Laugh','Cry'],
  ['തുറക്കുക','അടയ്ക്കുക','Open','Close'],
]

const sentenceQuestions = [
  { words: ['പാൽ','കുടിക്കുന്നു','കുട്ടി'], answer: 'കുട്ടി പാൽ കുടിക്കുന്നു.' },
  { words: ['പറക്കുന്നു','പക്ഷി','ആകാശത്ത്'], answer: 'പക്ഷി ആകാശത്ത് പറക്കുന്നു.' },
  { words: ['വായിക്കുന്നു','ഞാൻ','പുസ്തകം'], answer: 'ഞാൻ പുസ്തകം വായിക്കുന്നു.' },
  { words: ['മനോഹരമാണ്','പൂവ്','ഈ'], answer: 'ഈ പൂവ് മനോഹരമാണ്.' },
  { words: ['കളിക്കുന്നു','കുട്ടികൾ','മുറ്റത്ത്'], answer: 'കുട്ടികൾ മുറ്റത്ത് കളിക്കുന്നു.' },
]

const pictureActivities = [
  { title: 'പൂന്തോട്ടം', image: '', prompts: ['ചിത്രത്തിൽ എന്തെല്ലാം കാണാം?', 'പൂക്കൾക്ക് എന്ത് നിറമാണ്?', 'പൂന്തോട്ടത്തിൽ ആരൊക്കെ വരുന്നു?'], sample: 'ഇത് ഒരു മനോഹരമായ പൂന്തോട്ടമാണ്. ഇവിടെ പല നിറത്തിലുള്ള പൂക്കളുണ്ട്. പൂമ്പാറ്റകൾ പറക്കുന്നു.' },
  { title: 'മഴയുള്ള ദിവസം', image: '', prompts: ['കാലാവസ്ഥ എങ്ങനെയാണ്?', 'കുട്ടിയുടെ കൈയിൽ എന്താണുള്ളത്?', 'മഴയ്ക്ക് ശേഷം എന്ത് കാണാം?'], sample: 'ഇന്ന് മഴയുള്ള ദിവസമാണ്. ഒരു കുട്ടി കുട പിടിച്ച് നടക്കുന്നു. ആകാശത്ത് മഴവില്ല് കാണാം.' },
  { title: 'കുടുംബം', image: '', prompts: ['ചിത്രത്തിൽ ആരൊക്കെയുണ്ട്?', 'അവർ എവിടെയാണ്?', 'അവരുടെ കൂടെ ഏത് മൃഗമുണ്ട്?'], sample: 'ഇത് ഒരു സന്തോഷമുള്ള കുടുംബമാണ്. അവർ വീട്ടുമുറ്റത്ത് നിൽക്കുന്നു. അവരുടെ കൂടെ ഒരു നായയുമുണ്ട്.' },
  { title: 'കടൽത്തീരം', image: '', prompts: ['ചിത്രത്തിൽ എന്താണ് കാണുന്നത്?', 'കടലിലെ വെള്ളത്തിന് എന്ത് നിറമാണ്?', 'കരയിൽ എന്തെല്ലാം കാണാം?'], sample: 'ഇത് ഒരു കടൽത്തീരമാണ്. തിരമാലകൾ കരയിലേക്ക് വരുന്നു. മണലിൽ ചിപ്പികളും ഞണ്ടുകളും ഉണ്ട്.' },
]

type ExtraTab = 'Alphabet' | 'Dictation' | 'Opposites' | 'Sentences' | 'Diary' | 'Pictures'

function sayMalayalam(text: string) {
  if (!('speechSynthesis' in window)) {
    alert('Speech is not supported in this browser.')
    return
  }
  window.speechSynthesis.cancel()
  const speech = new SpeechSynthesisUtterance(text)
  speech.lang = 'ml-IN'
  speech.rate = 0.75
  window.speechSynthesis.speak(speech)
}

export default function ExtraLearning() {
  const [tab, setTab] = useState<ExtraTab>('Alphabet')
  const [dictationIndex, setDictationIndex] = useState(0)
  const [dictationInput, setDictationInput] = useState('')
  const [dictationResult, setDictationResult] = useState('')
  const [sentenceIndex, setSentenceIndex] = useState(0)
  const [chosenWords, setChosenWords] = useState<string[]>([])
  const [sentenceInput, setSentenceInput] = useState('')
  const [diaryDate, setDiaryDate] = useState(new Date().toISOString().slice(0, 10))
  const [diaryText, setDiaryText] = useState('')
  const [diaryEntries, setDiaryEntries] = useState<Record<string, string>>(() => {
    try { return JSON.parse(localStorage.getItem('izaan-diary') || '{}') } catch { return {} }
  })
  const [pictureIndex, setPictureIndex] = useState(0)
  const [pictureText, setPictureText] = useState('')
  const [showPictureSample, setShowPictureSample] = useState(false)

  const currentSentence = sentenceQuestions[sentenceIndex]
  const currentPicture = pictureActivities[pictureIndex]

  function saveDiary() {
    const updated = { ...diaryEntries, [diaryDate]: diaryText }
    setDiaryEntries(updated)
    localStorage.setItem('izaan-diary', JSON.stringify(updated))
    alert('Your diary entry has been saved!')
  }

  function checkDictation() {
    setDictationResult(dictationInput.trim() === dictationWords[dictationIndex] ? 'correct' : 'incorrect')
  }

  function nextDictation() {
    setDictationIndex((dictationIndex + 1) % dictationWords.length)
    setDictationInput('')
    setDictationResult('')
  }

  function addSentenceWord(word: string) {
    setChosenWords(previous => [...previous, word])
  }

  const sentenceCorrect = chosenWords.join(' ') + '.' === currentSentence.answer

  return (
    <div className="extra-learning">
      <div className="extra-heading">
        <div><span>✨ EXTRA LEARNING ACTIVITIES</span><h2>കൂടുതൽ പഠിക്കാം!</h2><p>Listen, write, think and create in Malayalam.</p></div>
        <div className="extra-heading-art">🌈✏️</div>
      </div>

      <div className="extra-tabs">
        {([
          ['Alphabet','🔤'],['Dictation','🎧'],['Opposites','↔️'],
          ['Sentences','✍️'],['Diary','📔'],['Pictures','🖼️'],
        ] as [ExtraTab,string][]).map(([name, emoji]) => (
          <button key={name} className={tab === name ? 'extra-active' : ''} onClick={() => setTab(name)}>{emoji} {name}</button>
        ))}
      </div>

      {tab === 'Alphabet' && <>
        <div className="extra-section-title"><h3>നിറമുള്ള അക്ഷരങ്ങൾ</h3><p>Learn the letter and five example words. Tap the speaker to hear a word.</p></div>
        <div className="example-letter-grid">
          {letterExamples.map(item => (
            <article className="example-letter-card" key={item.letter}>
              <div className="example-letter" style={{ background: item.color }}>{item.letter}</div>
              <div className="example-word-list">
                {item.words.map(([word, emoji]) => (
                  <div className="example-word" key={word}>
                    <span>{emoji}</span><strong>{word}</strong>
                    <button title={`Listen to ${word}`} onClick={() => sayMalayalam(word)}>🔊</button>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="extra-note">This is the first illustrated letter set. We'll expand it with the remaining Malayalam letters and their five examples in the next lesson update.</p>
      </>}

      {tab === 'Dictation' && <section className="extra-card">
        <h3>കേട്ട് എഴുതാം · Listen and write</h3>
        <p>Press the speaker, listen carefully and type the Malayalam word you hear.</p>
        <div className="dictation-speaker"><button onClick={() => sayMalayalam(dictationWords[dictationIndex])}>🔊 Listen to the word</button></div>
        <label>Type the word here</label>
        <input className="extra-input malayalam-input" value={dictationInput} onChange={e => { setDictationInput(e.target.value); setDictationResult('') }} placeholder="മലയാളത്തിൽ എഴുതുക..." />
        <button className="extra-primary" onClick={checkDictation}>Check spelling</button>
        {dictationResult === 'correct' && <p className="extra-correct">ശരി! Excellent spelling! ⭐</p>}
        {dictationResult === 'incorrect' && <p className="extra-wrong">Try again. Listen carefully!</p>}
        <p className="extra-muted">Word {dictationIndex + 1} of {dictationWords.length}</p>
        <button className="extra-secondary" onClick={nextDictation}>Next word →</button>
      </section>}

      {tab === 'Opposites' && <>
        <div className="extra-section-title"><h3>വിപരീത പദങ്ങൾ</h3><p>Learn opposite words in Malayalam and English.</p></div>
        <div className="opposite-grid">{opposites.map(([a,b,englishA,englishB], i) => (
          <article className="opposite-card" key={a}>
            <div className="opposite-number">{i + 1}</div>
            <div><strong>{a}</strong><small>{englishA}</small></div>
            <span className="opposite-arrow">↔</span>
            <div><strong>{b}</strong><small>{englishB}</small></div>
            <button onClick={() => sayMalayalam(`${a}, ${b}`)}>🔊</button>
          </article>
        ))}</div>
      </>}

      {tab === 'Sentences' && <section className="extra-card">
        <h3>വാക്യങ്ങൾ ഉണ്ടാക്കാം · Make a sentence</h3>
        <p>Tap the words in the correct order to make a Malayalam sentence.</p>
        <div className="sentence-number">Sentence {sentenceIndex + 1} of {sentenceQuestions.length}</div>
        <div className="sentence-answer">
          {chosenWords.length ? chosenWords.join('  ') : 'Choose the words below'}
        </div>
        <div className="sentence-word-bank">
          {[...currentSentence.words].sort().map((word, i) => (
            <button key={`${word}-${i}`} disabled={chosenWords.includes(word)} onClick={() => addSentenceWord(word)}>{word}</button>
          ))}
        </div>
        {chosenWords.length > 0 && <button className="extra-secondary" onClick={() => setChosenWords([])}>Clear and try again</button>}
        {sentenceCorrect && <p className="extra-correct">ശരി! {currentSentence.answer} ⭐</p>}
        <div className="sentence-controls">
          <button className="extra-primary" onClick={() => { setSentenceIndex((sentenceIndex + 1) % sentenceQuestions.length); setChosenWords([]) }}>Next sentence →</button>
        </div>
        <div className="own-sentence"><h4>Write your own sentence</h4><textarea className="extra-textarea malayalam-input" value={sentenceInput} onChange={e => setSentenceInput(e.target.value)} placeholder="നിങ്ങളുടെ വാക്യം ഇവിടെ എഴുതുക..." /></div>
      </section>}

      {tab === 'Diary' && <section className="extra-card diary-card">
        <h3>എന്റെ ഡയറി · My diary</h3>
        <p>Write a few Malayalam sentences about your day. You can write every day!</p>
        <label htmlFor="diary-date">Date</label>
        <input id="diary-date" type="date" className="extra-input" value={diaryDate} onChange={e => { setDiaryDate(e.target.value); setDiaryText(diaryEntries[e.target.value] || '') }} />
        <div className="diary-prompt"><strong>🌻 Today's ideas</strong><p>ഇന്ന് ഞാൻ എന്താണ് ചെയ്തത്?</p><p>ഇന്ന് എനിക്ക് ഏറ്റവും ഇഷ്ടപ്പെട്ട കാര്യം എന്താണ്?</p><p>ഞാൻ ആരോടൊപ്പമാണ് കളിച്ചത്?</p></div>
        <label htmlFor="diary-entry">My Malayalam diary entry</label>
        <textarea id="diary-entry" className="extra-textarea diary-writing malayalam-input" value={diaryText} onChange={e => setDiaryText(e.target.value)} placeholder="പ്രിയപ്പെട്ട ഡയറി...&#10;ഇന്ന് നല്ലൊരു ദിവസമായിരുന്നു..." />
        <button className="extra-primary" onClick={saveDiary} disabled={!diaryText.trim()}>Save diary entry</button>
        <div className="saved-diary"><strong>📚 Saved diary entries</strong><p>{Object.keys(diaryEntries).length} entries saved on this device.</p>
          {Object.keys(diaryEntries).sort().reverse().map(date => <button key={date} onClick={() => { setDiaryDate(date); setDiaryText(diaryEntries[date]) }}>{date} · Read entry</button>)}
        </div>
      </section>}

      {tab === 'Pictures' && <section className="extra-card">
        <h3>ചിത്രം വിവരിക്കാം · Describe the picture</h3>
        <p>Look carefully at the picture. Write Malayalam sentences about what you see.</p>
        <div className="picture-activity">
          <div className="picture-art" aria-label={currentPicture.title}><img className="picture-art-image" src={currentPicture.image} alt={currentPicture.title} /></div>
          <h4>{currentPicture.title}</h4>
          <div className="picture-prompts">{currentPicture.prompts.map(prompt => <p key={prompt}>❓ {prompt}</p>)}</div>
        </div>
        <label htmlFor="picture-writing">Write your description in Malayalam</label>
        <textarea id="picture-writing" className="extra-textarea diary-writing malayalam-input" value={pictureText} onChange={e => setPictureText(e.target.value)} placeholder="ഈ ചിത്രത്തിൽ ഞാൻ കാണുന്നത്..." />
        <button className="extra-secondary" onClick={() => setShowPictureSample(!showPictureSample)}>{showPictureSample ? 'Hide example' : 'Show example description'}</button>
        {showPictureSample && <div className="picture-sample">{currentPicture.sample}</div>}
        <button className="extra-primary" onClick={() => { setPictureIndex((pictureIndex + 1) % pictureActivities.length); setPictureText(''); setShowPictureSample(false) }}>Next picture →</button>
      </section>}
    </div>
  )
}
