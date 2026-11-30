
/* =========================================================
   Portfolio Assistant
   Fully client-side FAQ chatbot.
   No API key, model download, or network call required.
   Matches questions against a local knowledge base.
   ========================================================= */
(function () {
  "use strict";

  var NAME = "Jiya";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------------------------------------------------
     Knowledge base
     Add or edit entries here.
     Each entry contains:
       id       - unique identifier
       keywords - phrases visitors might use
       answer   - response displayed in the chat
     --------------------------------------------------------- */
  var KB = [
    {
      id: "role",
      keywords: [
        "who is",
        "about",
        "about her",
        "role",
        "job title",
        "engineer",
        "what does she do",
        "introduce her"
      ],
      answer:
        NAME +
        " Mary Jerin is an AIML Engineer — an AI/ML enthusiast focused on building intelligent, real-world software applications, with an interest in turning ideas into reliable, production-ready solutions."
    },
    {
      id: "education-be",
      keywords: [
        "education",
        "degree",
        "college",
        "university",
        "study",
        "studying",
        "course",
        "aiml degree",
        "b.e",
        "be degree",
        "bachelor",
        "where did she study",
        "what is her degree"
      ],
      answer:
        NAME +
        " has completed her BE in Artificial Intelligence & Machine Learning at New Horizon College of Engineering, Bangalore in 2026."
    },
    {
      id: "education-school",
      keywords: [
        "school",
        "puc",
        "icse",
        "12th",
        "10th",
        "high school",
        "ryan international",
        "school education"
      ],
      answer:
        "Jiya did her PUC (XII) at Ryan International PU College, Bangalore (2022), and ICSE (X) at Ryan International School, Bangalore (2020)."
    },
    {
      id: "grades",
      keywords: [
        "grades",
        "marks",
        "gpa",
        "cgpa",
        "sgpa",
        "academic score",
        "academic performance",
        "percentage",
        "how much did she score",
        "what are her grades"
      ],
      answer:
        "Jiya has a CGPA of 9.64 out of 10. She has obtained 94% in PUC (XII) and 96% in ICSE (X)."
    },
    {
      id: "experience",
      keywords: [
        "experience",
        "intern",
        "internship",
        "job",
        "nokia",
        "runsafe",
        "company",
        "employer",
        "professional experience",
        "work experience",
        "where did she intern",
        "what did she do at nokia"
      ],
      answer:
        "She was a Student Intern at Nokia (Aug 2025 – Jun 2026) where she developed project RunSafe, a self-healing automated run-environment tool. It detects environmental failures, runs recovery scripts, and includes a RAG chatbot trained on failure logs to guide users through issues the automation doesn't cover."
    },
    {
      id: "skills",
      keywords: [
        "skills",
        "technical skills",
        "tech stack",
        "programming languages",
        "languages",
        "tools",
        "technologies",
        "what can she do",
        "what technologies does she know",
        "what languages does she use"
      ],
      answer:
        "Languages: Python, C, C++, C#, Java, R. Data: MySQL, MongoDB, Firebase. Web: HTML, CSS, JavaScript. AI/dev tools: Ollama, Blynk, Ngrok. Productivity: MS Word, Excel, PowerPoint, Power BI. Cloud & automation: AWS, Azure, Hadoop, Automation Anywhere."
    },
    {
      id: "achievements-patent",
      keywords: [
        "patent",
        "iot smart garden",
        "plant health patent",
        "patent application",
        "patented project"
      ],
      answer:
        "She has a published patent application titled 'IOT Enabled Smart Garden Plant Health Monitoring System' (application no. 202441071489 A, Patent Office Journal 40/2024, dated 04/10/2024)."
    },
    {
      id: "achievements-papers",
      keywords: [
        "papers",
        "paper",
        "publication",
        "publications",
        "research",
        "ieee",
        "elsevier",
        "ssrn",
        "journal",
        "conference",
        "research papers"
      ],
      answer:
        "She has published three research papers: 'Smart Garden and Data Analytics for Monitoring Plant Health' (Elsevier SSRN, ICICC 2025), 'RAG Chatbot for Scholarship Finding' (IEEE Xplore, ETCC 2025), and 'Educational Content Creation Through AI Based Multi-Video Summarization and Video Generation' (ICoICI 2026). Links are in the Achievements section."
    },
    {
      id: "achievements-grants",
      keywords: [
        "grant",
        "kapila",
        "funding",
        "1 lakh",
        "one lakh",
        "grant amount",
        "plant health grant"
      ],
      answer:
        "Jiya's project'Green Guard - IOT enabled Plant Health Monitoring System' was selected for a grant of ₹1 Lakh under KAPILA (Kalam Programme for IP Literacy and Awareness), Ministry of Education, Government of India."
    },
    {
      id: "achievements-hackathons",
      keywords: [
        "hackathon",
        "sih",
        "smart india hackathon",
        "quantumhacks",
        "competition",
        "hackathon achievements"
      ],
      answer:
        "Jiya was a finalist at Smart India Hackathon (organized by the Ministry of Education's Innovation Cell), and a participant in QuantumHacks 2024 & 2025 (30-hour hackathons by NHCE)."
    },
    {
      id: "achievements-courses",
      keywords: [
        "certificate",
        "certification",
        "nptel",
        "cisco",
        "ibm",
        "courses",
        "workshop",
        "certifications",
        "online courses"
      ],
      answer:
        "Certificates include NPTEL courses from IIT Kharagpur/Delhi/Bombay (OS Fundamentals, Computer Networks, LLMs), Cisco Networking Academy (Python & JavaScript Essentials), and IBM Skills Build (Data Fundamentals, Data Science, SQL & Relational Databases). She's also done NHCE workshops on chatbots and full-stack prototyping."
    },
    {
      id: "projects-overview",
      keywords: [
        "projects",
        "project list",
        "what has she built",
        "portfolio projects",
        "github",
        "list of projects",
        "how many projects"
      ],
      answer:
        "You can learn more about her projects in the Projects section. "
    },
    {
      id: "project-video",
      keywords: [
        "video summarization",
        "multi video",
        "major project",
        "video generation",
        "educational content",
        "video summary project",
        "summarization project"
      ],
      answer:
        "This was Jiya's Major Project. It is an intelligent system that ingests multiple videos on a topic, generates a cohesive summary and creates personalized AI clarification videos. Built with Python, allenai/led-base-16384, moviepy, OpenCV, RunwayML, LoRA-trained diffusers, OpenRouter API, Whisper ASR and FFmpeg in a team of 3."
    },
    {
      id: "project-rag",
      keywords: [
        "rag chatbot",
        "scholarship",
        "scholarship bot",
        "faiss",
        "llama",
        "scholarship finding",
        "scholarship project"
      ],
      answer:
        "This project is a RAG chatbot that gives students seamless, personalized scholarship guidance. It was done as Sem V Mini Project. Built with Python, Llama 3.2, a FAISS vector database, and a Streamlit frontend in a team of 3."
    },
    {
      id: "project-plant",
      keywords: [
        "plant health",
        "smart garden",
        "nodemcu",
        "soil moisture",
        "blynk project",
        "plant monitoring",
        "garden project"
      ],
      answer:
        "A plant health monitoring system using NodeMCU ESP8266, a soil moisture sensor, and a DHT11 sensor, with a Blynk mobile app for real-time environmental data. It was built as a Mini Project with a team of 3."
    },
    {
      id: "project-comments",
      keywords: [
        "comment generator",
        "student comment",
        "report card",
        "mistral",
        "teacher tool",
        "student report comments"
      ],
      answer:
        "A tool that helps teachers generate student report-card comments in different styles based on character traits, exporting results to Excel. Built with Python, Mistral-7B, and Streamlit. This was a Solo project and is now currently in use by the teachers of Deens Academy to generate personalized comments for their students."
    },
    {
      id: "project-boot",
      keywords: [
        "boot space",
        "vehicle",
        "quantumhacks project",
        "computer vision project",
        "boot space management",
        "car boot"
      ],
      answer:
        "Smart Boot Space Management System — helps drivers use their vehicle's boot space efficiently. Python backend, Streamlit frontend, computer vision for image processing. It was built in a team of 3  for QuantumHacks Hackathon 2024."
    },
    {
      id: "project-sign",
      keywords: [
        "sign language",
        "translator",
        "deaf",
        "mediapipe",
        "sign language project",
        "sign translator"
      ],
      answer:
        "Automated Sign Language Translator — converts text or audio to sign language and back, built for Smart India Hackathon 2024 finals. It uses Python with MediaPipe Hand Landmarker, HTML/CSS frontend, Flask backend. It built with a team of 6."
    },
    {
      id: "project-mental-health",
      keywords: [
        "mental health",
        "wellness",
        "flutter",
        "chromadb",
        "emotion recognition",
        "mental health assistant",
        "wellness assistant"
      ],
      answer:
        "Virtual Mental Health Assistant — a cross-platform Flutter app with a FastAPI backend combining conversational AI, emotion recognition and LLMs for supportive, context-aware conversations. Built with Flutter, FastAPI, ChromaDB, and Hugging Face Transformers. This is a Solo project."
    },
    {
      id: "contact",
      keywords: [
        "contact",
        "email",
        "phone",
        "reach",
        "linkedin",
        "connect",
        "resume",
        "hire",
        "contact details",
        "how to contact",
        "how can i reach her"
      ],
      answer:
        "You can reach her through the email and LinkedIn links in the Contact section at the bottom of the page. Her resume is also available from the button at the top of the page."
    },
    {
      id: "greeting",
      keywords: [
        "hi",
        "hello",
        "hey",
        "yo",
        "sup",
        "good morning",
        "good afternoon",
        "good evening"
      ],
      answer:
        "Hi! I can answer questions about " +
        NAME +
        "'s education, experience, skills, achievements, or projects — what would you like to know?"
    },
    {
      id: "thanks",
      keywords: [
        "thanks",
        "thank you",
        "thx",
        "cheers",
        "appreciate"
      ],
      answer:
        "You're welcome! Anything else you'd like to know about the portfolio?"
    }
  ];

  var STOPWORDS = new Set([
    "a", "an", "the", "is", "are", "was", "were",
    "do", "does", "did", "of", "in", "on", "at",
    "for", "to", "and", "or", "with", "what", "whats",
    "who", "which", "her", "she", "tell", "me", "about",
    "can", "you", "i", "please", "their", "there", "your",
    "this", "that", "it", "how", "any", "my", "would",
    "could", "like", "give", "show", "has", "have", "had",
    "was", "were", "where", "when", "why"
  ]);

  /* ---------------------------------------------------------
     Text processing
     --------------------------------------------------------- */
  function normalizeWord(word) {
    if (word.length > 5 && word.endsWith("ies")) {
      return word.slice(0, -3) + "y";
    }

    if (word.length > 4 && word.endsWith("ing")) {
      return word.slice(0, -3);
    }

    if (word.length > 4 && word.endsWith("ed")) {
      return word.slice(0, -2);
    }

    if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) {
      return word.slice(0, -1);
    }

    return word;
  }

  function tokenize(text) {
    return text
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter(function (word) {
        return word && !STOPWORDS.has(word);
      })
      .map(normalizeWord);
  }

  function containsPhrase(inputTokens, phraseTokens) {
    if (!phraseTokens.length || phraseTokens.length > inputTokens.length) {
      return false;
    }

    for (
      var start = 0;
      start <= inputTokens.length - phraseTokens.length;
      start++
    ) {
      var matches = true;

      for (var i = 0; i < phraseTokens.length; i++) {
        if (inputTokens[start + i] !== phraseTokens[i]) {
          matches = false;
          break;
        }
      }

      if (matches) return true;
    }

    return false;
  }

  /* ---------------------------------------------------------
     FAQ matching
     - Exact phrase matches receive a boost.
     - Specific keyword matches score higher than vague ones.
     - Weak matches return null, triggering the fallback.
     --------------------------------------------------------- */
  function bestMatch(input) {
    var inputTokens = tokenize(input);

    if (!inputTokens.length) return null;

    var greetingWords = new Set([
      "hi", "hello", "hey", "yo", "sup",
      "morning", "afternoon", "evening"
    ]);

    var thanksWords = new Set([
      "thank", "thanks", "thx", "cheer", "appreciate"
    ]);

    var meaningfulInput = inputTokens.filter(function (word) {
      return !greetingWords.has(word) && !thanksWords.has(word);
    });

    // Handle messages that are only greetings or thanks.
    if (!meaningfulInput.length) {
      if (
        inputTokens.some(function (word) {
          return thanksWords.has(word);
        })
      ) {
        return KB.find(function (entry) {
          return entry.id === "thanks";
        }) || null;
      }

      return KB.find(function (entry) {
        return entry.id === "greeting";
      }) || null;
    }

    var best = null;
    var bestScore = 0;

    KB.forEach(function (entry) {
      // Don't let greetings or thanks compete with real questions.
      if (entry.id === "greeting" || entry.id === "thanks") return;

      var entryBestScore = 0;

      entry.keywords.forEach(function (keyword) {
        var phraseTokens = tokenize(keyword);

        if (!phraseTokens.length) return;

        var matchedCount = phraseTokens.filter(function (phraseWord) {
          return inputTokens.some(function (inputWord) {
            return inputWord === phraseWord;
          });
        }).length;

        if (!matchedCount) return;

        var coverage = matchedCount / phraseTokens.length;
        var precision = matchedCount / inputTokens.length;
        var exactPhrase = containsPhrase(inputTokens, phraseTokens);

        var score =
          coverage * 0.65 +
          precision * 0.35;

        if (exactPhrase) score += 0.35;

        // A single generic word should not dominate the result.
        if (phraseTokens.length === 1) score *= 0.75;

        if (score > entryBestScore) {
          entryBestScore = score;
        }
      });

      if (entryBestScore > bestScore) {
        bestScore = entryBestScore;
        best = entry;
      }
    });

    // Adjust this threshold if testing shows too many or too few matches.
    return bestScore >= 0.48 ? best : null;
  }

  var FALLBACK =
    "You can reach out to Jiya for more details. Her contact details are at the bottom of the page.";

  var GREETING =
    "Hi, I'm " + NAME + "'s portfolio assistant. Ask me anything about her education, experience, skills, achievements or projects.";

  var TEASER_DELAY = 2200;
  var STORAGE_KEY = "portfolioChatbotTeaserSeen";

  var SUGGESTED_CHIPS = [
    { label: "Skills", q: "What are her technical skills?" },
    { label: "Projects", q: "Tell me about her projects" },
    { label: "Experience", q: "What is her work experience?" },
    { label: "Contact", q: "How do I contact her?" }
  ];

  /* ---------------------------------------------------------
     UI wiring
     --------------------------------------------------------- */
  function init() {
    var root = document.querySelector("[data-chatbot]");
    if (!root) return;

    var toggle = root.querySelector("[data-chatbot-toggle]");
    var closeBtn = root.querySelector("[data-chatbot-close]");
    var panel = root.querySelector("[data-chatbot-panel]");
    var messages = root.querySelector("[data-chatbot-messages]");
    var chips = root.querySelector("[data-chatbot-chips]");
    var form = root.querySelector("[data-chatbot-form]");
    var input = root.querySelector("[data-chatbot-input]");
    var teaser = root.querySelector("[data-chatbot-teaser]");
    var teaserText = root.querySelector("[data-chatbot-teaser-text]");
    var teaserOpenBtn = root.querySelector("[data-chatbot-teaser-open]");
    var teaserCloseBtn = root.querySelector("[data-chatbot-teaser-close]");

    // Stop safely if the expected chatbot markup is incomplete.
        // Stop safely if the expected chatbot markup is incomplete.
    if (
      !toggle ||
      !closeBtn ||
      !panel ||
      !messages ||
      !chips ||
      !form ||
      !input ||
      !teaser ||
      !teaserText ||
      !teaserOpenBtn ||
      !teaserCloseBtn
    ) {
      return;
    }

    var opened = false;
    var teaserTimer = null;

    function addMessage(text, from) {
      var bubble = document.createElement("p");
      bubble.className = "chatbot__msg chatbot__msg--" + from;
      bubble.textContent = text;
      messages.appendChild(bubble);
      messages.scrollTop = messages.scrollHeight;
      return bubble;
    }

    function addTyping() {
      var bubble = document.createElement("div");
      bubble.className = "chatbot__msg chatbot__msg--bot chatbot__msg--typing";

      var dot1 = document.createElement("span");
      var dot2 = document.createElement("span");
      var dot3 = document.createElement("span");

      dot1.className = "chatbot__dot";
      dot2.className = "chatbot__dot";
      dot3.className = "chatbot__dot";

      bubble.appendChild(dot1);
      bubble.appendChild(dot2);
      bubble.appendChild(dot3);

      messages.appendChild(bubble);
      messages.scrollTop = messages.scrollHeight;

      return bubble;
    }

    function respond(question) {
      var typing = addTyping();
      var delay = 250 + Math.random() * 180;

      window.setTimeout(function () {
        typing.remove();

        var match = bestMatch(question);
        addMessage(match ? match.answer : FALLBACK, "bot");
      }, delay);
    }

    function ask(question) {
      var cleanQuestion = question.trim();
      if (!cleanQuestion) return;

      addMessage(cleanQuestion, "user");
      respond(cleanQuestion);
    }

    function buildChips() {
      chips.innerHTML = "";

      SUGGESTED_CHIPS.forEach(function (item) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chatbot__chip";
        btn.textContent = item.label;

        btn.addEventListener("click", function () {
          ask(item.q);
        });

        chips.appendChild(btn);
      });
    }

        function seedGreeting(delay) {
      if (messages.children.length) return;
      window.setTimeout(function () {
        addMessage(GREETING, "bot");
        buildChips();
      }, delay);
    }

    function openPanel() {
      opened = true;
      root.setAttribute("data-open", "true");
      root.setAttribute("data-seen", "true");
      toggle.setAttribute("aria-expanded", "true");
      panel.hidden = false;
      window.requestAnimationFrame(function () {
        panel.setAttribute("data-visible", "true");
      });

      seedGreeting(200);
      hideTeaser();

      window.setTimeout(function () {
        input.focus();
      }, 250);
    }

    function closePanel() {
      opened = false;

      root.setAttribute("data-open", "false");
      toggle.setAttribute("aria-expanded", "false");
      panel.setAttribute("data-visible", "false");

      if (teaserTimer) {
        window.clearTimeout(teaserTimer);
        teaserTimer = null;
      }

      window.setTimeout(function () {
        if (!opened) panel.hidden = true;
      }, 300);
    }

        /* teaser bubble --------------------------------------- */
    function hideTeaser() {
      window.clearTimeout(teaserTimer);
      teaser.setAttribute("data-visible", "false");
      window.setTimeout(function () {
        teaser.hidden = true;
      }, 300);
    }

    function dismissTeaser() {
      hideTeaser();
      try {
        window.localStorage.setItem(STORAGE_KEY, "1");
      } catch (err) {
        /* storage unavailable — fine, teaser just reappears next visit */
      }
    }

        // The teaser message is hardcoded in the HTML and visible by
    // default — nothing has to run for it to appear. This only
    // hides it if the visitor already dismissed it on a past visit.
    function hideTeaserIfAlreadySeen() {
      teaser.hidden = false;
      teaser.setAttribute("data-visible", "true");
    }

    teaserOpenBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      dismissTeaser();
      openPanel();
    });

    teaserCloseBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      dismissTeaser();
    });

    toggle.addEventListener("click", function (event) {
      event.stopPropagation();
      dismissTeaser();
      if (opened) {
        closePanel();
      } else {
        openPanel();
      }
    });

    closeBtn.addEventListener("click", function (event) {
      event.stopPropagation();
      closePanel();
    });

    hideTeaserIfAlreadySeen();

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && opened) {
        closePanel();
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!opened) return;
      if (root.contains(event.target)) return;

      closePanel();
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var value = input.value.trim();
      if (!value) return;

      input.value = "";
      ask(value);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();