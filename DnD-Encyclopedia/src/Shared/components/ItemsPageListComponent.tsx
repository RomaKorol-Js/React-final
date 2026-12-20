import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/main.css";

interface ListItem {
  index: string;
  name: string;
}

interface ItemsPageListComponentProps<T extends ListItem> {
  basePath: string;
  fetcher: (signal?: AbortSignal) => Promise<T[]>;
}

export default function ItemsPageListComponent<T extends ListItem>({
  basePath,
  fetcher,
}: ItemsPageListComponentProps<T>) {
  const [items, setItems] = useState<T[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const controllerRef = useRef<AbortController | null>(null);

  const handleAbort = () => {
    controllerRef.current?.abort();
    setIsLoading(false);
  };
  useEffect(() => {
    const controller = new AbortController();
    controllerRef.current = controller;

    fetcher(controller.signal)
      .then((data) => {
        setItems(data);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setIsLoading(false);
        setError(err instanceof Error ? err.message : "Failed to load items");
      });

    return () => {
      controller.abort();
      if (controllerRef.current === controller) {
        controllerRef.current = null;
      }
    };
  }, [fetcher]);

  if (isLoading) {
    return (
      <section aria-busy="true">
        <p className="loading-handler">Loading...</p>
        <button className="Basic-button" onClick={handleAbort}>
          Stop loading
        </button>
      </section>
    );
  }
  if (error) {
    return (
      <section className="list-page" role="alert">
        <p className="list-status">{error}</p>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="list-page">
        <p className="list-status">this array have no items</p>
      </section>
    );
  }
  return (
    <section className="list-page">
      <ul className="list-grid">
        {items.map((item) => (
          <li className="list-item" key={item.index}>
            <span className="list-item-name">{item.name}</span>
            <NavLink
              className="list-item-link"
              to={`${basePath}/${item.index}`}
            >
              {item.name} details
            </NavLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
