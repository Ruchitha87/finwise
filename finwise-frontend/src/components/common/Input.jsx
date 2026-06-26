const Input = ({
                   type = "text",
                   placeholder,
                   value,
                   onChange,
                   name,
               }) => {

    return (

        <input
            name={name}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="
      w-full
      rounded-xl
      border
      border-gray-300
      p-3
      outline-none
      focus:border-blue-500
      focus:ring-2
      focus:ring-blue-300
      transition
      "
        />

    );

};

export default Input;