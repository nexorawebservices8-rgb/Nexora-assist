
// ==========================================
// NEXORA ASSIST - VELORA FASHION
// Interactive Shopping Chatbot Demo
// ==========================================


// 1. ELEMENT REFERENCES

const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const messages = document.getElementById("messages");
const sendButton = document.getElementById("sendButton");
const clearChatButton = document.getElementById("clearChat");
const typingIndicator = document.getElementById("typingIndicator");

const suggestionButtons = document.querySelectorAll(".suggestion");

const STORE_URL =
  "https://nexorawebservices8-rgb.github.io/velora-fashion/";


// 2. VELORA PRODUCT CATALOGUE

const products = [
  {
    name: "Classic Beige Blazer",
    id: "product-classic-beige-blazer",
    category: "Women's Wear",
    price: 65,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800"
  },
  {
    name: "Modern Casual Jacket",
    id: "product-modern-casual-jacket",
    category: "Men's Wear",
    price: 78,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800"
  },
  {
    name: "Elegant Summer Dress",
    id: "product-elegant-summer-dress",
    category: "Women's Wear",
    price: 54,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800"
  },
  {
    name: "Everyday Sneakers",
    id: "product-everyday-sneakers",
    category: "Men's Wear",
    price: 89,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"
  },
  {
    name: "Minimal Leather Handbag",
    id: "product-minimal-leather-handbag",
    category: "Accessories",
    price: 72,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800"
  },
  {
    name: "Classic Wristwatch",
    id: "product-classic-wristwatch",
    category: "Accessories",
    price: 95,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"
  }
];


// 3. PRODUCT URL GENERATOR

function getProductUrl(product) {
  return `${STORE_URL}#${product.id}`;
}


// 4. WELCOME MESSAGE

const welcomeMessage = `Welcome to VELORA Fashion!

I'm your virtual shopping assistant. I can help you explore our collections, ask about products, find prices and get information about shopping with us.

What would you like to know today?`;


// 5. TIME FORMATTER

function getCurrentTime() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}


// 6. SCROLL TO LATEST MESSAGE

function scrollToBottom() {
  const chatArea = document.querySelector(".chat-area");

  if (chatArea) {
    chatArea.scrollTo({
      top: chatArea.scrollHeight,
      behavior: "smooth"
    });
  }
}


// 7. DISPLAY CHAT MESSAGES

function addMessage(text, sender) {
  const message = document.createElement("div");

  message.className = `message ${sender}-message`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = sender === "bot" ? "N" : "Y";

  const content = document.createElement("div");
  content.className = "message-content";

  const senderName = document.createElement("span");
  senderName.className = "sender";
  senderName.textContent =
    sender === "bot" ? "Nexora Assist" : "You";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  const time = document.createElement("span");
  time.className = "message-time";
  time.textContent = getCurrentTime();

  content.append(senderName, bubble, time);
  message.append(avatar, content);

  messages.appendChild(message);

  scrollToBottom();
}


// 8. PRODUCT FORMATTING

function formatProduct(product) {
  return `${product.name} — $${product.price.toFixed(2)}`;
}

function listProducts(items) {
  return items.map(formatProduct).join("\n");
}


// 9. FIND A PRODUCT BY NAME

function getProductByName(message) {
  const normalizedMessage = message.toLowerCase();

  return products.find(product =>
    normalizedMessage.includes(product.name.toLowerCase())
  );
}


// 10. FIND PRODUCTS TO DISPLAY

