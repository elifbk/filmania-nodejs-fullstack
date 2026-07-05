import React from "react";
import Input from "./input";
import { INPUTS } from "../../constants";
import api from "../../service/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Form = () => {
  const navigate = useNavigate();

  // form gönderilince çalışacak fonksiyon
  const handleSubmit = (e) => {
    e.preventDefault();

    // inputlardaki verilere nesne formatında eriş
    const formData = new FormData(e.target);
    const movieData = Object.fromEntries(formData.entries());

    // genre ve cast verilerini dizi formatına çevir ve movieData verisini güncelle
    movieData.genre = movieData.genre.split(",");
    movieData.cast = movieData.cast.split(",");

    // filmin süresini s/dk formatına çevir 128 dk => 2 s 8 dk
    const hour = Math.floor(movieData.duration / 60);
    const minute = movieData.duration % 60;
    movieData.duration = `${hour}h ${minute}mn`;

    // rastgele bir fotoğram ekle
    movieData.image = `https://picsum.photos/seed/${
      Math.random() * 100
    }/400/600`;

    console.log(movieData);

    // api'a film oluşturmak için istek at
    api
      .post("/movies", movieData)
      .then((res) => {
        toast.success("New movie created");
        navigate(`/movie/${res.data.id}`); // filmin detay sayfasına gönderdik
      })
      .catch((err) => {
        console.log(err);
        toast.error("Hata Oluştu");
      });
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center px-5 py-12">
      <div className="glass w-full max-w-2xl p-10 mx-auto rounded-2xl shadow-2xl z-10 animate-fade-in">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <h1 className="text-center text-3xl font-bold">Create New Movie</h1>

          {/* inputs */}
          <div className="space-y-5">
            {INPUTS.slice(0, 5).map((props) => (
              <Input key={props.name} {...props} />
            ))}
            <div className="space-y-5 md:grid md:grid-cols-2 md:gap-5">
              {INPUTS.slice(5, 7).map((props) => (
                <Input key={props.name} {...props} />
              ))}
            </div>

            <div className="space-y-5 md:grid md:grid-cols-2 md:gap-5">
              {INPUTS.slice(7, 9).map((props) => (
                <Input key={props.name} {...props} />
              ))}
            </div>
          </div>

          {/* button */}
          <button
            type="submit"
            className="btn-gradient py-3 px-6 rounded-xl font-semibold text-lg mt-4 shadow-xl"
          >
            Create
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;
