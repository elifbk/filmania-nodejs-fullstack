import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import api from "../../service/api";
import Loader from "../../components/loader";
import Error from "../../components/error";
import DeleteButton from "./deleteButton";
import Field from "./field";
import ListField from "./listField";

const Detail = () => {
  // url'den id parametresini alıyoruz
  const { id } = useParams();

  // api'a istek atıp bu id'ye sahip filmin detaylarını alıcaz
  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["movie"],
    queryFn: () => api.get(`/movies/${id}`),
    select: (res) => res.data,
  });

  if (isLoading) return <Loader />;

  if (error) return <Error message={error.message} refetch={refetch} />;

  return (
    <div className="min-h-screen pb-12">
      {/* delete button */}
      <div className="glass border-b border-white/10">
        <div className="container mx-auto px-6 py-2 flex justify-end">
          <DeleteButton id={data.id} />
        </div>
      </div>

      <div className="container mx-auto px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-10 animate-fade-in">
          {/* image */}
          <div className="group overflow-hidden rounded-2xl lg:w-1/3">
            <img
              src={data.image}
              className="w-full rounded-2xl border border-white/10 group-hover:scale-105 transition duration-300 shadow-2xl"
            />
          </div>

          {/* content */}
          <div className="lg:w-2/3 space-y-8">
            <div className="glass p-8 rounded-2xl border border-white/10 shadow-xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-linear-to-r from-purple-400 via-pink-400 to-blue-400 text-transparent bg-clip-text">
                {data.title}
              </h1>

              <p className="text-gray-300 text-lg leading-relaxed">
                {data.description}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Duration" value={data.duration} />
              <Field label="Rating" value={data.rating} />
              <Field label="Year" value={data.year} />
              <Field label="Language" value={data.language} />
              <Field label="Director" value={data.director} />
            </div>

            <ListField label="Cast" values={data.cast} />
            <ListField label="Genres" values={data.genre} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;
