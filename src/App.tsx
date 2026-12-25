import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";
import { columnAdded, columnRenamed } from "./columnSlice";

export default function App() {
  const dispatch = useDispatch<AppDispatch>();
  const [isAddColumnOpen, setIsAddColumnOpen] = useState<boolean>(false);
  const [isRenameColumnOpen, setIsRenameColumnOpen] = useState<boolean>(false);
  const [selectedColumn, setSelectedColumn] = useState<{
    id: string;
    title: string;
  } | null>(null);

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

  function renameColumn(title: string) {
    if (!selectedColumn) return;

    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    dispatch(
      columnRenamed({
        id: selectedColumn.id,
        title: trimmedTitle,
      }),
    );

    setIsRenameColumnOpen(false);
    setSelectedColumn(null);
  }
  return (
    <div>
      <Columns
        setIsRenameColumnOpen={setIsRenameColumnOpen}
        setSelectedColumn={setSelectedColumn}
      />
      {isRenameColumnOpen && (
        <RenameColumnPopup
          onRenameColumn={renameColumn}
          setIsRenameColumnOpen={setIsRenameColumnOpen}
        />
      )}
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

function Columns({
  setIsRenameColumnOpen,
  setSelectedColumn,
}: {
  setIsRenameColumnOpen: (value: boolean) => void;
  setSelectedColumn: (column: { id: string; title: string }) => void;
}) {
  const columns = useSelector((state: RootState) => state.board.columns);
  const [isDropdownMenuOpen, setIsDropdownMenuOpen] = useState<boolean>(false);

  function onRenameColumn(column: { id: string; title: string }) {
    setIsRenameColumnOpen(true);
    setSelectedColumn(column);
  }

  return (
    <div>
      {columns.map((column) => (
        <div key={column.id}>
          <h1>{column.title}</h1>
          <button onClick={() => setIsDropdownMenuOpen(true)}>...</button>
          {isDropdownMenuOpen && (
            <div>
              <button onClick={() => onRenameColumn(column)}>Rename</button>
              <button>Delete</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function RenameColumnPopup({
  onRenameColumn,
  setIsRenameColumnOpen,
}: {
  onRenameColumn: (title: string) => void;
  setIsRenameColumnOpen: (value: boolean) => void;
}) {
  const [title, setTitle] = useState<string>("");

  return (
    <div>
      <button onClick={() => setIsRenameColumnOpen(false)}>X</button>
      <input
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What should be the column title ... "
      />
      <button onClick={() => onRenameColumn(title)}>Okay</button>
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
