import { useEffect, useMemo, useState } from "react";
import adminFake from "../data/admin-fake.json";

export const Admin = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState("created_at");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    // TODO: Re-enable Supabase fetch when backend is ready.
    setMessages(adminFake.messages || []);
    setLoading(false);
    setError("");
  }, []);

  useEffect(() => {
    setPage(1);
  }, [searchTerm]);

  const filteredMessages = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) {
      return messages;
    }

    return messages.filter((message) => {
      const haystack = [
        message.name,
        message.email,
        message.message,
        message.created_at,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(term);
    });
  }, [messages, searchTerm]);

  const sortedMessages = useMemo(() => {
    const direction = sortDir === "asc" ? 1 : -1;
    return [...filteredMessages].sort((a, b) => {
      const aValue = a?.[sortKey] ?? "";
      const bValue = b?.[sortKey] ?? "";

      if (sortKey === "created_at") {
        const aDate = aValue ? new Date(aValue).getTime() : 0;
        const bDate = bValue ? new Date(bValue).getTime() : 0;
        return (aDate - bDate) * direction;
      }

      return aValue.toString().localeCompare(bValue.toString()) * direction;
    });
  }, [filteredMessages, sortDir, sortKey]);

  const totalPages = Math.max(1, Math.ceil(sortedMessages.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * pageSize;
  const paginatedMessages = sortedMessages.slice(
    pageStart,
    pageStart + pageSize
  );

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
      return;
    }

    setSortKey(key);
    setSortDir("asc");
  };

  const renderSortIcon = (key) => {
    if (sortKey !== key) {
      return null;
    }

    return <span className="bhss-admin__sort">{sortDir}</span>;
  };

  return (
    <div className="bhss-admin">
      <div className="bhss-admin__header">
        <h1>Admin</h1>
        <p>Mensajes recibidos del formulario de contacto</p>
      </div>
      <div className="bhss-admin__content">
        <div className="bhss-admin__toolbar">
          <input
            type="search"
            className="bhss-admin__search"
            placeholder="Buscar..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>
        {loading && <p>Cargando mensajes...</p>}
        {!loading && error && (
          <p className="bhss-admin__error">Error: {error}</p>
        )}
        {!loading && !error && filteredMessages.length === 0 && (
          <p>No hay mensajes aún.</p>
        )}
        {!loading && !error && filteredMessages.length > 0 && (
          <>
            <div className="bhss-admin__table-wrapper">
              <table className="bhss-admin__table">
                <thead>
                  <tr>
                    <th>
                      <button
                        type="button"
                        className="bhss-admin__sort-button"
                        onClick={() => handleSort("created_at")}
                      >
                        Fecha {renderSortIcon("created_at")}
                      </button>
                    </th>
                    <th>
                      <button
                        type="button"
                        className="bhss-admin__sort-button"
                        onClick={() => handleSort("name")}
                      >
                        Nombre {renderSortIcon("name")}
                      </button>
                    </th>
                    <th>
                      <button
                        type="button"
                        className="bhss-admin__sort-button"
                        onClick={() => handleSort("email")}
                      >
                        Email {renderSortIcon("email")}
                      </button>
                    </th>
                    <th>
                      <button
                        type="button"
                        className="bhss-admin__sort-button"
                        onClick={() => handleSort("message")}
                      >
                        Mensaje {renderSortIcon("message")}
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedMessages.map((message) => (
                    <tr key={message.id}>
                      <td>
                        {message.created_at
                          ? new Date(message.created_at).toLocaleString()
                          : "-"}
                      </td>
                      <td>{message.name || "-"}</td>
                      <td>{message.email || "-"}</td>
                      <td className="bhss-admin__message-cell">
                        {message.message || "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bhss-admin__pagination">
              <button
                type="button"
                className="bhss-admin__page-button"
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                Anterior
              </button>
              <span className="bhss-admin__page-info">
                Página {currentPage} de {totalPages}
              </span>
              <button
                type="button"
                className="bhss-admin__page-button"
                onClick={() =>
                  setPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentPage === totalPages}
              >
                Siguiente
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
