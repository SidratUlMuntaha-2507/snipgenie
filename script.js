
            
// Page navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
    
    // Update active nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });
    
    // Find and activate the corresponding nav link
    const navLinks = document.querySelectorAll('.nav-links a');
    for (let link of navLinks) {
        if (link.textContent.toLowerCase().includes(pageId) || 
            (pageId === 'home' && link.textContent === 'Home')) {
            link.classList.add('active');
            break;
        }
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}
// Dark mode functionality
const toggle = document.getElementById('dark-mode-toggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Check for saved user preference or OS preference
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
  document.body.setAttribute('data-theme', 'dark');
  toggle.checked = true;
}

// Listen for toggle changes
toggle.addEventListener('change', function() {
  if (this.checked) {
    document.body.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.body.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
  }
});

// Watch for OS theme changes
prefersDarkScheme.addListener(e => {
  if (!localStorage.getItem('theme')) {
    if (e.matches) {
      document.body.setAttribute('data-theme', 'dark');
      toggle.checked = true;
    } else {
      document.body.removeAttribute('data-theme');
      toggle.checked = false;
    }
  }
});
// Slider functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.slider-dot');

function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function goToSlide(n) {
    showSlide(n);
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

// Auto-advance slides every 5 seconds
setInterval(nextSlide, 5000);

// Filter snippets by category
function filterSnippets(category) {
    const snippets = document.querySelectorAll('.snippet-card');
    const tabs = document.querySelectorAll('.category-tab');
    
    // Update active tab
    tabs.forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter snippets
    snippets.forEach(snippet => {
        if (category === 'all' || snippet.dataset.category === category) {
            snippet.style.display = 'block';
        } else {
            snippet.style.display = 'none';
        }
    });
}

// Form submissions
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    this.reset();
    showPage('home');
});

document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Account created successfully! Welcome to CodeSnippets.');
    this.reset();
    showPage('home');
});

document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Logged in successfully!');
    this.reset();
    showPage('home');
});

document.getElementById('snippet-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Snippet submitted successfully! Thank you for your contribution.');
    this.reset();
    showPage('home');
});

// Copy functionality
document.querySelectorAll('.actions button:first-child').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const snippet = e.target.closest('.snippet-card').querySelector('.card-body').textContent;
        navigator.clipboard.writeText(snippet.trim());
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i>';
        setTimeout(() => {
            btn.innerHTML = originalHTML;
        }, 2000);
    });
});

