type AddRowButtonProps = {
    index: number;
    handleAdd: (id: number) => void;
};

export const AddRowButton = ({ index, handleAdd }: AddRowButtonProps) => {
    return (
        <button type="button" onClick={() => handleAdd(index)}>
            +
        </button>
    );
};
