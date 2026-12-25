import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";
import { columnAdded } from "./ColumnSlice";

export default function App() {
  const dispatch = useDispatch<AppDispatch>();
  const [isAddColumnOpen, setIsAddColumnOpen] = useState<boolean>(false);

  function addColumn(title: string) {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    dispatch(
      columnAdded({
        id: crypto.randomUUID(),
        title: trimmedTitle,
      }),
    );
    setIsAddColumnOpen(false);
  }

  return (
    <div>
      <Columns />
      {isAddColumnOpen && (
        <AddColumnPopup
          onAddColumn={addColumn}
          onClose={() => setIsAddColumnOpen(false)}
        />
      )}
      <button onClick={() => setIsAddColumnOpen(true)}>Add a Column</button>
    </div>
  );
}

function Columns() {
  const columns = useSelector((state: RootState) => state.board.columns);
  const [isDropdownMenuOpen, setIsDropdownMenuOpen] = useState<boolean>(false);

  return (
    <div>
      {columns.map((column) => (
        <div key={column.id}>
          <h1>{column.title}</h1>
          <button onClick={() => setIsDropdownMenuOpen(true)}>...</button>
          {isDropdownMenuOpen && (
            <div>
              <button onClick={() => onRenameColumn(column.id)}>Rename</button>
              <button onClick={() => onDeleteColumn(column.id)}>Delete</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function RenameColumnPopup() {
  return (
    <div>
      <button>X</button>
      <input></input>
      <button>Okay</button>
    </div>
  );
}

function AddColumnPopup({
  onAddColumn,
  onClose,
}: {
  onAddColumn: (title: string) => void;
  onClose: () => void;
}) {
  const [title, setTitle] = useState<string>("");

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onAddColumn(title);
      }}
    >
      <label htmlFor="column-title">Column title</label>
      <input
        id="column-title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        required
      />
      <button type="submit">Add</button>
      <button type="button" onClick={onClose}>
        Cancel
      </button>
    </form>
  );
}
