import { useChatStore } from "../store/useChatStore";

function ActiveTabSwitch() {
  const { activeTab, setActiveTab } = useChatStore();

  return (
    <div className="p-2 sm:p-3">
      <div className="flex rounded-xl bg-slate-800/40 p-1 gap-1">
        
        {/* Chats */}
        <button
          onClick={() => setActiveTab("chats")}
          className={`
            flex-1 py-2 text-sm sm:text-base font-medium rounded-lg
            transition-all duration-200
            ${
              activeTab === "chats"
                ? "bg-cyan-500/20 text-cyan-400"
                : "text-slate-400 hover:text-slate-200"
            }
          `}
        >
          Chats
        </button>

        {/* Contacts */}
        <button
          onClick={() => setActiveTab("contacts")}
          className={`
            flex-1 py-2 text-sm sm:text-base font-medium rounded-lg
            transition-all duration-200
            ${
              activeTab === "contacts"
                ? "bg-cyan-500/20 text-cyan-400"
                : "text-slate-400 hover:text-slate-200"
            }
          `}
        >
          Contacts
        </button>

      </div>
    </div>
  );
}

export default ActiveTabSwitch;
