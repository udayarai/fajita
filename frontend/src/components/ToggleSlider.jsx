import "./ToggleSlider.css";

export default function ToggleSlider({checked, onChange}) {
  return (
    <>
      <label className="switch" >
        <input type="checkbox" checked={checked} onChange={onChange} />
        <span className="slider round" />
      </label>
    </>
  );
}