function getProductsToDisplay(message) {
  const text = message.toLowerCase();

  const exactProduct = getProductByName(text);

  if (exactProduct) {
    return [exactProduct];
  }

  if (/\b(women|woman|ladies|female)\b/.test(text)) {
    return products.filter(product =>
      product.category === "Women's Wear"
    );
  }

  if (/\b(men|man|male)\b/.test(text)) {
    return products.filter(product =>
      product.category === "Men's Wear"
    );
  }

  if (/\b(accessories|handbag|watch|wristwatch)\b/.test(text)) {
    return products.filter(product =>
      product.category === "Accessories"
    );
  }

  if (/\b(cheapest|lowest price)\b/.test(text)) {
    return [...products]
      .sort((a, b) => a.price - b.price)
      .slice(0, 3);
  }

  if (
    /\b(all products|show products|browse products|what products|what do you sell|catalogue|catalog|recommend|suggest|collection|latest|prices|price|cost|how much)\b/.test(text)
  ) {
    return products;
  }

  return [];
}


// 11. DISPLAY INTERACTIVE PRODUCT CARDS

function addProductCards(items) {
  if (!items.length) return;

  const grid = document.createElement("div");
  grid.className = "product-grid";

  items.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    // Product image
    const image = document.createElement("img");

    image.className = "product-image";
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    image.onerror = function() {
      this.style.display = "none";
    };

    // Product information
    const details = document.createElement("div");
    details.className = "product-details";

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.className = "product-name";
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `$${product.price.toFixed(2)}`;

    // DIRECT PRODUCT STORE LINK
    const link = document.createElement("a");

    link.className = "product-link";
    link.href = getProductUrl(product);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View in Store";

    details.append(
      category,
      name,
      price,
      link
    );

    card.append(image, details);
    grid.appendChild(card);
  });

  messages.appendChild(grid);

  scrollToBottom();
}


// 12. CHATBOT RESPONSE ENGINE

function getBotResponse(message) {
  const text = message.toLowerCase().trim();

  // Exact product enquiry
  const matchedProduct = getProductByName(text);

  if (matchedProduct) {
    return `${matchedProduct.name}

Category: ${matchedProduct.category}

Price: $${matchedProduct.price.toFixed(2)}

View this product directly in our store:
${getProductUrl(matchedProduct)}

Would you like to explore another product?`;
  }


  // Greetings
  if (/\b(hello|hi|hey|good morning|good afternoon)\b/.test(text)) {
    return "Hello! Welcome to VELORA Fashion. I can help you explore our products, compare prices and discover our collections. What are you looking for today?";
  }


  // Women's collection
  if (/\b(women|woman|ladies|female)\b/.test(text)) {
    const items = products.filter(product =>
      product.category === "Women's Wear"
    );

    return `Welcome to our Women's Wear collection!

Here are our available demonstration products:

${listProducts(items)}

Explore the collection:
${STORE_URL}`;
  }


  // Men's collection
  if (/\b(men|man|male)\b/.test(text)) {
    const items = products.filter(product =>
      product.category === "Men's Wear"
    );

    return `Explore our Men's Wear collection!

${listProducts(items)}

Visit our store:
${STORE_URL}`;
  }


  // Accessories
  if (/\b(accessories|handbag|watch|wristwatch)\b/.test(text)) {
    const items = products.filter(product =>
      product.category === "Accessories"
    );

    return `Here are our accessories:

${listProducts(items)}

Explore VELORA:
${STORE_URL}`;
  }


  // Cheapest products
  if (/\b(cheapest|lowest price)\b/.test(text)) {
    const cheapest = [...products]
      .sort((a, b) => a.price - b.price)
      .slice(0, 3);

    return `Here are three of our lowest-priced demonstration products:

${listProducts(cheapest)}

Visit our store:
${STORE_URL}`;
  }


  // All products
  if (
    /\b(all products|show products|browse products|what products|what do you sell|catalogue|catalog)\b/.test(text)
  ) {
    return `Welcome to the VELORA Fashion catalogue!

Here are our available demonstration products:

${listProducts(products)}

Browse the store:
${STORE_URL}`;
  }


  // Price enquiries
  if (/\b(price|prices|cost|how much|expensive)\b/.test(text)) {
    return `Here are the current demonstration prices:

${listProducts(products)}

All prices are displayed in USD.

Visit VELORA:
${STORE_URL}`;
  }


  // Recommendations
  if (/\b(recommend|recommendation|suggest|suggestion|looking for)\b/.test(text)) {
    return `I'd be happy to help you discover something.

Our collections include:

Women's Wear:
Classic Beige Blazer and Elegant Summer Dress.

Men's Wear:
Modern Casual Jacket and Everyday Sneakers.

Accessories:
Minimal Leather Handbag and Classic Wristwatch.

Which collection would you like to explore?`;
  }


  // Latest collection
  if (/\b(latest|new arrivals|new collection|collection)\b/.test(text)) {
    return `Explore the VELORA collections!

We currently have products across Women's Wear, Men's Wear and Accessories.

Visit our catalogue:
${STORE_URL}`;
  }


  // Delivery
  if (/\b(delivery|shipping|dispatch|deliver)\b/.test(text)) {
    return "Thank you for asking about delivery. VELORA's confirmed delivery locations, fees and estimated delivery times have not yet been added to this demonstration. Please contact the store for accurate information.";
  }


  // Returns and exchanges
  if (/\b(return|returns|exchange|refund|replace)\b/.test(text)) {
    return "VELORA's confirmed return and exchange policy has not yet been added to this demonstration. Please contact the store directly for assistance.";
  }


  // Contact support
  if (/\b(contact|support|human|representative|agent)\b/.test(text)) {
    return `You can visit the VELORA Fashion website to find its contact information:

${STORE_URL}

A human representative can assist with specific enquiries.`;
  }


  // Orders
  if (/\b(order|orders|buy|purchase|checkout)\b/.test(text)) {
    return `You can browse the VELORA catalogue and follow the store's shopping instructions here:

${STORE_URL}

This chatbot demonstration does not process real orders or payments.`;
  }


  // Thanks
  if (/\b(thank|thanks)\b/.test(text)) {
    return "You're welcome! Thank you for visiting VELORA Fashion. Let me know if there's anything else I can help you with.";
  }


  // Goodbye
  if (/\b(bye|goodbye|see you)\b/.test(text)) {
    return "Thank you for visiting VELORA Fashion. Have a wonderful day!";
  }


  // Default response
  return `I'm still learning about VELORA's products.

I can currently help you with:

• Product names
• Product prices
• Women's Wear
• Men's Wear
• Accessories
• Product recommendations
• General shopping information

Try asking me about a specific product!`;
}


