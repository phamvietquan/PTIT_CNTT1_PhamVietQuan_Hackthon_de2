import { DeleteFilled, EditFilled } from "@ant-design/icons";

type NoteItemProps = {
  content: string;
  onDelete: () => void;
  onEdit: () => void;
};
export default function NoteItem({ content, onDelete, onEdit }: NoteItemProps) {
  const confirmDelete = () => {
    if (window.confirm("bạn có muốn xoá note này hay không")) {
      onDelete();
    }
  };
  return (
    <>
      <div className="note-item">
        <span>{content}</span>
        <div className="note-action">
          <button onClick={onEdit} className="edit-btn">
            <EditFilled />
          </button>
          <button onClick={confirmDelete} className="delete-btn">
            <DeleteFilled />
          </button>
        </div>
      </div>
    </>
  );
}
