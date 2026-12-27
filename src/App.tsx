import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";
import { columnAdded, columnRenamed, columnDeleted } from "./columnSlice";
import { taskAdded, tasksDeleted } from "./taskSlice";

export default function App() {
  const dispatch = useDispatch<AppDispatch>();
  const columns = useSelector((state: RootState) => state.columns);
  const tasks = useSelector((state: RootState) => state.tasks);
  const [isAddColumnOpen, setIsAddColumnOpen] = useState<boolean>(false);
  const [isAddTaskOpen, setIsAddTaskOpen] = useState<boolean>(false);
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
        priority: Math.max(0, ...columns.map((column) => column.priority)) + 1,
        tasksIds: [],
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

  function onDeleteColumn(columnId: string) {
    const column = columns.find((column) => column.id === columnId);
    if (!column) return;

    dispatch(columnDeleted(columnId));
    dispatch(tasksDeleted(column.tasksIds));
  }

  function addTask(title: string, description: string, color: string) {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    dispatch(
      taskAdded({
        id: ,
        title: trimmedTitle,
        description: description,
        color: color,
      }),
    );
    setIsAddTaskOpen(false);
  }

  return (
    <div>
      <Columns
        setIsRenameColumnOpen={setIsRenameColumnOpen}
        setSelectedColumn={setSelectedColumn}
        setIsAddTaskOpen={setIsAddColumnOpen}
        onDeleteColumn={onDeleteColumn}
        columns={columns}
        tasks={tasks}
      />
      {isRenameColumnOpen && (
        <RenameColumnPopup
          onRenameColumn={renameColumn}
          setIsRenameColumnOpen={setIsRenameColumnOpen}
          setSelectedColumn={setSelectedColumn}
        />
      )}
      {isAddColumnOpen && (
        <AddColumnPopup
          onAddColumn={addColumn}
          onClose={() => setIsAddColumnOpen(false)}
        />
      )}
      {isAddTaskOpen && (
        <AddTaskPopup
          onClose={() => setIsAddTaskOpen(false)}
          onAddTask={addTask}
        />
      )}
      <button onClick={() => setIsAddColumnOpen(true)}>Add a Column</button>
    </div>
  );
}

function Columns({
  setIsRenameColumnOpen,
  setSelectedColumn,
  onDeleteColumn,
  setIsAddTaskOpen,
  columns,
  tasks,
}: {
  setIsRenameColumnOpen: (value: boolean) => void;
  setSelectedColumn: (column: { id: string; title: string }) => void;
  onDeleteColumn: (columnId: string) => void;
  setIsAddTaskOpen: React.Dispatch<React.SetStateAction<boolean>>;
  columns: { title: string; id: string; priority: number }[];
  tasks: { id: string; title: string; description: string; color: string }[];
}) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  function onRenameColumn(column: { id: string; title: string }) {
    setSelectedColumn(column);
    setIsRenameColumnOpen(true);
    setOpenDropdownId(null);
  }

  return (
    <div>
      {columns.map((column) => (
        <div key={column.id}>
          <h1>{column.title}</h1>

          <button
            onClick={() =>
              setOpenDropdownId(openDropdownId === column.id ? null : column.id)
            }
          >
            ...
          </button>

          {tasks.map((task) => (
            <div>
              <h2>{task.title}</h2>
              <p>{task.description}</p>
              <p>{task.color}</p>
            </div>
          ))}

          <button onClick={() => setIsAddTaskOpen(true)}>Add Task ...</button>

          {openDropdownId === column.id && (
            <div>
              <button onClick={() => onRenameColumn(column)}>Rename</button>
              <button onClick={() => onDeleteColumn(column.id)}>Delete</button>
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
  setSelectedColumn,
}: {
  onRenameColumn: (title: string) => void;
  setIsRenameColumnOpen: (value: boolean) => void;
  setSelectedColumn: React.Dispatch<
    React.SetStateAction<{
      id: string;
      title: string;
    } | null>
  >;
}) {
  const [title, setTitle] = useState<string>("");

  function passOnRenameColumn(title: string) {
    onRenameColumn(title);
    setSelectedColumn(null);
  }

  function closeRenamePopup() {
    setIsRenameColumnOpen(false);
    setSelectedColumn(null);
  }

  return (
    <div>
      <button onClick={closeRenamePopup}>X</button>
      <input
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What should be the column title ... "
      />
      <button onClick={() => passOnRenameColumn(title)}>Okay</button>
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

function AddTaskPopup({
  onClose,
  onAddTask,
}: {
  onClose: () => void;
  onAddTask: (title: string, description: string, color: string) => void;
}) {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [color, setColor] = useState<string>("");

  return (
    <div>
      <button onClick={onClose}>X</button>
      <input
        placeholder="Enter title ... "
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="Enter description ... "
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        placeholder="Enter Color ..."
        onChange={(e) => setColor(e.target.value)}
      />
      <button onClick={() => onAddTask(title, description, color)}>Okay</button>
    </div>
  );
}
