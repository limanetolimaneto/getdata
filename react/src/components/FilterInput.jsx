const FilterInput = ({ type, step, name, id, label, value, onChange, placeholder }) => {
    return (
      <div className="filterLabelInput">
        <label htmlFor={id}>{label}</label>
        <input
          type={type}
          step={step}
          name={name}
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        />
      </div>
    );
  };
  
  export default FilterInput;
  