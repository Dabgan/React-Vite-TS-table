// export function TagsEditor({ value: items, onChange }) {
//     const _modifyItems = (modifierFn) => {
//         const newItems = [...items];
//         modifierFn(newItems);
//         onChange(newItems);
//     };

//     const handleChange = (idx, patch) => {
//         _modifyItems((items) => items.splice(idx, 1, { ...items[idx], ...patch }));
//     };

//     const handleDelete = (idx) => {
//         _modifyItems((items) => items.splice(idx, 1));
//     };

//     const handleInsert = (idx) => {
//         _modifyItems((items) => items.splice(idx + 1, 0, { key: '', value: '' }));
//     };

//     return (
//         <div>
//             {items.map(({ key, value }, idx) => (
//                 <div key={idx}>
//                     <input value={key} onChange={(e) => handleChange(idx, { key: e.target.value })} />
//                     <input value={value} onChange={(e) => handleChange(idx, { value: e.target.value })} />
//                     <button onClick={() => handleDelete(idx)}>X</button>
//                     <button onClick={() => handleInsert(idx)}>+</button>
//                 </div>
//             ))}
//         </div>
//     );
// }
