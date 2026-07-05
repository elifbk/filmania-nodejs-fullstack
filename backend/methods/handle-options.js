// Frontend bir post/put/patch/delete isteği atmadan önce bu isteğin kabul edilip edilmediğini kontrol etmek için bir OPTIONS isteği atar

// OPTIONS'a backendden yanıt göndermezsek, frontend istek türünün kabul edilmeyeceğini düşünerek asıl isteği göndermez

// Eğer OPTIONS'a doğru header'larla yanıt gönderirsek frontend asıl isteği gönderir

const handleOptions = (req, res) => {
  // hangi isteklere izin verdiğimizi söyleyelim (PATCH yazmadık çünkü öyle bi istek tanımlamadık zaten)
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");

  // body'e sahip isteklerde hangi formatta veri göndereceğini belirleyen header'a izin ver
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // 200 olumlu yanıtı gönder
  res.end();
};

module.exports = handleOptions;
