// Node.js isteği body bölümündeki içeriğe doğrudan tek seferde erişemez.
// İstek - yanıt sürecinin hızlanması için client'ın gönderdiği body parça parça (chunk) gönderilir.
// Bu parçaların gönderilmesi senkron bir işlem değil,asenkrondur çünkü bir anda gitmiyor parça parça gidiyor sonra bir araya topluyoruz.
// Bu fonksiyon içerisinde isteğin body parçalarını alıp birleştiricez.

const bodyParser = (req) => {
  return new Promise((resolve, reject) => {
    try {
      // client'tan gelen veriyi tuttuğumuz değişken
      let body = "";

      // client'tan her body parçası geldiğinde elimizdeki body değişkenine ekleyeceğiz
      // req.on şu olayı dinle demek
      // client tarafından her bir data parçası (chunk) sunucuya geldiğinde, yandaki fonksiyon çalışır.
      // Bu fonksiyon gelen chunk'ı parametre olarak alır.
      req.on("data", (chunk) => {
        // gelen chunk'ı body'nin devamına ekle
        body += chunk;
      });

      // aktarma işlemi bittiğinde bodyverisini (json) verisini js'e çevir.
      // end olayını dinliyorum, bütün chunk'lar sunucuya ulaştı demek
      req.on("end", () => {
        resolve(JSON.parse(body));
      });
    } catch (error) {
      reject(error);
    }
  });
};

module.exports = bodyParser;
