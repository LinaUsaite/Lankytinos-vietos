function Input({ label, id, className = '', ...props }) {
  return (
    <label className="grid gap-1 text-sm font-medium text-slate-700" htmlFor={id}>
      {label}
      <input
        id={id}
        className={`rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-200 ${className}`}
        {...props}
      />
    </label>
  )
}

export default Input
