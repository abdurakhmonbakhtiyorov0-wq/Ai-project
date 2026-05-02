import { useState } from "react";
import "./App.css";
import { GoogleGenAI } from "@google/genai";
import { IoSparkles } from "react-icons/io5";
import {
  HiCheck,
  HiClipboard,
  HiExclamationCircle,
  HiPencilAlt,
} from "react-icons/hi";

function App() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(true);

  const countWords = (str) => {
    return str
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0).length;
  };
  const countSentencies = (str) => {
    return str
      .trim()
      .split(/[.?!]+/)
      .filter((sentence) => sentence.trim().length > 0).length;
  };

  const pluralize = (count, singular, plural) => {
    return count === 1 ? singular : plural;
  };

  const pasteText = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setText(clipboardText);
    } catch (error) {
      console.error("Failed to paste: ", error);
      setError("Failed to paste from clipboard. Please use Ctrl+V to paste");
    }
  };
  const summurizeText = async () => {
    if (!text) {
      setError("PLease enter some text to summurize");
      return;
    }
    if (text.trim.length < 50) {
      setError(
        "Text is too short to sumurize.Please enter at least 50 characters.",
      );
    }
    setLoading(true);
    setError(null);
    setSummary("");

    try {
      const ai = new GoogleGenAI({
        apiKey: import.meta.env.VITE_API_KEY,
      });

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents:
          "Please provide a consice, one-ssentence sumary of the folowing text:\n\n" +
          text,
      });
      const responseText = response.text;
      console.log("AI Response:", responseText);
      setSummary(responseText);
    } catch (err) {
      console.error("Summarization failed: ", err);
      setError(err.message || "An error ocurred while summaraizing the text.");
    } finally {
      setLoading(false);
    }
  };

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
      setError("Failed to copy to clipboard. Please try again. ");
    }
  };
  const clearAll = () => {
    (setText(""), setSummary(""));
    setError(null);
    setCopied(false);
  };
  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-purple-100 via-blue-100 to-pink-100">
        <div className="container mx-auto px-4 py-12 ">
          <div className="text-center mb-12 ">
            <h1 className="text-6xl max-sm:text-2xl font-bold mb-4 bg-linear-to-r text-transparent flex item-center bg-clip-text from-purple-600 to-blue-600 justify-center gap-3 ">
              <IoSparkles className="text-purple-600" /> AI Text Summarizer
            </h1>
            <p className="text-xl text-black/70 font-medium">
              Powered By Google Gemini
            </p>
          </div>
          <div className="card bg-base-100 shadow-2xl max-w-5xl mx-auto ">
            <div className="card-body p-8">
              <div className="mg-6">
                <div className="flex gap-3 mb-3! max-sm:flex-col sm:items-center justify-between">
                  <label htmlFor="">📝 Enter your text</label>
                  <div className="flex items-center gap-3 ">
                    <div
                      className="tooltip"
                      data-tim={`${text.length} characters`}
                    >
                      <div className="badge badge-sm sm:badge-lg badge-ghost gap-2">
                        {countWords(text)}{" "}
                        {pluralize(countWords(text), "word", "words")} ○{" "}
                        {countSentencies(text)}{" "}
                        {pluralize(
                          countSentencies(text),
                          "sentence",
                          "sentencies",
                        )}
                      </div>
                    </div>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={pasteText}
                    >
                      <HiClipboard w="4" h="4" /> Paste
                    </button>
                  </div>
                </div>
                <textarea
                  name=""
                  id=""
                  className="textarea textarea-primary w-full h-56 text-base "
                  placeholder="Paste your article, blog post, or any long text here... "
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                ></textarea>
              </div>
              {error && (
                <div className="alert alert-error mb-6 ">
                  <HiExclamationCircle className=" w-6 h-6 " />
                  <span>{error}</span>
                </div>
              )}
              <div className="flex justify-end gap-3 my-6">
                <button
                  className="btn btn-secondary"
                  onClick={clearAll}
                  disabled={loading}
                >
                  Clear
                </button>
                <button
                  className="btn btn-primary"
                  onClick={summurizeText}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="loading loading-spinner"></span>
                      Summarizing...
                    </>
                  ) : (
                    <>
                      <HiPencilAlt className="w-5 h-5 " />
                      Summarize
                    </>
                  )}
                </button>
              </div>{" "}
              {summary && <div className="divider"></div>}
              {summary && (
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex max-sm:flex-col items-center gap-3">
                      <h2 className="text-2xl font-bold">✅ Summary</h2>
                      <div
                        className="tooltip"
                        data-tim={`${text.length} characters`}
                      >
                        <div className="badge badge-sm sm:badge-lg badge-ghost gap-2">
                          {countWords(summary)} words ○{" "}
                          {countSentencies(summary)} sentences
                        </div>
                      </div>
                    </div>
                    <button
                      className="btn btn-success max-sm:btn-sm gap-2"
                      onClick={copyText}
                    >
                      {copied ? (
                        <>
                          <HiCheck className="h-5 w-5 " /> Copied!
                        </>
                      ) : (
                        <>
                          <HiClipboard className="h-5 w-5 " /> Copy
                        </>
                      )}
                    </button>
                  </div>
                  <div className="alert alert-success">
                    <p className="text-lg w-full leading-relaxed whitespace-pre-wrap">
                      {summary}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
