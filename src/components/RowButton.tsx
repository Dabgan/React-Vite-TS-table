type RowButtonProps = {
    children: React.ReactNode;
    handleChange: () => void;
};

export const RowButton = ({ children, handleChange }: RowButtonProps) => {
    return (
        <button type="button" onClick={handleChange}>
            {children}
        </button>
    );
};