// 13. TYPING INDICATOR

function showTyping() {
  typingIndicator.hidden = false;
  scrollToBottom();
}

function hideTyping() {
  typingIndicator.hidden = true;
}


// 14. SEND MESSAGE

function sendMessage(text) {
  const cleanMessage = text.trim();

  if (!cleanMessage || sendButton.disabled) return;

  addMessage(cleanMessage, "user");

  messageInput.value = "";
  sendButton.disabled = true;

  showTyping();

  const response = getBotResponse(cleanMessage);
  const matchingProducts = getProductsToDisplay(cleanMessage);

  setTimeout(() => {
    hideTyping();

    addMessage(response, "bot");

    if (matchingProducts.length > 0) {
      addProductCards(matchingProducts);
    }

    sendButton.disabled = false;
    messageInput.focus();

  }, 900);
}


// 15. FORM SUBMISSION

chatForm.addEventListener("submit", function(event) {
  event.preventDefault();

  sendMessage(messageInput.value);
});


// 16. SUGGESTED QUESTIONS

suggestionButtons.forEach(button => {
  button.addEventListener("click", function() {
    const question = button.dataset.message;

    sendMessage(question);
  });
});


// 17. CLEAR CONVERSATION

clearChatButton.addEventListener("click", function() {
  messages.innerHTML = "";

  hideTyping();

  addMessage(welcomeMessage, "bot");

  messageInput.value = "";
  sendButton.disabled = false;

  messageInput.focus();
});


// 18. INITIAL SETUP

messageInput.focus();
