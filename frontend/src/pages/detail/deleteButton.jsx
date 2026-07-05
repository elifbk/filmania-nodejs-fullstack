import { Trash2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import api from "../../service/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const DeleteButton = ({ id }) => {
  const navigate = useNavigate();

  const { isPending, mutate } = useMutation({
    mutationFn: () => api.delete(`/movies/${id}`),
    onSuccess: () => {
      toast.success("Movie removed");
      navigate("/");
    },
    onError: () => toast.error("İşlem başarısız"),
  });

  const handleDelete = () => {
    if (!confirm("Are you sure you want to delete the movie ?")) return;

    mutate();
  };

  return (
    <button
      disabled={isPending} // butona basınca yüklenme anında inaktif yapıyoruz
      onClick={handleDelete}
      className="p-2 bg-red-600 rounded-md hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
    >
      <Trash2 />
    </button>
  );
};

export default DeleteButton;
