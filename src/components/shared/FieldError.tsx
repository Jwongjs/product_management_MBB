type Props = {
  id?: string
  message: string
}

// Errors carry an icon, a text message and (on inputs) a border change, never
// colour alone.
export default function FieldError({ id, message }: Props) {
  return (
    <div
      id={id}
      role="alert"
      className="flex items-start gap-[7px] text-[13px] font-semibold text-danger"
    >
      <span
        aria-hidden="true"
        className="mt-px grid h-[15px] w-[15px] flex-none place-items-center rounded-full bg-danger text-[10px] font-bold text-white"
      >
        !
      </span>
      <span>{message}</span>
    </div>
  )
}
