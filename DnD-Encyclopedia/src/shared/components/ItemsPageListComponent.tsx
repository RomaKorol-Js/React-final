import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/main.css";

interface ListItem {
  index: string;
  name: string;
}

interface ItemsPageListComponentProps<T extends ListItem> {
  title: string;
  basePath: string;
  fetcher: () => Promise<T[]>;
}

export default function ItemsPageListComponent<T extends ListItem>({
  basePath,
  fetcher,
}: ItemsPageListComponentProps<T>) {
  const [items, setItems] = useState<T[]>([]);

  useEffect(() => {
    fetcher().then((data) => setItems(data));
  }, [fetcher]);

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
