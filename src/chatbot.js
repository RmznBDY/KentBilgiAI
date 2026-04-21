const data = require('./data.json');

class Chatbot {
  constructor() {
    this.data = data;
  }

  processQuery(query) {
    const lowerQuery = query.toLowerCase();
    
    for (let city of this.data.cities) {
      if (lowerQuery.includes(city.name.toLowerCase())) {
        return this.getCityInfo(city);
      }
    }
    
    return 'Üzgünüm, bu konuda bilgi bulamadım. Şehir hakkında soru sorabilirsiniz.';
  }

  getCityInfo(city) {
    return `${city.name} hakkında: Nüfus: ${city.population}, Bölge: ${city.region}, Bilgi: ${city.description}`;
  }
}

module.exports = Chatbot;