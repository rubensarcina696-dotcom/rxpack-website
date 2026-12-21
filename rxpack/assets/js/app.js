document.addEventListener("DOMContentLoaded", () => {
  /* ----------------------------------------
     1. Menu di navigazione mobile (Hamburger)
     ---------------------------------------- */
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /* ----------------------------------------
     2. Modale Schede Tecniche (Pagina Prodotti)
     ---------------------------------------- */
  const productSpecs = {
    pmdi: {
      badge: "INALAZIONE",
      title: "Valvole Dosatrici pMDI",
      desc: "Progettate per terapie asma e BPCO con elevata uniformità di dose e controllo qualità in linea al 100%.",
      specs: [
        "Camere di dosaggio disponibili: da 25 µl a 100 µl",
        "Compatibilità propellenti: HFA-134a, HFA-227ea e alternative a basso GWP",
        "Produzione in camera bianca certificata ISO Classe 7 e 8",
        "Documentazione DMF completa e conformità Farmacopea Europea"
      ]
    },
    nasale: {
      badge: "NASALE",
      title: "Pompe Spray Nasali",
      desc: "Attuatori ad alta precisione per somministrazione nasale locale o sistemica, anche in versione senza conservanti.",
      specs: [
        "Volumi di erogazione: da 50 µl a 140 µl",
        "Modello NP-100 Preservative-Free con barriera microbiologica integrata",
        "Design ergonomico per un'erogazione ripetibile e costante",
        "Supporto per studi su estraibili e rilasciabili"
      ]
    },
    orale: {
      badge: "ORALE E TOPICO",
      title: "Erogatori Orali e Dermici",
      desc: "Pompe spray orali con sigillo di garanzia e applicatori topici dosati per la massima sicurezza d'uso.",
      specs: [
        "Sistemi antimanomissione e cappucci protettivi dedicati",
        "Elevata ripetibilità della dose per formulazioni liquide o viscose",
        "Componenti stampati su misura per esigenze specifiche di formulazione",
        "Assistenza regolatoria dedicata per ogni famiglia di prodotto"
      ]
    }
  };

  const modal = document.getElementById("spec-modal");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalSpecs = document.getElementById("modal-specs");
  const modalClose = document.getElementById("modal-close");

  document.querySelectorAll("[data-product]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-product");
      const info = productSpecs[key];
      if (!info || !modal) return;

      modalBadge.textContent = info.badge;
      modalTitle.textContent = info.title;
      modalDesc.textContent = info.desc;
      modalSpecs.innerHTML = info.specs.map((item) => `<li>${item}</li>`).join("");
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
  }

  /* ----------------------------------------
     3. Modulo Lead + Chat AI (Pagina Assistente AI)
     ---------------------------------------- */
  const leadForm = document.getElementById("ai-lead-form");
  const leadStatus = document.getElementById("lead-status");
  const chatForm = document.getElementById("ai-chat-form");
  const chatInput = document.getElementById("ai-chat-input");
  const chatWindow = document.getElementById("ai-chat-window");
  const crmBanner = document.getElementById("crm-summary-banner");

  if (leadForm && leadStatus) {
    leadForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = document.getElementById("ai-nome").value.trim();
      const azienda = document.getElementById("ai-azienda").value.trim();
      leadStatus.innerHTML = `<strong>Scheda registrata su 4sales:</strong> Benvenuto ${nome} (${azienda}). La chat con l'Assistente Tecnico AI è attiva.`;
      leadStatus.hidden = false;
      if (chatInput) chatInput.focus();
    });
  }

  const getAiReply = (query) => {
    const q = query.toLowerCase();
    if (q.includes("nasal") || q.includes("100") || q.includes("spray")) {
      return {
        text: "In base alla documentazione tecnica approvata RXPack, la pompa nasale <strong>NP-100 Preservative-Free</strong> eroga 100 µl per attivazione con barriera microbiologica integrata.",
        interest: "Spray Nasale 100 µl"
      };
    }
    if (q.includes("pmdi") || q.includes("valvol") || q.includes("inalaz") || q.includes("asma")) {
      return {
        text: "Le <strong>Valvole Dosatrici pMDI</strong> offrono camere da 25 µl a 100 µl, compatibili con HFA-134a, HFA-227ea e nuovi propellenti a basso GWP.",
        interest: "Valvole Dosatrici pMDI"
      };
    }
    if (q.includes("oral") || q.includes("dermic") || q.includes("topic")) {
      return {
        text: "Gli <strong>Erogatori Orali e Dermici</strong> sono disponibili con sigillo di garanzia e progettati per la massima ripetibilità della dose.",
        interest: "Erogatori Orali e Dermici"
      };
    }
    return {
      text: "Posso aiutarti a consultare le specifiche approvate su valvole dosatrici pMDI, pompe spray nasali ed erogatori orali/dermici.",
      interest: "Richiesta tecnica generale"
    };
  };

  if (chatForm && chatInput && chatWindow) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;

      const userBubble = document.createElement("div");
      userBubble.className = "chat-bubble chat-user";
      userBubble.textContent = text;
      chatWindow.appendChild(userBubble);

      const reply = getAiReply(text);
      const botBubble = document.createElement("div");
      botBubble.className = "chat-bubble chat-bot";
      botBubble.innerHTML = `<strong>Assistente AI RXPack:</strong> ${reply.text}<em>Per valutare la soluzione più adatta alle esigenze del suo progetto, desidera essere messo in contatto con un nostro specialista?</em>`;
      chatWindow.appendChild(botBubble);

      if (crmBanner) {
        crmBanner.innerHTML = `<strong>Sintesi Automatica 4sales:</strong> Lead azienda creato (Provenienza: Assistente AI) • Interesse: ${reply.interest} • Attività di follow-up commerciale creata.`;
      }

      chatInput.value = "";
      chatWindow.scrollTop = chatWindow.scrollHeight;
    });
  }

  /* ----------------------------------------
     4. Modulo Richiesta Commerciale (Pagina Contatti)
     ---------------------------------------- */
  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");

  if (contactForm && contactStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = document.getElementById("c-nome").value.trim();
      const azienda = document.getElementById("c-azienda").value.trim();
      contactStatus.innerHTML = `<strong>Richiesta inviata:</strong> Grazie ${nome} (${azienda}). Il tuo contatto è stato registrato nel CRM 4sales e verrai ricontattato dal team RXPack.`;
      contactStatus.hidden = false;
      contactForm.reset();
    });
  }
});
