import Field from '@/shared/components/Field'

function ExtraFieldInputs({ names, values, onChange }) {
  return names.map((name) => (
    <Field
      key={name}
      label={name}
      value={values[name] ?? ''}
      onChange={(event) => onChange(name, event.target.value)}
    />
  ))
}

export default ExtraFieldInputs
