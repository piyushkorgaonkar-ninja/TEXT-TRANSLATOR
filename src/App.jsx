



import { useState } from 'react'

function App() {
  const [text, setText] = useState("")
  const [language, setLanguage] = useState("hi")
  const [translatedText, setTranslatedText] = useState("")
  const [loading, setLoading] = useState(false)

  const handleTranslate = async () => {
    if (!text.trim()) {
      alert("Please enter some text")
      return
    }

    setLoading(true)
    setTranslatedText("")

    try {
      const response = await fetch(
        "https://google-translate113.p.rapidapi.com/api/v1/translator/text",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-RapidAPI-Key": import.meta.env.VITE_RAPIDAPI_KEY,
            "X-RapidAPI-Host": import.meta.env.VITE_RAPIDAPI_HOST,
          },
          body: JSON.stringify({
            from: "en",
            to: language,
            text: text,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(JSON.stringify(data))
      }

      setTranslatedText(data.trans)

    } catch (error) {
      console.error("Translation error:", error)
      alert(error.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 px-4 py-12">

      {/* Header */}
      <header className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm mb-5">
          <span className="text-xl">🌐</span>
          <span className="text-sm font-semibold text-indigo-600">
            LANGUAGE TRANSLATOR
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-3">
          Text <span className="text-indigo-600">Translator</span>
        </h1>

        <p className="text-gray-500 text-base md:text-lg">
          Break language barriers. Translate your words instantly.
        </p>
      </header>

      {/* Main Card */}
      <main className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl shadow-indigo-100/70 p-5 md:p-9 border border-white">

        <div className="mb-7">
          <h2 className="text-2xl font-bold text-gray-800">
            Translate your text
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Enter your text and choose your preferred language.
          </p>
        </div>

        {/* Language Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-7">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              From
            </label>

            <div className="w-full p-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-700 font-medium">
              🇬🇧 English
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Translate to
            </label>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full p-4 rounded-xl border border-gray-200 bg-white text-gray-700 font-medium outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition cursor-pointer"
            >
              <option value="hi">🇮🇳 Hindi</option>
              <option value="mr">🇮🇳 Marathi</option>
              <option value="es">🇪🇸 Spanish</option>
              <option value="fr">🇫🇷 French</option>
              <option value="de">🇩🇪 German</option>
              <option value="ja">🇯🇵 Japanese</option>
            </select>
          </div>

        </div>

        {/* Translation Workspace */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {/* Input */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold text-gray-700">
                Your text
              </label>
              <span className="text-xs text-gray-400">
                {text.length} characters
              </span>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full h-52 p-4 rounded-xl border border-gray-200 bg-gray-50 text-gray-700 outline-none resize-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
              placeholder="Type or paste your English text here..."
            />
          </div>

          {/* Output */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Translation
            </label>

            <div className="w-full h-52 p-4 rounded-xl border border-indigo-100 bg-indigo-50/60 overflow-y-auto">
              {translatedText ? (
                <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                  {translatedText}
                </p>
              ) : (
                <p className="text-gray-400">
                  Your translated text will appear here...
                </p>
              )}
            </div>
          </div>

        </div>

        {/* Translate Button */}
        <button
          onClick={handleTranslate}
          disabled={loading}
          className="w-full mt-7 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold py-4 rounded-xl shadow-lg shadow-indigo-200 hover:from-indigo-700 hover:to-blue-700 hover:shadow-xl transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Translating..." : "✨ Translate Text"}
        </button>

        <p className="text-center text-xs text-gray-400 mt-5">
          Powered by Google Translate API via RapidAPI
        </p>

      </main>

      {/* Footer */}
      <footer className="text-center mt-8 text-sm text-gray-500">
        Built with React & Tailwind CSS
      </footer>

    </div>
  )
}

export default App
