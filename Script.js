// ===================================
// COMMERCE IA - Assistant intelligent
// ===================================

document.addEventListener("DOMContentLoaded", () => {
  const chatForm = document.querySelector("#chat-form");
  const chatInput = document.querySelector("#chat-input");
  const chatMessages = document.querySelector("#chat-messages");

  if (!chatForm || !chatInput || !chatMessages) {
    console.error("Les éléments du chat sont introuvables.");
    return;
  }

  function addMessage(message, sender) {
    const bubble = document.createElement("div");
    bubble.className = `message ${sender}`;
    bubble.textContent = message;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getAIResponse(message) {
    const text = message.toLowerCase();

    if (text.includes("bonjour") || text.includes("salut")) {
      return "Bonjour et bienvenue sur COMMERCE IA ! Comment puis-je vous aider aujourd'hui ?";
    }

    if (text.includes("prix") || text.includes("coût")) {
      return "Je peux vous aider à présenter vos prix. Quel produit souhaitez-vous vendre ?";
    }

    if (text.includes("vente") || text.includes("vendre")) {
      return "Pour améliorer vos ventes, présentez clairement votre produit, ses avantages et son prix.";
    }

    if (text.includes("client")) {
      return "Pour attirer des clients, identifiez leurs besoins et proposez une solution adaptée.";
    }

    if (text.includes("commande")) {
      return "Pour une commande, indiquez le produit, la quantité et les coordonnées nécessaires.";
    }

    return "Merci pour votre message ! Pouvez-vous préciser votre besoin commercial pour que je puisse mieux vous aider ?";
  }

  chatForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message) return;

    addMessage(message, "user");
    chatInput.value = "";

    setTimeout(() => {
      addMessage(getAIResponse(message), "bot");
    }, 500);
  });
});
