
import { useState } from "react";
import {
  FaWhatsapp,
  FaComments,
  FaTimes,
  FaPaperPlane,
  FaRobot,
} from "react-icons/fa";

const FloatingContact = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("chat");
  const [message, setMessage] = useState("");

  // Chat messages
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! 👋 Welcome to AIM ENTERPRISE. How can we help you today?",
    },
  ]);

  // =====================================================
  // WHATSAPP SETTINGS
  // =====================================================

  const phoneNumber = "8801685866059";

  const whatsappMessage =
    "Hello, I would like to know more about AIM ENTERPRISE.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  // =====================================================
  // CHATBOT RESPONSES
  // =====================================================

  const getBotResponse = (text) => {
    const input = text.toLowerCase();

    if (
      input.includes("hello") ||
      input.includes("hi") ||
      input.includes("hey")
    ) {
      return "Hello! 👋 Welcome to AIM ENTERPRISE. How can I help you today?";
    }

    if (
      input.includes("service") ||
      input.includes("services")
    ) {
      return "AIM ENTERPRISE provides Building Construction, Road & Bridge Construction, Renovation, Interior Design, Maintenance, Project Planning, and Supply Services.";
    }

    if (
      input.includes("project") ||
      input.includes("projects")
    ) {
      return "AIM ENTERPRISE works on residential, commercial, industrial, infrastructure, and government projects.";
    }

    if (
      input.includes("quotation") ||
      input.includes("quote") ||
      input.includes("price") ||
      input.includes("cost")
    ) {
      return "For a quotation, please share your project requirements with our team. You can also contact us directly through WhatsApp.";
    }

    if (
      input.includes("supplier") ||
      input.includes("supply")
    ) {
      return "AIM ENTERPRISE provides various supply services, including IT, construction, medical, and other materials.";
    }

    if (
      input.includes("contact") ||
      input.includes("phone") ||
      input.includes("number")
    ) {
      return "You can contact AIM ENTERPRISE through the Contact section of our website or directly through WhatsApp.";
    }

    if (
      input.includes("location") ||
      input.includes("address")
    ) {
      return "Please check our Contact section for our latest office location and contact information.";
    }

    return "Thank you for contacting AIM ENTERPRISE. For detailed information about your requirements, please contact our team through WhatsApp.";
  };

  // =====================================================
  // SEND CHAT MESSAGE
  // =====================================================

  const handleSend = () => {
    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    const botResponse = getBotResponse(message);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: botResponse,
        },
      ]);
    }, 500);

    setMessage("");
  };

  // =====================================================
  // ENTER KEY
  // =====================================================

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <>
      {/* =================================================
          CHAT WINDOW
      ================================================= */}

      {isOpen && (
        <div className="fixed bottom-6 right-6 z-[100] w-[calc(100%-32px)] max-w-[380px] overflow-hidden rounded-2xl bg-white shadow-2xl">

          {/* HEADER */}

          <div className="flex items-center justify-between bg-orange-500 px-5 py-4 text-white">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-orange-500">
                <FaRobot />
              </div>

              <div>
                <h3 className="font-bold">
                  AIM ENTERPRISE
                </h3>

                <p className="text-xs text-orange-100">
                  Customer Support
                </p>
              </div>

            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-2 transition hover:bg-orange-600"
            >
              <FaTimes />
            </button>

          </div>

          {/* =================================================
              TABS
          ================================================= */}

          <div className="flex border-b bg-white">

            {/* AI CHAT */}

            <button
              onClick={() => setActiveTab("chat")}
              className={`flex flex-1 items-center justify-center gap-2 py-3 text-sm font-semibold transition ${
                activeTab === "chat"
                  ? "border-b-2 border-orange-500 text-orange-500"
                  : "text-gray-500 hover:text-orange-500"
              }`}
            >
              <FaComments />
              AI Chat
            </button>

            {/* WHATSAPP */}

            <button
              onClick={() => setActiveTab("whatsapp")}
              className={`flex flex-1 items-center justify-center gap-2 py-3 text-sm font-semibold transition ${
                activeTab === "whatsapp"
                  ? "border-b-2 border-green-500 text-green-500"
                  : "text-gray-500 hover:text-green-500"
              }`}
            >
              <FaWhatsapp className="text-lg" />
              WhatsApp
            </button>

          </div>

          {/* =================================================
              AI CHAT TAB
          ================================================= */}

          {activeTab === "chat" && (
            <>
              {/* Messages */}

              <div className="h-[320px] space-y-3 overflow-y-auto bg-gray-50 p-4">

                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${
                      msg.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >

                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                        msg.sender === "user"
                          ? "rounded-br-none bg-orange-500 text-white"
                          : "rounded-bl-none bg-white text-gray-700 shadow"
                      }`}
                    >
                      {msg.text}
                    </div>

                  </div>
                ))}

              </div>

              {/* Quick Questions */}

              <div className="flex gap-2 overflow-x-auto border-t bg-white px-3 py-2">

                <button
                  onClick={() =>
                    setMessage("What services do you provide?")
                  }
                  className="whitespace-nowrap rounded-full border px-3 py-1 text-xs text-gray-600 hover:border-orange-500 hover:text-orange-500"
                >
                  Services
                </button>

                <button
                  onClick={() =>
                    setMessage("I need a quotation")
                  }
                  className="whitespace-nowrap rounded-full border px-3 py-1 text-xs text-gray-600 hover:border-orange-500 hover:text-orange-500"
                >
                  Quotation
                </button>

                <button
                  onClick={() =>
                    setMessage("How can I contact you?")
                  }
                  className="whitespace-nowrap rounded-full border px-3 py-1 text-xs text-gray-600 hover:border-orange-500 hover:text-orange-500"
                >
                  Contact
                </button>

              </div>

              {/* Input */}

              <div className="flex items-center gap-2 border-t bg-white p-3">

                <input
                  type="text"
                  value={message}
                  onChange={(e) =>
                    setMessage(e.target.value)
                  }
                  onKeyDown={handleKeyDown}
                  placeholder="Type your message..."
                  className="flex-1 rounded-full border px-4 py-2 text-sm outline-none focus:border-orange-500"
                />

                <button
                  onClick={handleSend}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-white transition hover:bg-orange-600"
                >
                  <FaPaperPlane className="text-sm" />
                </button>

              </div>
            </>
          )}

          {/* =================================================
              WHATSAPP TAB
          ================================================= */}

          {activeTab === "whatsapp" && (
            <div className="flex h-[400px] flex-col items-center justify-center bg-gray-50 px-6 text-center">

              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-500 text-white shadow-lg">
                <FaWhatsapp className="text-4xl" />
              </div>

              <h3 className="text-xl font-bold text-gray-800">
                Chat on WhatsApp
              </h3>

              <p className="mt-2 max-w-[280px] text-sm leading-6 text-gray-500">
                Have a project in mind? Contact the AIM
                ENTERPRISE team directly through WhatsApp.
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center gap-2 rounded-full bg-green-500 px-6 py-3 font-semibold text-white shadow-md transition hover:scale-105 hover:bg-green-600"
              >
                <FaWhatsapp className="text-xl" />
                Start WhatsApp Chat
              </a>

              <p className="mt-4 text-xs text-gray-400">
                We will respond as soon as possible.
              </p>

            </div>
          )}

        </div>
      )}

      {/* =================================================
          FLOATING BUTTON
      ================================================= */}

      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open contact"
          className="fixed bottom-6 right-6 z-[90] flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-white shadow-xl transition-all duration-300 hover:scale-110 hover:bg-orange-600"
        >
          <FaComments className="text-2xl" />

          {/* Notification Dot */}

          <span className="absolute right-0 top-0 h-4 w-4 rounded-full border-2 border-white bg-green-500"></span>
        </button>
      )}
    </>
  );
};

export default FloatingContact;
