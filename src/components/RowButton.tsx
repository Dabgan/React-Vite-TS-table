type RowButtonProps = {
    children: React.ReactNode;
    handleClick: () => void;
};

export const RowButton = ({ children, handleClick }: RowButtonProps) => {
    return (
        <button type="button" onClick={handleClick}>
            {children}
        </button>
    );
};
