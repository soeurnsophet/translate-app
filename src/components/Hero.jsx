import React, { useState } from "react";
import { IoCopyOutline } from "react-icons/io5";
import { HiVolumeUp } from "react-icons/hi";
import { MdOutlineGTranslate } from "react-icons/md";
import { CgArrowsExchangeAlt } from "react-icons/cg";
import { IoCheckmarkDone } from "react-icons/io5";
function Hero() {
  const [translatingText, setTranslatingText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [fromActive, setFromActive] = useState(0);
  const [toActive, setToActive] = useState(1);
  const [fromLanguage, setFromLanguage] = useState("en");
  const [toLanguage, setToLanguage] = useState("km");

  const [copiedFrom, setCopiedFrom] = useState(false);
  const [copiedTo, setCopiedTo] = useState(false);
  const handleTranslate = (inputValue, from, to) => {
    // Fetch translation data and set translatedText
    fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        inputValue
      )}&langpair=${from}|${to}`
    )
      .then((response) => response.json())
      .then((data) => {
        console.log(data.responseData.translatedText);
        setTranslatedText(data.responseData.translatedText);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  const languages = [
    { code: "en", name: "English" },
    { code: "km", name: "Khmer" },
    { code: "fr", name: "French" },
  ];

  const handleFromActive = (name, idx) => {
    setFromLanguage(name);
    setFromActive(idx);
  };
  const handleToActive = (name, idx) => {
    setToLanguage(name);
    setToActive(idx);
  };

  const handleSwipe = () => {
    const tempLang = fromLanguage;
    const tempActive = fromActive;

    setFromLanguage(toLanguage);
    setFromActive(toActive);

    setToLanguage(tempLang);
    setToActive(tempActive);
    setTranslatedText(translatingText);
    setTranslatingText(translatedText);
  };

  const handleCopyText = async (text, side = "from") => {
    if (!text) return;

    await navigator.clipboard.writeText(text);
    if (side === "from") {
      setCopiedFrom(true);
      setTimeout(() => setCopiedFrom(false), 2000);
    } else {
      setCopiedTo(true);
      setTimeout(() => setCopiedTo(false), 2000);
    }
  };

  const handleSpeak = (text, code) => {
    if (!text) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices() || [];
      const match = voices.find((v) => v.lang && v.lang.startsWith(code));
      if (match) utterance.voice = match;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error("Speech synthesis failed", e);
    }
  };
  return (
    <div className="w-full h-screen min-h-max bg-linear-to-b from-50% from-blue-950 to-blue-800 flex flex-col sm:justify-center items-center text-white px-3 sm:px-10">
      <h1 className="text-2xl mb-3 font-bold sm:mt-3">Translate.IO</h1>
      <div className="container flex flex-col sm:flex-row gap-2 sm:gap-10">
        <div className="w-full h-[280px] flex flex-col bg-gray-900/60 text-black rounded-3xl border border-white p-4 gap-4">
          <div className="w-full flex justify-start items-center gap-2 border-b-2 pb-2 text-white">
            {languages.map((lang, idx) => (
              <button
                key={lang.code}
                className={`${
                  fromActive === idx ? "bg-blue-800" : ""
                } text-white rounded-full px-2 sm:px-4 py-2 text-[.8rem] sm:text-base`}
                onClick={() => handleFromActive(lang.code, idx)}>
                {lang.name}
              </button>
            ))}
          </div>
          <div className="w-full flex-1 bg-transparent">
            <textarea
              className="w-full h-full overflow-hidden resize-none border-0 outline-0 text-white bg-transparent font-medium"
              placeholder="Enter text"
              value={translatingText}
              onChange={(e) => setTranslatingText(e.target.value)}
              maxLength={500}></textarea>
          </div>
          <div className="w-full text-end text-gray-500 text-[0.8rem]">
            <p>{translatingText.length || 0}/500</p>
          </div>
          <div className="w-full flex items-center gap-2 text-white">
            <button
              onClick={() => {
                handleSpeak(translatingText, fromLanguage);
              }}
              className="border border-gray-500/50 rounded-lg p-2 cursor-pointer">
              {<HiVolumeUp />}
            </button>
            <button
              onClick={() => {
                handleCopyText(translatingText, "from");
              }}
              className="border border-gray-500/50 rounded-lg p-2 cursor-pointer">
              {copiedFrom ? <IoCheckmarkDone /> : <IoCopyOutline />}
            </button>
            <button
              onClick={() =>
                handleTranslate(translatingText, fromLanguage, toLanguage)
              }
              className="ml-auto flex items-center gap-2 bg-blue-800 text-white rounded-3xl px-4 py-2 hover:bg-blue-900 transition-all duration-300 ease-in-out cursor-pointer">
              <MdOutlineGTranslate />
              Translate
            </button>
          </div>
        </div>
        <div className="w-full h-[280px] flex flex-col bg-gray-900/60 rounded-3xl border border-white p-4 gap-4">
          <div className="w-full flex justify-start items-center gap-2 border-b-2 pb-2 text-white">
            {languages.map((lang, idx) => (
              <button
                key={lang.code}
                className={`${
                  toActive === idx ? "bg-blue-800" : ""
                } text-white rounded-full px-2 sm:px-4 py-2 text-[.8rem] sm:text-base`}
                onClick={() => handleToActive(lang.code, idx)}>
                {lang.name}
              </button>
            ))}

            <button
              onClick={() => {
                handleSwipe();
              }}
              className="ml-auto flex items-center border border-gray-500/50 rounded-lg p-2 cursor-pointer ">
              <CgArrowsExchangeAlt />
            </button>
          </div>
          <div className="w-full flex-1 bg-transparent">
            <textarea
              className="w-full h-full resize-none border-0 outline-0 text-white bg-transparent font-medium"
              placeholder="Enter text"
              value={translatedText}
              readOnly></textarea>
          </div>

          <div className="w-full flex items-center gap-2 text-white">
            <button
              onClick={() => {
                handleSpeak(translatedText, toLanguage);
              }}
              className="border border-gray-500/50 rounded-lg p-2 cursor-pointer">
              {<HiVolumeUp />}
            </button>
            <button
              onClick={() => {
                handleCopyText(translatedText, "to");
              }}
              className="border border-gray-500/50 rounded-lg p-2 cursor-pointer">
              {copiedTo ? <IoCheckmarkDone /> : <IoCopyOutline />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