// Chatbot functionality
// Enhanced Chatbot Functionality
document.addEventListener('DOMContentLoaded', function() {
  // Chatbot UI Toggle
  const chatbotToggle = document.getElementById('chatbot-toggle');
  const chatbotContainer = document.getElementById('chatbot-container');
  const chatbotClose = document.getElementById('chatbot-close');
  
  chatbotToggle.addEventListener('click', function() {
    chatbotContainer.classList.toggle('active');
  });
  
  chatbotClose.addEventListener('click', function() {
    chatbotContainer.classList.remove('active');
  });

  // Chatbot Core Functionality
  const chatInput = document.getElementById('chatbot-input-field');
  const chatSend = document.getElementById('chatbot-send');
  const chatMessages = document.getElementById('chatbot-messages');

  // Add message to chat
  function addMessage(text, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(isUser ? 'user-message' : 'bot-message');
    
    // Check if message contains code blocks
    if (text.includes('```')) {
      const parts = text.split('```');
      parts.forEach((part, index) => {
        if (index % 2 === 1) {
          // Code block
          const codeBlock = document.createElement('pre');
          codeBlock.classList.add('code-block');
          codeBlock.textContent = part;
          messageDiv.appendChild(codeBlock);
        } else if (part.trim() !== '') {
          // Regular text
          messageDiv.innerHTML += `<p>${part}</p>`;
        }
      });
    } else {
      messageDiv.innerHTML = `<p>${text}</p>`;
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Show typing indicator
  function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.classList.add('message', 'bot-message', 'typing-indicator');
    typingDiv.id = 'typing-indicator';
    typingDiv.innerHTML = `
      <span></span>
      <span></span>
      <span></span>
    `;
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Hide typing indicator
  function hideTypingIndicator() {
    const typing = document.getElementById('typing-indicator');
    if (typing) typing.remove();
  }

  // Analyze code for bugs
  function analyzeCode(code, language) {
    // In a real implementation, this would call an AI API
    // This is a simulation with common bug patterns
    
    const issues = [];
    
    // JavaScript/Node.js analysis
    if (language === 'javascript' || language === 'nodejs') {
      if (code.includes('==') && !code.includes('===')) {
        issues.push({
          type: 'warning',
          message: 'Using loose equality (==) instead of strict equality (===)',
          fix: 'Replace == with === for type-safe comparison'
        });
      }
      
      if (code.includes('.then(') && !code.includes('.catch(')) {
        issues.push({
          type: 'error',
          message: 'Promise missing error handling (.catch())',
          fix: 'Add .catch() to handle potential errors'
        });
      }
      
      if (code.includes('var ')) {
        issues.push({
          type: 'suggestion',
          message: 'Using var instead of let/const',
          fix: 'Consider using let or const for block scoping'
        });
      }
    }
    
    // Python analysis
    if (language === 'python') {
      if (code.includes('except:')) {
        issues.push({
          type: 'warning',
          message: 'Bare except clause',
          fix: 'Specify exception types to catch (e.g., except ValueError:)'
        });
      }
      
      if (code.includes(' mutable default argument')) {
        issues.push({
          type: 'error',
          message: 'Mutable default argument',
          fix: 'Replace with None and initialize inside function'
        });
      }
    }
    
    // HTML analysis
    if (language === 'html') {
      if (code.includes('<img ') && !code.includes('alt=')) {
        issues.push({
          type: 'warning',
          message: 'Image missing alt text',
          fix: 'Add alt attribute for accessibility'
        });
      }
    }
    
    // CSS analysis
    if (language === 'css') {
      if (code.includes('!important')) {
        issues.push({
          type: 'suggestion',
          message: 'Overuse of !important',
          fix: 'Refactor CSS specificity instead'
        });
      }
    }
    
    return issues.length > 0 ? issues : null;
  }

  // Find relevant snippets from database
  function findSnippets(query, language = null) {
    // In a real app, this would search your database
    // This is a mock implementation
    
    const mockSnippets = {
      'javascript': [
        {
          title: 'Array Methods',
          code: 'const nums = [1,2,3];\nconst doubled = nums.map(n => n*2);\nconst evens = nums.filter(n => n%2===0);',
          tags: ['arrays', 'es6']
        },
        {
          title: 'Promise Handling',
          code: 'fetch(url)\n  .then(res => res.json())\n  .catch(err => console.error(err));',
          tags: ['async', 'fetch']
        }
      ],
      'python': [
        {
          title: 'List Comprehension',
          code: 'squares = [x**2 for x in range(10)]\nevens = [x for x in range(20) if x%2==0]',
          tags: ['lists', 'comprehension']
        }
      ]
      // Add more mock snippets for other languages...
    };
    
    const results = [];
    const searchTerms = query.toLowerCase().split(' ');
    
    // Search in specified language or all languages
    const languagesToSearch = language ? [language] : Object.keys(mockSnippets);
    
    languagesToSearch.forEach(lang => {
      mockSnippets[lang]?.forEach(snippet => {
        const snippetText = (snippet.title + ' ' + snippet.code + ' ' + snippet.tags.join(' ')).toLowerCase();
        if (searchTerms.some(term => snippetText.includes(term))) {
          results.push({
            language: lang,
            ...snippet
          });
        }
      });
    });
    
    return results.slice(0, 3); // Return top 3 results
  }

  // Generate AI response
  async function getAIResponse(userMessage) {
    showTypingIndicator();
    
    // Check if message contains code to analyze
    const codeBlockRegex = /```(\w*)\n([\s\S]*?)```/;
    const codeMatch = userMessage.match(codeBlockRegex);
    
    if (codeMatch) {
      const language = codeMatch[1] || 'javascript';
      const code = codeMatch[2];
      
      // Analyze the code
      const issues = analyzeCode(code, language);
      
      if (issues) {
        let response = `🔍 Found ${issues.length} potential ${issues.length === 1 ? 'issue' : 'issues'} in your ${language} code:\n\n`;
        
        issues.forEach((issue, i) => {
          response += `${i+1}. ${issue.type === 'error' ? '❌' : issue.type === 'warning' ? '⚠️' : '💡'} ${issue.message}\n`;
          response += `   Fix: ${issue.fix}\n\n`;
        });
        
        response += `💡 Need more help with any of these?`;
        return response;
      } else {
        return `✅ No obvious issues found in your ${language} code. It looks clean!`;
      }
    }
    
    // Check if user wants to find snippets
    if (userMessage.toLowerCase().includes('find') || 
        userMessage.toLowerCase().includes('search') ||
        userMessage.toLowerCase().includes('example')) {
      
      // Extract language if specified
      let language = null;
      const languages = ['javascript', 'python', 'html', 'css', 'react', 'nodejs'];
      languages.forEach(lang => {
        if (userMessage.toLowerCase().includes(lang)) {
          language = lang;
        }
      });
      
      // Extract the actual query
      const query = userMessage.replace(/find|search|example/gi, '').trim();
      
      const snippets = findSnippets(query, language);
      
      if (snippets.length > 0) {
        let response = `🔎 Found ${snippets.length} relevant ${snippets.length === 1 ? 'snippet' : 'snippets'}:\n\n`;
        
        snippets.forEach(snippet => {
          response += `📌 ${snippet.title} (${snippet.language})\n`;
          response += `\`\`\`${snippet.language}\n${snippet.code}\n\`\`\`\n`;
          response += `Tags: ${snippet.tags.join(', ')}\n\n`;
        });
        
        return response;
      } else {
        return `🔍 No snippets found for "${query}"${language ? ` in ${language}` : ''}. Try a different search term.`;
      }
    }
    
    // Default response
    return `I can help you with:
    
1. 🐛 Code Analysis: Paste your code between \`\`\` to check for bugs
2. 🔍 Finding Snippets: Ask "Find [language] [topic] examples"
3. 💡 Explanations: Ask about any programming concept

Try these examples:
• "Analyze this code: \`\`\`python\n[your code]\n\`\`\`"
• "Find JavaScript array methods"
• "Explain React hooks"`;
  }

  // Send message handler
  async function sendMessage() {
    const message = chatInput.value.trim();
    if (message === '') return;
    
    // Add user message
    addMessage(message, true);
    chatInput.value = '';
    
    // Get AI response
    const response = await getAIResponse(message);
    hideTypingIndicator();
    addMessage(response);
  }

  // Event listeners
  chatSend.addEventListener('click', sendMessage);
  chatInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  // Quick question function
  window.askQuickQuestion = function(question) {
    chatInput.value = question;
    sendMessage();
  };

  // Add "Analyze this code" button to all snippet cards
  document.querySelectorAll('.snippet-card').forEach(card => {
    const analyzeBtn = document.createElement('button');
    analyzeBtn.innerHTML = '<i class="fas fa-bug"></i>';
    analyzeBtn.title = 'Analyze this code';
    analyzeBtn.classList.add('analyze-btn');
    
    analyzeBtn.addEventListener('click', function() {
      const language = card.querySelector('.tag:first-child').textContent.toLowerCase();
      const code = card.querySelector('.card-body').textContent;
      
      chatbotContainer.classList.add('active');
      setTimeout(() => {
        chatInput.value = `Analyze this ${language} code:\n\`\`\`${language}\n${code}\n\`\`\``;
        sendMessage();
      }, 300);
    });
    
    card.querySelector('.actions').prepend(analyzeBtn);
  });
});

    // Analyze code from snippet cards
    document.querySelectorAll('.actions button:first-child').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const card = e.target.closest('.snippet-card');
            const code = card.querySelector('.card-body').textContent;
            const language = card.querySelector('.tag:first-child').textContent;
            
            chatbotContainer.classList.add('active');
            setTimeout(() => {
                chatInput.value = `Analyze this ${language} code:\n${code}`;
                sendMessage();
            }, 300);
        });
    });
    

// Check for saved user preference or OS preference
const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
  document.body.setAttribute('data-theme', 'dark');
  toggle.checked = true;
}

// Listen for toggle changes
toggle.addEventListener('change', function() {
  if (this.checked) {
    document.body.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.body.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
  }
});

// Watch for OS theme changes
prefersDarkScheme.addListener(e => {
  if (!localStorage.getItem('theme')) {
    if (e.matches) {
      document.body.setAttribute('data-theme', 'dark');
      toggle.checked = true;
    } else {
      document.body.removeAttribute('data-theme');
      toggle.checked = false;
    }
  }
});