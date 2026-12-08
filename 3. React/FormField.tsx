interface FormFieldProps {
    name: "email" | "password";
    label: string;
    placeholder: string;
    className: string;
    value: string;
    onChange: (value: string) => void;
}

export function FormField(props: FormFieldProps) {
    return (
        <div className={props.className}>
            <label htmlFor={props.name}>{props.label}</label>
            <input
                type={props.name}
                id={props.name}
                name={props.name}
                placeholder={props.placeholder}
                value={props.value}
                onChange={(event) => props.onChange(event.target.value)}
                required
            />
        </div>
    );
}
