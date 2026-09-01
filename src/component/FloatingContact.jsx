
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
  const [activeTab, setActiveTab] = useState("whatsapp");
  const [message, setMessage] = useState("");

  // =====================================================
  // WHATSAPP SETTINGS
  // =====================================================

  const phoneNumber = "8801685866059";

  const defaultWhatsappMessage =
    "Hello, I would like to know more about AIM ENTERPRISE.";

  // =====================================================
  // OPEN WHATSAPP
  // =====================================================

  const openWhatsApp = (customMessage = message) => {
    const finalMessage =
      customMessage.trim() || defaultWhatsappMessage;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      finalMessage
    )}`;

    // Open WhatsApp in the same tab
    window.location.href = url;
  };

  // =====================================================
  // CHATBOT RESPONSES
  // =====================================================

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! 👋 Welcome to AIM ENTERPRISE. How can we help you today?",
    },
  ]);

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
      return "For a quotation, please share your project requirements with our team. You can contact us directly through WhatsApp.";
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
  // AI CHAT SEND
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
      e.preventDefault();

      if (activeTab === "chat") {
        handleSend();
      } else {
        openWhatsApp();
      }
    }
  };

  // =====================================================
  // OPEN CONTACT POPUP
  // =====================================================

  const openContactPopup = (tab) => {
    setActiveTab(tab);
    setIsOpen(true);
  };

  return (
    <>
      {/* =====================================================
          CONTACT POPUP
      ===================================================== */}

      {isOpen && (
        <div
          className="
            fixed
            bottom-5
            right-5
            z-[100]
            w-[calc(100%-40px)]
            max-w-[390px]
            overflow-hidden
            rounded-2xl
            bg-white
            shadow-2xl
            ring-1
            ring-black/5
          "
        >
          {/* HEADER */}

          <div className="flex items-center justify-between bg-orange-500 px-5 py-4 text-white">

            <div className="flex items-center gap-3">

              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  bg-white
                  text-orange-500
                  shadow
                "
              >
                {activeTab === "whatsapp" ? (
                  <FaWhatsapp className="text-2xl text-green-500" />
                ) : (
                  <FaRobot className="text-xl" />
                )}
              </div>

              <div>
                <h3 className="font-bold">
                  AIM ENTERPRISE
                </h3>

                <p className="text-xs text-orange-100">
                  {activeTab === "whatsapp"
                    ? "WhatsApp Support"
                    : "Customer Support"}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close contact"
              className="
                rounded-full
                p-2
                transition
                hover:bg-orange-600
              "
            >
              <FaTimes />
            </button>
          </div>

          {/* TABS */}

          <div className="flex border-b bg-white">

            {/* AI CHAT */}

            <button
              onClick={() => setActiveTab("chat")}
              className={`
                flex
                flex-1
                items-center
                justify-center
                gap-2
                py-3
                text-sm
                font-semibold
                transition
                ${
                  activeTab === "chat"
                    ? "border-b-2 border-orange-500 text-orange-500"
                    : "text-gray-500 hover:text-orange-500"
                }
              `}
            >
              <FaComments />
              AI Chat
            </button>

            {/* WHATSAPP */}

            <button
              onClick={() => setActiveTab("whatsapp")}
              className={`
                flex
                flex-1
                items-center
                justify-center
                gap-2
                py-3
                text-sm
                font-semibold
                transition
                ${
                  activeTab === "whatsapp"
                    ? "border-b-2 border-green-500 text-green-500"
                    : "text-gray-500 hover:text-green-500"
                }
              `}
            >
              <FaWhatsapp className="text-lg" />
              WhatsApp
            </button>
          </div>

          {/* =====================================================
              WHATSAPP TAB
          ===================================================== */}

          {activeTab === "whatsapp" && (
            <div className="bg-[#efeae2]">

              {/* WhatsApp Header */}

              <div className="flex items-center gap-3 bg-[#075e54] px-4 py-3 text-white">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
                  <FaWhatsapp className="text-xl text-green-600" />
                </div>

                <div>
                  <p className="text-sm font-semibold">
                    AIM ENTERPRISE
                  </p>

                  {/* <p className="text-xs text-green-100">
                    Typically replies instantly
                  </p> */}
                </div>

              </div>

              {/* Chat Area */}

              <div
                className="
                  relative
                  h-[320px]
                  overflow-y-auto
                  px-4
                  py-5
                "
              >

                <div className="mb-5 flex justify-center">
                  <span className="rounded-md bg-white/80 px-3 py-1 text-[10px] text-gray-500 shadow-sm">
                    TODAY
                  </span>
                </div>

                <div className="mb-4 flex justify-start">

                  <div
                    className="
                      relative
                      max-w-[82%]
                      rounded-lg
                      rounded-tl-none
                      bg-white
                      px-4
                      py-3
                      text-sm
                      text-gray-700
                      shadow-sm
                    "
                  >
                    <p>Hello! 👋</p>

                    <p className="mt-1">
                      Welcome to <b>AIM ENTERPRISE</b>.
                    </p>

                    <p className="mt-1">
                      How can we help you today?
                    </p>

                    <div className="mt-1 text-right text-[10px] text-gray-400">
                      Now
                    </div>
                  </div>

                </div>

                {/* Quick Options */}

                <div className="mt-5 flex flex-col gap-2">

                  <button
                    onClick={() =>
                      setMessage(
                        "Hello, I need a quotation from AIM ENTERPRISE."
                      )
                    }
                    className="
                      w-fit
                      rounded-full
                      border
                      border-green-500
                      bg-white
                      px-4
                      py-2
                      text-xs
                      font-medium
                      text-green-600
                      transition
                      hover:bg-green-50
                    "
                  >
                    📋 I need a quotation
                  </button>

                  <button
                    onClick={() =>
                      setMessage(
                        "Hello, I would like to know about your services."
                      )
                    }
                    className="
                      w-fit
                      rounded-full
                      border
                      border-green-500
                      bg-white
                      px-4
                      py-2
                      text-xs
                      font-medium
                      text-green-600
                      transition
                      hover:bg-green-50
                    "
                  >
                    🏗️ Your services
                  </button>

                  <button
                    onClick={() =>
                      setMessage(
                        "Hello, I would like to contact AIM ENTERPRISE."
                      )
                    }
                    className="
                      w-fit
                      rounded-full
                      border
                      border-green-500
                      bg-white
                      px-4
                      py-2
                      text-xs
                      font-medium
                      text-green-600
                      transition
                      hover:bg-green-50
                    "
                  >
                    📞 Contact your team
                  </button>

                </div>

              </div>

              {/* WhatsApp Input */}

              <div className="border-t bg-[#f0f2f5] p-3">

                <div className="flex items-center gap-2">

                  <input
                    type="text"
                    value={message}
                    onChange={(e) =>
                      setMessage(e.target.value)
                    }
                    onKeyDown={handleKeyDown}
                    placeholder="Type a message..."
                    className="
                      min-w-0
                      flex-1
                      rounded-full
                      border
                      border-gray-200
                      bg-white
                      px-4
                      py-3
                      text-sm
                      outline-none
                      transition
                      focus:border-green-500
                    "
                  />

                  <button
                    onClick={() => openWhatsApp()}
                    aria-label="Send WhatsApp message"
                    className="
                      flex
                      h-11
                      w-11
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-green-500
                      text-white
                      shadow-md
                      transition
                      hover:scale-105
                      hover:bg-green-600
                    "
                  >
                    <FaPaperPlane className="text-sm" />
                  </button>

                </div>

                <p className="mt-2 text-center text-[10px] text-gray-400">
                  Messages will be sent through WhatsApp
                </p>

              </div>
            </div>
          )}

          {/* =====================================================
              AI CHAT TAB
          ===================================================== */}

          {activeTab === "chat" && (
            <>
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
                      className={`
                        max-w-[80%]
                        rounded-2xl
                        px-4
                        py-3
                        text-sm
                        ${
                          msg.sender === "user"
                            ? "rounded-br-none bg-orange-500 text-white"
                            : "rounded-bl-none bg-white text-gray-700 shadow"
                        }
                      `}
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
                  className="
                    whitespace-nowrap
                    rounded-full
                    border
                    px-3
                    py-1
                    text-xs
                    text-gray-600
                    hover:border-orange-500
                    hover:text-orange-500
                  "
                >
                  Services
                </button>

                <button
                  onClick={() =>
                    setMessage("I need a quotation")
                  }
                  className="
                    whitespace-nowrap
                    rounded-full
                    border
                    px-3
                    py-1
                    text-xs
                    text-gray-600
                    hover:border-orange-500
                    hover:text-orange-500
                  "
                >
                  Quotation
                </button>

                <button
                  onClick={() =>
                    setMessage("How can I contact you?")
                  }
                  className="
                    whitespace-nowrap
                    rounded-full
                    border
                    px-3
                    py-1
                    text-xs
                    text-gray-600
                    hover:border-orange-500
                    hover:text-orange-500
                  "
                >
                  Contact
                </button>

              </div>

              {/* AI Input */}

              <div className="flex items-center gap-2 border-t bg-white p-3">

                <input
                  type="text"
                  value={message}
                  onChange={(e) =>
                    setMessage(e.target.value)
                  }
                  onKeyDown={handleKeyDown}
                  placeholder="Type your message..."
                  className="
                    flex-1
                    rounded-full
                    border
                    px-4
                    py-2
                    text-sm
                    outline-none
                    focus:border-orange-500
                  "
                />

                <button
                  onClick={handleSend}
                  aria-label="Send message"
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    bg-orange-500
                    text-white
                    transition
                    hover:bg-orange-600
                  "
                >
                  <FaPaperPlane className="text-sm" />
                </button>

              </div>
            </>
          )}
        </div>
      )}

{/* =====================================================
    FLOATING AI CHAT BUTTON
===================================================== */}

{!isOpen && (
  <div className="fixed bottom-6 right-6 z-[90]">
    <button
      onClick={() => openContactPopup("chat")}
      aria-label="Open AI Chat"
      className="
        relative
        flex
        h-16
        w-16
        items-center
        justify-center
        rounded-full
        bg-orange-500
        text-white
        shadow-xl
        transition-all
        duration-300
        hover:scale-110
        hover:bg-orange-600
      "
    >
      <FaComments className="text-2xl" />

      {/* Notification Dot */}
      <span
        className="
          absolute
          right-0
          top-0
          h-4
          w-4
          rounded-full
          border-2
          border-white
          bg-green-500
        "
      />
    </button>
  </div>
)}

    </>
  );
};

export default FloatingContact;
