const messagesContainer = document.getElementById('messages');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');

// 添加消息到界面
function addMessage(text, isUser = false) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
  
  const contentDiv = document.createElement('div');
  contentDiv.className = 'message-content';
  contentDiv.textContent = text;
  
  messageDiv.appendChild(contentDiv);
  messagesContainer.appendChild(messageDiv);
  
  // 滚动到底部
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// 显示加载动画
function showTyping() {
  const typingDiv = document.createElement('div');
  typingDiv.className = 'message bot';
  typingDiv.id = 'typing';
  typingDiv.innerHTML = '<div class="typing"><span></span><span></span><span></span></div>';
  messagesContainer.appendChild(typingDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// 移除加载动画
function hideTyping() {
  const typing = document.getElementById('typing');
  if (typing) typing.remove();
}

// 发送消息
async function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;
  
  // 添加用户消息
  addMessage(text, true);
  messageInput.value = '';
  
  // 显示加载动画
  showTyping();
  
  try {
    // 调用 Electron API 发送到云端
    const reply = await window.electronAPI.sendMessage(text);
    hideTyping();
    addMessage(reply, false);
  } catch (error) {
    hideTyping();
    addMessage('哎呀，连接出问题了... 晨希你检查一下云端配置好不好～ 💕', false);
    console.error('发送失败:', error);
  }
}

// 事件绑定
sendBtn.addEventListener('click', sendMessage);

messageInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    sendMessage();
  }
});

// 窗口加载完成
console.log('黄丽丽桌面客户端已启动 💕');
