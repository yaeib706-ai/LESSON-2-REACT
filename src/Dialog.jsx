export default function Dialog({ windowColor, children, onClose, OnDelete }) {
  return (
    <div style={{ backgroundColor: windowColor }}>
      <button onClick={onClose}>✖</button>
      if(OnDelete){
      <button onClick={OnDelete}>מחק</button>
      }
      {children}
    </div>
  );
}
