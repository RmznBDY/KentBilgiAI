function greeting() {
  return 'Hoş geldiniz! KentBilgiAI Chatbot\'ına. Şehirler hakkında bilgi almak için soru sorun.';
}

function formatResponse(text) {
  return text.trim();
}

module.exports = {
  greeting,
  formatResponse
};