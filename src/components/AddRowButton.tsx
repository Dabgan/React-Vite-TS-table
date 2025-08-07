type AddRowButtonProps = {
    handleAdd: (id: number) => void;
    index: number;
};

export const AddRowButton = ({ index, handleAdd }: AddRowButtonProps) => {
    return (
        <button type="button" onClick={() => handleAdd(index)}>
            +
        </button>
    );
};
