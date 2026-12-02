
import { useState } from "react";
import {
  MapPin,
  Plus,
  Trash2,
  Pencil,
  Check,
  X
} from "lucide-react";

export default function DeliveryCities() {
  const [cidades, setCidades] = useState([
    { id: 1, cidade: "Olinda", estado: "PE", valor: 15, prazo: 2 },
    { id: 2, cidade: "Paulista", estado: "PE", valor: 20, prazo: 2 },
    { id: 3, cidade: "Jaboatão dos Guararapes", estado: "PE", valor: 25, prazo: 3 },
    { id: 4, cidade: "Abreu e Lima", estado: "PE", valor: 30, prazo: 3 },
    { id: 5, cidade: "Igarassu", estado: "PE", valor: 25, prazo: 2 }
  ]);

  const [form, setForm] = useState({
    cidade: "",
    estado: "PE",
    valor: "",
    prazo: 2
  });

  const [editando, setEditando] = useState(null);

  function salvarCidade(e) {
    e.preventDefault();

    if (!form.cidade.trim() || Number(form.valor) < 0 || form.valor === "") {
      return;
    }

    if (editando !== null) {
      setCidades((atuais) =>
        atuais.map((cidade) =>
          cidade.id === editando
            ? { ...cidade, ...form, valor: Number(form.valor), prazo: Number(form.prazo) }
            : cidade
        )
      );
      setEditando(null);
    } else {
      setCidades((atuais) => [
        ...atuais,
        {
          id: Date.now(),
          ...form,
          valor: Number(form.valor),
          prazo: Number(form.prazo)
        }
      ]);
    }

    setForm({
      cidade: "",
      estado: "PE",
      valor: "",
      prazo: 2
    });
  }

  function editarCidade(cidade) {
    setForm({
      cidade: cidade.cidade,
      estado: cidade.estado,
      valor: String(cidade.valor),
      prazo: cidade.prazo
    });

    setEditando(cidade.id);
  }

  function cancelarEdicao() {
    setEditando(null);
    setForm({
      cidade: "",
      estado: "PE",
      valor: "",
      prazo: 2
    });
  }

  function removerCidade(id) {
    setCidades((atuais) =>
      atuais.filter((cidade) => cidade.id !== id)
    );
  }

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5">

      <div className="mb-5">
        <div className="flex items-center gap-2">
          <MapPin className="text-[#B42318]" size={21} />

          <h2 className="text-lg font-bold text-gray-800">
            Entregas para outras cidades
          </h2>
        </div>

        <p className="mt-1 text-sm text-gray-500">
          Defina taxas específicas para municípios fora da área
          de cobertura por distância.
        </p>
      </div>

      {/* FORMULÁRIO */}
      <form
        onSubmit={salvarCidade}
        className="grid grid-cols-1 gap-3 rounded-lg bg-gray-50 p-4 md:grid-cols-2 xl:grid-cols-5"
      >

        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-500">
            Cidade
          </label>

          <input
            required
            value={form.cidade}
            onChange={(e) =>
              setForm({ ...form, cidade: e.target.value })
            }
            placeholder="Ex: Olinda"
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#B42318]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-500">
            Estado
          </label>

          <input
            required
            maxLength={2}
            value={form.estado}
            onChange={(e) =>
              setForm({
                ...form,
                estado: e.target.value.toUpperCase()
              })
            }
            placeholder="PE"
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#B42318]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-500">
            Taxa (R$)
          </label>

          <input
            required
            type="number"
            min="0"
            step="0.50"
            value={form.valor}
            onChange={(e) =>
              setForm({ ...form, valor: e.target.value })
            }
            placeholder="15,00"
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#B42318]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-500">
            Prazo (dias)
          </label>

          <input
            required
            type="number"
            min="1"
            value={form.prazo}
            onChange={(e) =>
              setForm({ ...form, prazo: e.target.value })
            }
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#B42318]"
          />
        </div>

        <div className="flex items-end gap-2">
          <button
            type="submit"
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#B42318] px-3 py-2 text-sm font-semibold text-white hover:bg-[#951B13]"
          >
            {editando !== null ? <Check size={16} /> : <Plus size={16} />}
            {editando !== null ? "Atualizar" : "Adicionar"}
          </button>

          {editando !== null && (
            <button
              type="button"
              onClick={cancelarEdicao}
              className="rounded-lg border bg-white p-2 text-gray-500"
              title="Cancelar edição"
            >
              <X size={18} />
            </button>
          )}
        </div>

      </form>

      {/* LISTAGEM */}
      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-700">
            Municípios atendidos
          </h3>

          <span className="text-xs text-gray-400">
            {cidades.length} cidades cadastradas
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[550px] text-left">
            <thead>
              <tr className="border-b bg-gray-50 text-xs text-gray-500">
                <th className="px-3 py-3">CIDADE</th>
                <th className="px-3 py-3">TAXA</th>
                <th className="px-3 py-3">PRAZO</th>
                <th className="px-3 py-3 text-right">AÇÕES</th>
              </tr>
            </thead>

            <tbody>
              {cidades.map((cidade) => (
                <tr
                  key={cidade.id}
                  className="border-b border-gray-100"
                >
                  <td className="px-3 py-4">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-[#B42318]" />

                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          {cidade.cidade}
                        </p>

                        <p className="text-xs text-gray-400">
                          {cidade.estado}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-3 py-4 text-sm font-bold text-gray-800">
                    R$ {cidade.valor.toFixed(2)}
                  </td>

                  <td className="px-3 py-4 text-sm text-gray-600">
                    Até {cidade.prazo} dias
                  </td>

                  <td className="px-3 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => editarCidade(cidade)}
                        className="rounded-lg p-2 text-gray-500 hover:bg-orange-50 hover:text-[#B42318]"
                        title="Editar"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => removerCidade(cidade.id)}
                        className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                        title="Excluir"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </section>
  );
}
