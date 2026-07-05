// client'tan body'de beklediğimiz alanlar image i çıkardım
const keys = [
  "title",
  "year",
  "genre",
  "rating",
  "description",
  "director",
  "cast",
  "duration",
  "language",
  "image",
];

const validateData = (body, res) => {
  // client'tan gelen veri doğru formatta mı kontrol et
  const missingFields = keys.filter((key) => !body[key]);

  // body'de eksik alan varsa hata fırlat
  if (missingFields.length > 0) {
    res.writeHead(400);
    return res.end(
      JSON.stringify({
        success: false,
        message: "Gönderdiğiniz bilgiler eksik",
        missingFields,
      })
    );
  }
};

module.exports = validateData;
