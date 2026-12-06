import './CustomInput.css';

export default function CustomInput(props) {
  const { text, image, type = 'text', name, value, onChange } = props;

  return (
    <div className="input-wrapper">
      {image && <img src={image} alt={text} className="input-img" />}
      <input
        type={type}
        name={name}
        placeholder={text}
        value={value}
        onChange={onChange}
        required
      />
    </div>
  );
}