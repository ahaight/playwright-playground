import { useMemo, useState } from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

const INITIAL = ['Alpha', 'Bravo', 'Charlie', 'Delta', 'Echo']

function SortableItem({ id }: { id: string }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={`flex cursor-grab items-center gap-3 rounded-lg border border-zinc-200 bg-white px-4 py-3 shadow-sm active:cursor-grabbing dark:border-zinc-700 dark:bg-zinc-900 ${
        isDragging ? 'opacity-80 ring-2 ring-violet-400' : ''
      }`}
    >
      <button
        type="button"
        className="touch-none text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
        aria-label={`Drag handle for ${id}`}
        {...attributes}
        {...listeners}
      >
        <GripIcon />
      </button>
      <span className="font-medium">{id}</span>
    </li>
  )
}

function GripIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7 4a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm0 6a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm0 6a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm4-12a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm0 6a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm0 6a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"
      />
    </svg>
  )
}

export function DragDropPage() {
  const [items, setItems] = useState(INITIAL)
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const orderText = useMemo(() => items.join(', '), [items])

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (over && active.id !== over.id) {
      setItems((prev) => {
        const oldIndex = prev.indexOf(String(active.id))
        const newIndex = prev.indexOf(String(over.id))
        return arrayMove(prev, oldIndex, newIndex)
      })
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
        Drag & drop
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Reorder the list using the handle or drag the row. Current order is
        mirrored below for assertions.
      </p>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
          <ul className="mt-8 max-w-md space-y-2" aria-label="Sortable list">
            {items.map((id) => (
              <SortableItem key={id} id={id} />
            ))}
          </ul>
        </SortableContext>
      </DndContext>

      <p className="mt-8 text-sm text-zinc-600 dark:text-zinc-400">
        Order:{' '}
        <span
          className="font-mono text-zinc-900 dark:text-zinc-100"
          data-testid="drag-order"
        >
          {orderText}
        </span>
      </p>
    </div>
  )
}
